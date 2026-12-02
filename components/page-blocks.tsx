import Link from "next/link";
import { site } from "@/lib/site";

/** Plain page header used by every inner page. */
export function PageHero({ eyebrow, title, lede }: { eyebrow: string; title: React.ReactNode; lede: React.ReactNode }) {
  return (
    <section className="phero shell">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display phero__display" style={{ marginTop: "18px", maxWidth: "20ch" }}>{title}</h1>
      <p className="lede" style={{ marginTop: "22px", maxWidth: "62ch" }}>{lede}</p>
    </section>
  );
}

/** Simple list of plain-language points: heading + one sentence. */
export function PointList({ items }: { items: { h: string; p: string }[] }) {
  return (
    <div className="mgrid">
      {items.map((b) => (
        <div key={b.h} className="mgrid__item">
          <h3>{b.h}</h3>
          <p>{b.p}</p>
        </div>
      ))}
    </div>
  );
}

/** Closing contact band: main line, email, and a link to the form. */
export function ContactBand({ title = "Have a job with textiles on it?" }: { title?: string }) {
  return (
    <section className="section reveal" style={{ background: "var(--color-bone-deep)", textAlign: "center", paddingBlock: "88px" }}>
      <div className="shell">
        <h2 className="display" style={{ fontSize: "clamp(28px,3.6vw,46px)" }}>{title}</h2>
        <p className="body-copy" style={{ marginInline: "auto", marginTop: "14px" }}>
          Call {site.contact.responseLineLabel}, email{" "}
          <a href={`mailto:${site.contact.responseEmail}`} style={{ color: "var(--color-ox)" }}>{site.contact.responseEmail}</a>
          , or send us the details.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginTop: "28px" }}>
          {site.contact.responseLineTel ? (
            <a className="btn btn--ox" href={`tel:${site.contact.responseLineTel}`}>Call {site.contact.responseLineLabel}</a>
          ) : null}
          <Link className="btn btn--ghost" href="/contact">Send the details <span className="arr">→</span></Link>
        </div>
      </div>
    </section>
  );
}
