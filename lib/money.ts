/** Euro formatting for the Founder hub calculators. Negative values (losses) show a leading minus. */
export const eur = (v: number): string => (v < 0 ? "−" + eur(-v) : "€" + Math.round(v).toLocaleString("en-GB"));
export const eurK = (v: number): string => (v < 0 ? "−" + eurK(-v) : v >= 1e6 ? "€" + (v / 1e6).toFixed(2).replace(/\.?0+$/, "") + "m" : "€" + Math.round(v / 1000) + "k");
