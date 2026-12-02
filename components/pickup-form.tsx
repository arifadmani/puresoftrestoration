"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { submitPickup, type PickupResult } from "@/app/mitigation/actions";
import { loadTurnstileScript } from "@/components/intake-form";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="btn btn--ox"
      style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}
      disabled={pending}
      aria-busy={pending}
    >
      {pending ? "Sending…" : "Request a pickup"} <span className="arr">→</span>
    </button>
  );
}

const FIELDS: { name: "name" | "company" | "phone" | "jobAddress"; label: string; type: string; auto: string; ph: string }[] = [
  { name: "name", label: "Your name", type: "text", auto: "name", ph: "First and last" },
  { name: "company", label: "Company", type: "text", auto: "organization", ph: "Your mitigation / restoration firm" },
  { name: "phone", label: "Cell phone", type: "tel", auto: "tel", ph: "We'll call or text to schedule" },
  { name: "jobAddress", label: "Job address", type: "text", auto: "street-address", ph: "Street, city" },
];

export function PickupForm({ siteKey, src }: { siteKey: string; src: string }) {
  const [state, action] = useActionState<PickupResult | null, FormData>(submitPickup, null);
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [tsFailed, setTsFailed] = useState(false);

  useEffect(() => {
    if (!siteKey || !box.current || widget.current) return;
    let cancelled = false;
    loadTurnstileScript()
      .then((ts) => {
        if (cancelled || !box.current) return;
        widget.current = ts.render(box.current, { sitekey: siteKey, theme: "light", "error-callback": () => setTsFailed(true) }) ?? null;
      })
      .catch(() => setTsFailed(true));
    return () => {
      cancelled = true;
    };
  }, [siteKey]);

  return (
    <form action={action} noValidate style={{ display: "grid", gap: "16px" }}>
      <input type="hidden" name="src" value={src} />
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="pk-website">Website</label>
        <input id="pk-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {FIELDS.map((f) => (
        <div className="form-field" key={f.name}>
          <label htmlFor={`pk-${f.name}`}>{f.label}</label>
          <input id={`pk-${f.name}`} name={f.name} type={f.type} autoComplete={f.auto} placeholder={f.ph} required />
          {state?.fieldErrors?.[f.name] ? (
            <p className="small" role="alert" style={{ color: "var(--color-ox)", marginTop: "6px" }}>
              {state.fieldErrors[f.name]}
            </p>
          ) : null}
        </div>
      ))}

      {siteKey ? <div ref={box} style={{ minHeight: "65px" }} /> : null}
      {tsFailed ? (
        <p className="small" style={{ color: "var(--color-ink-3)" }}>
          The bot check didn&apos;t load. You can still send, or call or text us.
        </p>
      ) : null}
      {state?.formError ? (
        <p className="small" role="alert" style={{ color: "var(--color-ox)" }}>{state.formError}</p>
      ) : null}

      <Submit />
      <p className="small" style={{ textAlign: "center", color: "var(--color-ink-3)" }}>
        We&apos;ll call or text you to set a pickup time. Already bagged or not, either works.
      </p>
    </form>
  );
}
