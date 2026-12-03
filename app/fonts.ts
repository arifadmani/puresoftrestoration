import { Caveat, Figtree, Fraunces } from "next/font/google";

// Same type system as LossWatch: soft Fraunces headlines, Figtree body, Caveat handwritten asides.
export const serifDisplay = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const sans = Figtree({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const hand = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });
