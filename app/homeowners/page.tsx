import { Chips, Steps } from "@/components/mitigation-blocks";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Smoke or Water Damaged Clothes? They Can Likely Be Saved",
  description:
    "After a house fire or water loss in Dallas-Fort Worth, most clothing and household textiles can be cleaned and restored. Ask your adjuster or restoration company for Pure Soft Restoration.",
  path: "/homeowners",
});

export default function HomeownersPage() {
  return (
    <>
      <section className="phero shell">
        <p className="eyebrow">For homeowners</p>
        <h1 className="display phero__display" style={{ marginTop: "18px", maxWidth: "18ch" }}>
          Your clothes can likely <em>be saved.</em>
        </h1>
        <p className="lede" style={{ marginTop: "22px", maxWidth: "62ch" }}>
          After a fire or water loss, smoke odor and water damage make clothing, bedding and
          keepsakes look like a total loss. Most of it isn&apos;t. Pure Soft Restoration cleans and
          deodorizes household textiles from insurance losses across Dallas-Fort Worth.
        </p>
      </section>

      <section className="section shell reveal">
        <div className="mnotes" style={{ marginTop: 0 }}>
          <div>
            <h3>Ask your adjuster or restoration company</h3>
            <p>
              Textile cleaning is usually covered under your contents claim. Tell your adjuster
              or the mitigation company on your job that you want Pure Soft Restoration to handle
              your soft goods. We work with them and bill the claim.
            </p>
          </div>
          <div>
            <h3>Already working with a contractor?</h3>
            <p>
              That&apos;s fine. We only handle textiles, so we work alongside your mitigation,
              contents and rebuild teams.
            </p>
          </div>
        </div>
        <div style={{ marginTop: "56px" }}>
          <p className="eyebrow">What we clean</p>
          <Chips />
        </div>
        <div style={{ marginTop: "56px" }}>
          <p className="eyebrow">What happens to your things</p>
          <Steps />
        </div>
        <div style={{ marginTop: "56px", textAlign: "center" }}>
          <h2 className="display" style={{ fontSize: "clamp(28px,3.4vw,44px)" }}>Questions about your claim?</h2>
          <p className="body-copy" style={{ marginInline: "auto", marginTop: "12px" }}>
            Call {site.contact.responseLineLabel ?? "us"} or email {site.contact.responseEmail}.
          </p>
          {site.contact.responseLineTel ? (
            <div style={{ display: "flex", justifyContent: "center", marginTop: "24px" }}>
              <a className="btn btn--ox" href={`tel:${site.contact.responseLineTel}`}>Call {site.contact.responseLineLabel}</a>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
