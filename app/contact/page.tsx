import { IntakeForm } from "@/components/intake-form";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Call, text or email Pure Soft Restoration, or send the details of a water or fire loss with textiles. Serving Dallas-Fort Worth and North Texas.",
  path: "/contact",
});

export default function ContactPage() {
  const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY ?? "";

  return (
    <>
      <section className="phero shell">
        <p className="eyebrow">Contact</p>
        <h1 className="display phero__display" style={{ marginTop: "18px" }}>
          Get in touch.
        </h1>
        <p className="lede" style={{ marginTop: "22px", maxWidth: "60ch" }}>
          Call, text or email us, or send the details of the job below.
        </p>
      </section>

      <section className="section shell reveal" style={{ paddingTop: "40px" }}>
        <div className="contact__grid">
          <div>
            <div className="contact__methods">
              {site.contact.responseLineTel ? (
                <div className="contact__method">
                  <span className="lbl">Main line</span>
                  <a className="val" href={`tel:${site.contact.responseLineTel}`}>
                    {site.contact.responseLineLabel}
                  </a>
                </div>
              ) : null}
              {site.contact.crewLineTel ? (
                <div className="contact__method">
                  <span className="lbl">Call or text (pickups)</span>
                  <a className="val" href={`tel:${site.contact.crewLineTel}`}>
                    {site.contact.crewLineLabel}
                  </a>
                </div>
              ) : null}
              <div className="contact__method">
                <span className="lbl">Email</span>
                <a className="val" href={`mailto:${site.contact.responseEmail}`}>
                  {site.contact.responseEmail}
                </a>
              </div>
              <div className="contact__method">
                <span className="lbl">Drop-off</span>
                <span className="val">
                  Any of our four DFW locations
                  <small>Monday to Friday, 7am to 6pm</small>
                </span>
              </div>
              <div className="contact__method">
                <span className="lbl">Service area</span>
                <span className="val">
                  Dallas-Fort Worth and North Texas
                  <small>{site.serviceArea.join(", ")} counties</small>
                </span>
              </div>
            </div>
          </div>

          <IntakeForm tone="paper" siteKey={turnstileSiteKey} />
        </div>
      </section>
    </>
  );
}
