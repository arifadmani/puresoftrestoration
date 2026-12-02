"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { sendIntakeNotification } from "@/lib/ses";
import { persistLead } from "@/lib/leads";
import { verifyTurnstile } from "@/lib/turnstile";

/**
 * Short "Request a pickup" form for mitigation / restoration crews.
 * Four visible fields on purpose: crews on a job site won't fill in a claim form.
 * Mapped onto the existing intake record so the lead log and SES notification
 * stay the single pipeline.
 */
const PickupSchema = z.object({
  name: z.string().trim().min(2, "Required").max(120),
  company: z.string().trim().min(2, "Required").max(160),
  phone: z.string().trim().min(7, "Required").max(40),
  jobAddress: z.string().trim().min(5, "Required").max(240),
  src: z.string().max(40).optional().default(""),
  website: z.string().max(0).optional().default(""),
});

export type PickupResult = {
  ok: boolean;
  fieldErrors?: Partial<Record<"name" | "company" | "phone" | "jobAddress", string>>;
  formError?: string;
};

export async function submitPickup(
  _prev: PickupResult | null,
  formData: FormData
): Promise<PickupResult> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    company: String(formData.get("company") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    jobAddress: String(formData.get("jobAddress") ?? ""),
    src: String(formData.get("src") ?? "").slice(0, 40),
    website: String(formData.get("website") ?? ""),
  };

  // Honeypot: silently accept and discard.
  if (raw.website) redirect("/contact/submitted");

  const parsed = PickupSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: PickupResult["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in fieldErrors)) {
        (fieldErrors as Record<string, string>)[key] = issue.message;
      }
    }
    return { ok: false, fieldErrors };
  }
  const f = parsed.data;

  const hdrs = await headers();
  const remoteIp =
    hdrs.get("cf-connecting-ip") ??
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    null;

  // Advisory only: never drop a lead over a failed bot check (see contact/actions.ts).
  let botCheck = "not-configured";
  if (process.env.TURNSTILE_SECRET_KEY) {
    const token = String(formData.get("cf-turnstile-response") ?? "");
    const verify = await verifyTurnstile(token, remoteIp);
    botCheck = verify.ok ? "passed" : `failed:${(verify.errors ?? []).join(",")}`;
    if (!verify.ok) console.warn("[pickup] turnstile failed, keeping lead", verify.errors);
  }

  const fields = {
    role: "Mitigation / restoration firm",
    name: f.name,
    email: "",
    phone: f.phone,
    lossType: "Pickup request",
    carrierAndClaim: "",
    lossAddress: f.jobAddress,
    notes: `${botCheck.startsWith("failed") ? "[Bot check failed - may be spam]\n" : ""}Company: ${f.company}${f.src ? `\nSource: ${f.src}` : ""}`,
  };

  let emailStatus: "sent" | "failed" = "sent";
  let messageId: string | undefined;
  try {
    messageId = await sendIntakeNotification(fields);
  } catch (err) {
    console.error("[pickup] SES send failed", err);
    emailStatus = "failed";
  }

  await persistLead(fields, {
    submittedAt: new Date().toISOString(),
    remoteIp,
    userAgent: hdrs.get("user-agent"),
    emailStatus,
    messageId,
    botCheck,
  });

  // The lead is on disk either way; the crew doesn't need to see an SES hiccup.
  redirect("/contact/submitted?type=pickup");
}
