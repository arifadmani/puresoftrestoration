import { JsonLd } from "@/components/json-ld";
import { Steps } from "@/components/mitigation-blocks";
import { ContactBand, PageHero, PointList } from "@/components/page-blocks";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "For Adjusters & Carriers",
  description:
    "Textile and soft-contents restoration for insurance claims in North Texas: item-level inventory with photos, Xactimate-coded invoices, direct billing to the carrier or TPA.",
  path: "/insurance-professionals",
});

const POINTS = [
  { h: "Item-level inventory", p: "Every piece is listed and photographed, so the file shows exactly what was cleaned." },
  { h: "Xactimate-coded invoices", p: "The invoice is usually ready the same day we finish the inventory." },
  { h: "Direct billing", p: "We bill the carrier or TPA directly, or bill the contractor. Whatever the job needs." },
  { h: "Restore instead of replace", p: "Most smoke- and water-damaged textiles can be cleaned, which usually costs far less than replacing them." },
  { h: "Storage until move-in", p: "Cleaned items are stored in climate-controlled space until the home is ready." },
  { h: "Release document on request", p: "We can provide a work-completed document at return, in the format your file needs." },
];

export default function InsuranceProfessionalsPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "Soft-contents restoration for insurance claims", description: "Textile cleaning, inventory and invoicing for insurance losses in North Texas.", slug: "/insurance-professionals" })} />
      <PageHero
        eyebrow="For adjusters & carriers"
        title={<>Textile claims, <em>documented for the file.</em></>}
        lede="When a loss includes clothing, bedding, drapes or other soft goods, we pack them out or pick them up, clean them in our own plant, and send back an inventory and invoice the file can use."
      />
      <section className="section shell reveal" style={{ paddingTop: 0 }}>
        <PointList items={POINTS} />
      </section>
      <section className="section shell reveal" style={{ paddingTop: 0 }}>
        <p className="eyebrow">Two ways to work with us</p>
        <div className="mnotes">
          <div>
            <h3>Call us directly</h3>
            <p>We send a crew to pack out the soft goods on site and handle them through return.</p>
          </div>
          <div>
            <h3>Through your contents company</h3>
            <p>Your contents partner sends us the textiles from their pack-out, and we handle the cleaning, inventory and invoicing.</p>
          </div>
        </div>
        <div style={{ marginTop: "56px" }}>
          <p className="eyebrow">How it works</p>
          <Steps />
        </div>
        <p className="body-copy" style={{ marginTop: "48px" }}>
          We&apos;ve cleaned textiles on claims from {site.carriersWorked.slice(0, -1).join(", ")} and {site.carriersWorked[site.carriersWorked.length - 1]}. IICRC-certified and fully insured.
        </p>
      </section>
      <ContactBand title="Have a claim with textiles on it?" />
    </>
  );
}
