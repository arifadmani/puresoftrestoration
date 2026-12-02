import Link from "next/link";
import { ContactBand, PageHero, PointList } from "@/components/page-blocks";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Pure Soft Restoration is a North Texas textile restoration company with 20+ years of dry cleaning and textile experience, working on water and fire insurance losses.",
  path: "/about",
});

const POINTS = [
  { h: `${site.experienceYears} years in textiles`, p: "Our team comes from dry cleaning and textile care, including work for high-end retail and commercial clients." },
  { h: "Our own plant", p: "Cleaning happens in-house, not sent out, which is how we handle 20,000+ pieces a month." },
  { h: "Four drop-off locations", p: "Crews can drop bagged items at any of our four DFW locations, Monday to Friday, 7am to 6pm." },
  { h: "Certified and insured", p: "IICRC-certified and fully insured." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Textile people, <em>working on insurance losses.</em></>}
        lede="Pure Soft Restoration cleans and restores clothing and household textiles from water and fire losses across North Texas. We only do textiles, so we work alongside mitigation firms, contents companies and adjusters instead of competing with them."
      />
      <section className="section shell reveal" style={{ paddingTop: 0 }}>
        <PointList items={POINTS} />
        <p className="body-copy" style={{ marginTop: "40px" }}>
          We serve {site.serviceArea.length} North Texas counties: {site.serviceArea.join(", ")}.{" "}
          <Link href="/service-areas" style={{ color: "var(--color-ox)" }}>See our service areas.</Link>
        </p>
      </section>
      <ContactBand />
    </>
  );
}
