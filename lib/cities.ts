/**
 * City landing pages (/service-areas/[city]). Each city sits inside a county
 * already confirmed in site.serviceArea. No office address is implied: we
 * serve these cities by pickup / on-site pack-out.
 */
export type City = {
  slug: string;
  name: string;
  county: string;
  /** One locally specific line so each page is not a template clone. */
  note: string;
};

export const cities: City[] = [
  { slug: "dallas", name: "Dallas", county: "Dallas", note: "From Uptown high-rises to East Dallas bungalows, we pick up bagged soft goods or pack them out on site, then return them when the rebuild is done." },
  { slug: "fort-worth", name: "Fort Worth", county: "Tarrant", note: "Fort Worth and the rest of Tarrant County get the same pickup and pack-out service as Dallas, so West Side water and fire losses don't wait on a cross-town drive." },
  { slug: "plano", name: "Plano", county: "Collin", note: "Plano homes tend to have full closets and lots of formalwear. We inventory every piece item by item so the contents file holds up." },
  { slug: "frisco", name: "Frisco", county: "Collin", note: "On newer Frisco construction, water losses from supply lines and slab leaks hit closets and bedding first. We get there before mold does." },
  { slug: "mckinney", name: "McKinney", county: "Collin", note: "We serve McKinney and north Collin County with on-site pack-out or pickup, on your crew's schedule." },
  { slug: "arlington", name: "Arlington", county: "Tarrant", note: "Arlington sits between both halves of the metroplex, so pickups fit easily into our daily routes." },
  { slug: "irving", name: "Irving", county: "Dallas", note: "We serve Irving and Las Colinas homes and multifamily properties, from single-unit fires to multi-unit water losses." },
];

export function getCity(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}
