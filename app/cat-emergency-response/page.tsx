import { JsonLd } from "@/components/json-ld";
import { CallTextButtons, PackOutBand, StatStrip } from "@/components/mitigation-blocks";
import { ContactBand, PageHero, PointList } from "@/components/page-blocks";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Large Loss & Storm Response for Textiles",
  description:
    "Textile pack-out, cleaning and storage for large losses, multi-unit fires and storm events across North Texas. 20,000+ pieces a month.",
  path: "/cat-emergency-response",
});

const POINTS = [
  { h: "Capacity for big jobs", p: "We process 20,000+ pieces a month, so a whole house or a whole building doesn't create a backlog." },
  { h: "Crews for pack-out", p: "We send people to sort, bag and tag the soft goods on site, unit by unit." },
  { h: "Kept separate by owner", p: "Every item is tagged to its owner and unit, so returns go to the right door." },
  { h: "Storage while you rebuild", p: "Cleaned items stay in climate-controlled storage until each unit is ready." },
];

export default function CatPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Large loss textile restoration", description: "Textile pack-out, cleaning and storage for large and multi-unit losses in North Texas.", slug: "/cat-emergency-response" })} />
      <PageHero
        eyebrow="Large losses & storms"
        title={<>Multi-unit fires, storms and <em>big water losses.</em></>}
        lede="When a loss covers a whole building or a whole neighborhood, the soft goods pile up fast. We bring the crew, the capacity and the storage to handle them."
      />
      <section className="section shell reveal" style={{ paddingTop: 0 }}>
        <PointList items={POINTS} />
        <CallTextButtons />
        <StatStrip />
        <p className="small" style={{ marginTop: "28px", color: "var(--color-ink-3)" }}>
          Counties served: {site.serviceArea.join(", ")}.
        </p>
      </section>
      <PackOutBand />
      <ContactBand title="Large loss in progress?" />
    </>
  );
}
