import Image from "next/image";
import Link from "next/link";
import { Chips, PackOutBand, StatStrip, Steps } from "@/components/mitigation-blocks";
import { ContactBand } from "@/components/page-blocks";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Textile Restoration for Water & Fire Losses in Dallas-Fort Worth",
  description:
    "Pure Soft Restoration cleans and restores clothing, bedding, drapes, rugs and other textiles from water and fire losses across Dallas-Fort Worth. On-site pack-out or pickup, 20,000+ pieces a month, 1–2 week typical turnaround.",
  path: "/",
});

const AUDIENCES = [
  {
    h: "Mitigation & restoration firms",
    p: "We pick up what your crew bagged, or pack out the soft goods ourselves. We never bid your contents or rebuild.",
    href: "/mitigation",
    cta: "For mitigation firms",
  },
  {
    h: "Adjusters & carriers",
    p: "Item-level inventory with photos and an Xactimate-coded invoice, usually the same day we inventory.",
    href: "/insurance-professionals",
    cta: "For adjusters",
  },
  {
    h: "Contents companies",
    p: "Send us the soft goods from your pack-out. We clean, store and return them, and you keep the job.",
    href: "/contact",
    cta: "Talk to us",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="phero shell">
        <div className="mhero">
          <div>
            <p className="eyebrow">Textile restoration · Dallas-Fort Worth</p>
            <h1 className="display phero__display" style={{ marginTop: "18px" }}>
              Water and fire damaged textiles, <em>cleaned and returned.</em>
            </h1>
            <p className="lede" style={{ marginTop: "22px" }}>
              We restore clothing, bedding, drapes, rugs and other soft goods from insurance
              losses across North Texas. Textiles only.
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "30px" }}>
              <Link className="btn btn--ox" href="/mitigation">For mitigation firms <span className="arr">→</span></Link>
              <Link className="btn btn--ghost" href="/insurance-professionals">For adjusters</Link>
            </div>
            <p className="hand" style={{ marginTop: "18px", fontSize: "22px", color: "var(--color-coral-deep)", transform: "rotate(-2deg)", display: "inline-block" }}>
              textiles only, so we never compete for your job
            </p>
          </div>
          <div className="mhero__img">
            <Image src="/img/pack-out-hero.jpg" alt="Restored garments on a rack" fill priority sizes="(max-width: 900px) 100vw, 45vw" style={{ objectFit: "cover" }} />
          </div>
        </div>
        <StatStrip />
      </section>

      <section className="section shell reveal">
        <p className="eyebrow">Who we work with</p>
        <div className="acards">
          {AUDIENCES.map((a) => (
            <Link key={a.h} href={a.href} className="acard">
              <h2>{a.h}</h2>
              <p>{a.p}</p>
              <span className="acard__cta">{a.cta} <span className="arr">→</span></span>
            </Link>
          ))}
        </div>
        <p className="small" style={{ marginTop: "20px", color: "var(--color-ink-3)" }}>
          Homeowner? <Link href="/homeowners" style={{ color: "var(--color-ox)", fontWeight: 600 }}>Here&apos;s how to get your textiles to us.</Link>
        </p>
      </section>

      <section className="section shell reveal" style={{ paddingTop: 0 }}>
        <p className="eyebrow">What we clean</p>
        <h2 className="display" style={{ fontSize: "clamp(28px,3.4vw,44px)", marginTop: "14px" }}>
          Anything fabric, from everyday clothes to wedding dresses.
        </h2>
        <Chips />
        <p className="body-copy" style={{ marginTop: "20px" }}>
          See how we handle <Link href="/fire-smoke-odor-restoration" style={{ color: "var(--color-ox)" }}>smoke and fire damage</Link> and{" "}
          <Link href="/water-mold-textile-recovery" style={{ color: "var(--color-ox)" }}>water and mold damage</Link>.
        </p>
      </section>

      <PackOutBand />

      <section className="section shell reveal">
        <p className="eyebrow">How it works</p>
        <Steps />
        <p className="small" style={{ marginTop: "40px", color: "var(--color-ink-3)" }}>
          IICRC-certified · Fully insured · Serving {site.serviceArea.length} North Texas counties
        </p>
      </section>

      <ContactBand />
    </>
  );
}
