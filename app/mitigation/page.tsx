import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { PickupForm } from "@/components/pickup-form";
import { BenefitGrid, CallTextButtons, Chips, PackOutBand, StatStrip, Steps } from "@/components/mitigation-blocks";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Textile Restoration for Mitigation & Restoration Contractors (DFW)",
  description:
    "Dallas-Fort Worth soft-goods partner for mitigation and restoration firms. On-site pack-out or pickup, 20,000+ pieces a month, 1–2 week typical turnaround, 24–48 hour rush. Textiles only.",
  path: "/mitigation",
});

export default async function MitigationPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const src = typeof sp.src === "string" ? sp.src.replace(/[^a-z0-9_-]/gi, "").slice(0, 40) : "";
  const siteKey = process.env.TURNSTILE_SITE_KEY ?? "";

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Textile restoration for mitigation & restoration contractors",
          description:
            "Soft-goods pack-out, pickup, cleaning, deodorization, inventory and storage for water and fire losses across Dallas-Fort Worth.",
          slug: "/mitigation",
        })}
      />

      <section className="phero shell">
        <div className="mhero">
          <div>
            <p className="eyebrow">For mitigation &amp; restoration firms · DFW</p>
            <h1 className="display phero__display" style={{ marginTop: "18px" }}>
              You keep the contents and the rebuild. <em>We take the soft goods.</em>
            </h1>
            <p className="lede" style={{ marginTop: "22px" }}>
              Clothing, bedding, linens, drapes, area rugs, shoes, handbags, leather
              and plush, restored from smoke, soot, water, mold and odor.
            </p>
            <CallTextButtons />
          </div>
          <div className="mhero__img">
            <Image src="/img/pack-out-hero.jpg" alt="Soft goods being packed out from a water-damaged home" fill priority sizes="(max-width: 900px) 100vw, 45vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
        <StatStrip />
      </section>

      <section className="section shell reveal">
        <p className="eyebrow">Why mitigation firms use us</p>
        <h2 className="display" style={{ fontSize: "clamp(30px,3.6vw,46px)", marginTop: "14px", maxWidth: "22ch" }}>
          A textile line that never competes with you.
        </h2>
        <BenefitGrid />
      </section>

      <PackOutBand />

      <section className="section shell reveal">
        <p className="eyebrow">How it works</p>
        <h2 className="display" style={{ fontSize: "clamp(30px,3.6vw,46px)", marginTop: "14px" }}>
          Five steps, one call.
        </h2>
        <Steps />
        <div style={{ marginTop: "56px" }}>
          <p className="eyebrow">What we clean</p>
          <Chips />
        </div>
        <div className="mnotes">
          <div>
            <h3>Works alongside your contents partner</h3>
            <p>Already use a contents firm? We can be the textile line for you, or for them.</p>
          </div>
          <div>
            <h3>Billing your way</h3>
            <p>Carrier or TPA directly, or billed to you. It&apos;s your option.</p>
          </div>
        </div>
      </section>

      <section id="pickup" className="section reveal" style={{ background: "var(--color-bone-deep)", paddingBlock: "96px" }}>
        <div className="shell mform">
          <div>
            <p className="eyebrow">Request a pickup</p>
            <h2 className="display" style={{ fontSize: "clamp(30px,3.6vw,46px)", marginTop: "14px" }}>
              Got a job with soft goods? <em>Send it over.</em>
            </h2>
            <p className="body-copy" style={{ marginTop: "18px" }}>
              Four fields, and we&apos;ll call or text you to set a time. Faster still: call or text us directly.
            </p>
            <CallTextButtons />
            <p className="small" style={{ marginTop: "22px", color: "var(--color-ink-3)" }}>
              Email: <a href={`mailto:${site.contact.responseEmail}`} style={{ color: "var(--color-ox)" }}>{site.contact.responseEmail}</a>
            </p>
          </div>
          <div className="mform__card">
            <PickupForm siteKey={siteKey} src={src} />
          </div>
        </div>
      </section>
    </>
  );
}
