import { JsonLd } from "@/components/json-ld";
import { CallTextButtons, Chips, Steps } from "@/components/mitigation-blocks";
import { ContactBand, PageHero, PointList } from "@/components/page-blocks";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Water & Mold Damaged Clothing and Textile Cleaning (DFW)",
  description:
    "Fast pickup and cleaning of wet and mold-affected clothing, bedding and household textiles after water losses in Dallas-Fort Worth.",
  path: "/water-mold-textile-recovery",
});

const POINTS = [
  { h: "Speed matters", p: "Wet fabric can start growing mold within a couple of days. The sooner we have it, the more we save." },
  { h: "Pickup or pack-out", p: "We collect what your crew bagged, or our crew packs out the wet soft goods for you." },
  { h: "Cleaned and fully dried", p: "Items are cleaned, deodorized and dried all the way through before they go into storage." },
  { h: "Rush when you need it", p: "24–48 hours from when we receive the items to cleaned." },
];

export default function WaterPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Water and mold damaged textile cleaning", description: "Cleaning of wet and mold-affected clothing and household textiles in North Texas.", slug: "/water-mold-textile-recovery" })} />
      <PageHero
        eyebrow="Water & mold damage"
        title={<>Wet textiles can&apos;t wait. <em>Neither do we.</em></>}
        lede="Burst pipes, roof leaks and flooding soak clothing, bedding and rugs fast. We pick them up quickly, clean and dry them in our own plant, and keep a full inventory for the claim."
      />
      <section className="section shell reveal" style={{ paddingTop: 0 }}>
        <PointList items={POINTS} />
        <CallTextButtons />
      </section>
      <section className="section shell reveal" style={{ paddingTop: 0 }}>
        <p className="eyebrow">What we clean</p>
        <Chips />
        <div style={{ marginTop: "56px" }}>
          <p className="eyebrow">How it works</p>
          <Steps />
        </div>
      </section>
      <ContactBand title="Water job with soft goods?" />
    </>
  );
}
