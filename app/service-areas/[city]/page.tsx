import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { BenefitGrid, CallTextButtons, Chips, PackOutBand, StatStrip } from "@/components/mitigation-blocks";
import { cities, getCity } from "@/lib/cities";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return {};
  return buildMetadata({
    title: `Smoke & Water Damaged Clothing and Textile Cleaning in ${c.name}, TX`,
    description: `Textile and soft-goods restoration in ${c.name} (${c.county} County) for water and fire losses. On-site pack-out or pickup, 1–2 week typical turnaround, 24–48 hour rush. For mitigation firms, adjusters and homeowners.`,
    path: `/service-areas/${c.slug}`,
  });
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) notFound();

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: `Textile restoration in ${c.name}, TX`,
          description: `Smoke, soot, water, mold and odor restoration of clothing and household textiles in ${c.name}, ${c.county} County, Texas.`,
          slug: `/service-areas/${c.slug}`,
        })}
      />
      <section className="phero shell">
        <p className="eyebrow">Service area · {c.name}, {c.county} County</p>
        <h1 className="display phero__display" style={{ marginTop: "18px", maxWidth: "20ch" }}>
          Smoke &amp; water damaged clothing cleaning in <em>{c.name}.</em>
        </h1>
        <p className="lede" style={{ marginTop: "22px", maxWidth: "62ch" }}>{c.note}</p>
        <p className="body-copy" style={{ marginTop: "16px", maxWidth: "62ch" }}>
          Pure Soft Restoration handles textiles only: clothing, bedding, linens, drapes, rugs,
          shoes, handbags, leather and plush from water and fire losses. Mitigation firms keep the
          contents and the rebuild. We take the soft goods.
        </p>
        <CallTextButtons />
        <StatStrip />
      </section>

      <section className="section shell reveal">
        <p className="eyebrow">Why {c.name} restoration firms use us</p>
        <BenefitGrid />
        <div style={{ marginTop: "48px" }}>
          <p className="eyebrow">What we clean</p>
          <Chips />
        </div>
      </section>

      <PackOutBand />

      <section className="section shell reveal" style={{ textAlign: "center" }}>
        <h2 className="display" style={{ fontSize: "clamp(30px,4vw,52px)" }}>
          Soft goods on a {c.name} job?
        </h2>
        <CallTextButtons center />
        <p className="small" style={{ marginTop: "28px", color: "var(--color-ink-3)" }}>
          Also serving{" "}
          {cities.filter((o) => o.slug !== c.slug).map((o, i, arr) => (
            <span key={o.slug}>
              <Link href={`/service-areas/${o.slug}`} style={{ color: "var(--color-ox)" }}>{o.name}</Link>
              {i < arr.length - 1 ? ", " : ""}
            </span>
          ))}{" "}
          and the rest of North Texas.
        </p>
      </section>
    </>
  );
}
