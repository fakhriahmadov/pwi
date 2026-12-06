"use client";
import { useState } from "react";
import { REGIONS, regionOf } from "@/lib/founder-score";

/** Country picker grouped by region: region tabs first, then only that region's countries. */
export function CountryPicker({ countries, index, onPick, light = false, id }: { countries: { name: string; region?: string }[]; index: number; onPick: (i: number) => void; light?: boolean; id: string }) {
  const cur = countries[index];
  const [reg, setReg] = useState(cur ? regionOf(cur) : REGIONS[0]);
  const regs = REGIONS.filter((r) => countries.some((c) => regionOf(c) === r));
  const shown = countries.map((c, i) => ({ c, i })).filter(({ c }) => regionOf(c) === reg);
  return (
    <div className={`fh-pick${light ? " light" : ""}`}>
      <div role="tablist" aria-label="Region" className="fh-rtabs">
        {regs.map((r) => {
          const n = countries.filter((c) => regionOf(c) === r).length, has = cur && regionOf(cur) === r;
          return (
            <button key={r} type="button" role="tab" id={`${id}-t-${r}`} aria-selected={reg === r} aria-controls={`${id}-p`} className="fh-rtab" onClick={() => setReg(r)}>
              {r} <span className="n">{n}</span>{has && reg !== r && <span className="dotsel" aria-label={`${cur.name} selected`} />}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t-${reg}`} className="row" style={{ ["--g" as string]: "6px" }}>
        {shown.map(({ c, i }) => <button key={c.name} type="button" className={`fh-cbtn${light ? " light" : ""}`} aria-pressed={i === index} onClick={() => onPick(i)}>{c.name}</button>)}
      </div>
    </div>
  );
}
