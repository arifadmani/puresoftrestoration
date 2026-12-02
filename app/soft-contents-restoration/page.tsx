import { JsonLd } from "@/components/json-ld";
import { Chips, StatStrip, Steps } from "@/components/mitigation-blocks";
import { ContactBand, PageHero, PointList } from "@/components/page-blocks";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Soft Contents & Textile Restoration (Dallas-Fort Worth)",
  description:
    "Cleaning and restoration of clothing, bedding, linens, drapes, rugs, shoes, handbags, leather and plush from water and fire losses in Dallas-Fort Worth.",
  path: "/soft-contents-restoration",
});

const POINTS = [
  { h: "Everyday clothing", p: "Whole wardrobes, sorted by owner and room, cleaned and returned ready to wear." },
  { h: "Formalwear & wedding dresses", p: "Delicate and high-value pieces cleaned by hand where machines would damage them." },
  { h: "Bedding & pillows", p: "Comforters, pillows and mattress pads cleaned and deodorized all the way through." },
  { h: "Drapes & linens", p: "Curtains, table linens and towels, cleaned without losing their shape or finish." },
  { h: "Shoes, handbags & leather", p: "Leather and suede cleaned and conditioned rather than written off." },
  { h: "Plush toys", p: "Usually the first thing a family asks about. Most can be saved." },
];

export default function SoftContentsPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Soft contents restoration", description: "Textile cleaning and restoration for water and fire losses in North Texas.", slug: "/soft-contents-restoration" })} />
      <PageHero
        eyebrow="Soft contents restoration"
        title={<>If it&apos;s fabric, <em>we clean it.</em></>}
        lede="From one closet to a whole house, we clean the textiles from water and fire losses in our own plant, list every item for the file, and return them when the home is ready."
      />
      <section className="section shell reveal" style={{ paddingTop: 0 }}>
        <PointList items={POINTS} />
        <div style={{ marginTop: "48px" }}>
          <p className="eyebrow">Also</p>
          <Chips />
        </div>
      </section>
      <section className="section shell reveal" style={{ paddingTop: 0 }}>
        <p className="eyebrow">How it works</p>
        <Steps />
        <StatStrip />
      </section>
      <ContactBand />
    </>
  );
}
