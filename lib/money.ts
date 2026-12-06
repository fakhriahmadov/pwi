/** Euro formatting for the Founder hub calculators. */
export const eur = (v: number) => "€" + Math.round(v).toLocaleString("en-GB");
export const eurK = (v: number) => (v >= 1e6 ? "€" + (v / 1e6).toFixed(2).replace(/\.?0+$/, "") + "m" : "€" + Math.round(v / 1000) + "k");
