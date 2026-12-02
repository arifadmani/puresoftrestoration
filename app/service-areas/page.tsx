import Link from "next/link";
import { CallTextButtons } from "@/components/mitigation-blocks";
import { cities } from "@/lib/cities";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Service Areas: Dallas-Fort Worth Textile Restoration",
  description: "Pickup and on-site pack-out for smoke and water damaged textiles across Dallas-Fort Worth and North Texas.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <section className="phero shell" style={{ paddingBottom: "96px" }}>
      <p className="eyebrow">Service areas</p>
      <h1 className="display phero__display" style={{ marginTop: "18px", maxWidth: "18ch" }}>
        Dallas-Fort Worth and <em>North Texas.</em>
      </h1>
      <p className="lede" style={{ marginTop: "22px", maxWidth: "62ch" }}>{site.serviceAreaHeadline}</p>
      <ul className="mchips" style={{ marginTop: "32px" }}>
        {cities.map((c) => (
          <li key={c.slug}><Link href={`/service-areas/${c.slug}`}>{c.name}</Link></li>
        ))}
      </ul>
      <p className="small" style={{ marginTop: "24px", color: "var(--color-ink-3)" }}>
        Counties: {site.serviceArea.join(", ")}.
      </p>
      <CallTextButtons />
    </section>
  );
}
