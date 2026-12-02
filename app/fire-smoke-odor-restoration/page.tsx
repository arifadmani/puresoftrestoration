import { JsonLd } from "@/components/json-ld";
import { CallTextButtons, Chips, Steps } from "@/components/mitigation-blocks";
import { ContactBand, PageHero, PointList } from "@/components/page-blocks";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Smoke & Fire Damaged Clothing Cleaning (Dallas-Fort Worth)",
  description:
    "Smoke, soot and odor removal for clothing, bedding, drapes and other textiles after a house fire in Dallas-Fort Worth. On-site pack-out or pickup.",
  path: "/fire-smoke-odor-restoration",
});

const POINTS = [
  { h: "Soot comes out first", p: "Loose soot is removed before washing so it doesn't set into the fabric." },
  { h: "Odor, not just stains", p: "Smoke smell sits deep in fibers and fill. We deodorize until it's gone, not just covered up." },
  { h: "Matched to the fabric", p: "Wash, dry-clean or hand-clean, depending on what each item can take." },
  { h: "Pack-out on site", p: "Our crew bags and tags the soft goods at the house, or we pick up what your crew already bagged." },
];

export default function FirePage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Smoke and fire damaged textile cleaning", description: "Smoke, soot and odor removal for clothing and household textiles in North Texas.", slug: "/fire-smoke-odor-restoration" })} />
      <PageHero
        eyebrow="Smoke & fire damage"
        title={<>Smoke-damaged clothes <em>can usually be saved.</em></>}
        lede="After a house fire, clothing, bedding and drapes often look and smell like a total loss. Most of it can be cleaned. We remove the soot and the odor, list every item, and store everything until the home is rebuilt."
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
      <ContactBand title="Fire job with soft goods?" />
    </>
  );
}
