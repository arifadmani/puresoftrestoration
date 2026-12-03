import Image from "next/image";
import { site } from "@/lib/site";

/** Shared blocks for /mitigation, city pages and the homeowner page. Copy mirrors the printed flyer. */

export function CallTextButtons({ center = false }: { center?: boolean }) {
  const crew = site.contact.crewLineTel;
  const label = site.contact.crewLineLabel;
  return (
    <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: center ? "center" : "flex-start", marginTop: "30px" }}>
      {crew ? (
        <>
          <a className="btn btn--ox" href={`tel:${crew}`}>Call {label}</a>
          <a className="btn btn--ghost" href={`sms:${crew}`}>Text us</a>
        </>
      ) : null}
      <a className="btn btn--ghost" href="/mitigation#pickup">Request a pickup <span className="arr">→</span></a>
    </div>
  );
}

export const STATS = [
  { big: "20,000+", small: "pieces a month processed & restored" },
  { big: "1–2 wks", small: "typical turnaround for most orders" },
  { big: "24–48 hrs", small: "rush, from receipt to cleaned" },
  { big: "On site", small: "we pick up, or do the pack-out for you" },
];

export function StatStrip() {
  return (
    <div className="mstats">
      {STATS.map((s) => (
        <div key={s.big} className="mstats__item">
          <div className="mstats__big">{s.big}</div>
          <div className="mstats__small">{s.small}</div>
        </div>
      ))}
    </div>
  );
}

export const BENEFITS = [
  { h: "Textiles only", p: "We never bid your contents or rebuild, and only talk to your homeowner about their soft goods." },
  { h: "We come to the job", p: "Already bagged? We pick it up. Not yet? Our crew does the soft-goods pack-out." },
  { h: "Built for volume", p: "One closet or a whole house: 20,000+ pieces a month without a backlog." },
  { h: "Built for claims", p: "Item-level inventory and Xactimate-coded invoices, usually the same day we inventory." },
  { h: "Climate-controlled storage", p: "Secure storage while your rebuild runs, returned for move-in." },
  { h: "Billing is your option", p: "We bill the carrier or TPA directly, or bill you. Your call." },
];

export function BenefitGrid() {
  return (
    <div className="mgrid">
      {BENEFITS.map((b) => (
        <div key={b.h} className="mgrid__item">
          <h3>{b.h}</h3>
          <p>{b.p}</p>
        </div>
      ))}
    </div>
  );
}

export const STEPS = [
  { h: "Pack-out or pickup", p: "We pack it out on site, or collect what your crew already bagged." },
  { h: "Inventory & photos", p: "Every item listed and photographed for your file." },
  { h: "Clean & deodorize", p: "Smoke, soot, water, mold and odor, in our own plant." },
  { h: "Store", p: "Climate-controlled until the home is ready." },
  { h: "Return", p: "Delivered back for move-in, on your schedule." },
];

export function Steps() {
  return (
    <ol className="msteps">
      {STEPS.map((s, i) => (
        <li key={s.h}>
          <span className="msteps__n">{i + 1}</span>
          <h3>{s.h}</h3>
          <p>{s.p}</p>
        </li>
      ))}
    </ol>
  );
}

export const CLEAN_GROUPS = [
  { h: "Clothing & accessories", tone: "sky", items: ["Garments & formalwear", "Wedding dresses", "Leather & suede", "Shoes", "Handbags", "Hats"] },
  { h: "Bedroom & bath", tone: "apricot", items: ["Bedding & comforters", "Pillows", "Linens"] },
  { h: "Around the home", tone: "mint", items: ["Drapes & curtains", "Area rugs", "Plush toys"] },
];

export const WHAT_WE_CLEAN = CLEAN_GROUPS.flatMap((g) => g.items);

export function Chips() {
  return (
    <div className="wclean">
      {CLEAN_GROUPS.map((g) => (
        <div key={g.h} className="wclean__card">
          <p className={`wclean__h wclean__h--${g.tone}`}>{g.h}</p>
          <ul className="wclean__list">
            {g.items.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function PackOutBand() {
  return (
    <section className="section band-dark reveal" style={{ paddingBlock: "96px" }}>
      <div className="shell mpack">
        <div className="mpack__img">
          <Image src="/img/pure-soft-bags.jpg" alt="Pure Soft Restoration bags and tags" fill sizes="(max-width: 900px) 100vw, 40vw" style={{ objectFit: "cover" }} />
          <span className="mpack__tag">Our bags &amp; tags</span>
        </div>
        <div>
          <p className="eyebrow">Pack-out</p>
          <h2 className="cat__display" style={{ margin: "16px 0 20px" }}>
            Bag it, <em>or let our crew pack it out.</em>
          </h2>
          <p className="body-copy" style={{ color: "var(--color-ink-4)", fontSize: "16.5px" }}>
            Your team stays on mitigation. We send a crew to sort, bag, tag and
            inventory the soft goods on site, then haul them to our plant.
          </p>
          <ul className="mcheck">
            <li>Room-by-room sorting, bagging &amp; tagging</li>
            <li>Item list and photos for your file</li>
            <li>Free Pure Soft bags &amp; tags for your crews with a signed agreement on an active job</li>
            <li>Already bagged? We just pick them up</li>
            <li>Or drop off at any of our four DFW locations, Mon–Fri 7am–6pm</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
