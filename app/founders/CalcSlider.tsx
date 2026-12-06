"use client";
import type { SliderCfg } from "@/lib/founder-calc";

/** A calculator slider whose label, help text and range come from Admin → Founder hub → Calculator settings. */
export function CalcSlider({ id, cfg, value, show, set }: { id: string; cfg: SliderCfg; value: number; show: string; set: (n: number) => void }) {
  return (
    <div className="fh-sl">
      <div className="fh-sl-top"><label className="fh-lbl" htmlFor={id}>{cfg.label}</label><span className="fh-sl-v">{show}</span></div>
      <span className="fh-hint">{cfg.hint}</span>
      <input id={id} className="rng" style={{ ["--p" as string]: cfg.max > cfg.min ? (value - cfg.min) / (cfg.max - cfg.min) : 0 }} type="range" min={cfg.min} max={cfg.max} step={cfg.step} value={value} onChange={(e) => set(+e.target.value)} />
    </div>
  );
}
