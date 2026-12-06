"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { contactHref } from "@/lib/enquiry-topics";
import { theName } from "@/lib/founder-score";

/** What a visitor entered in the Move & build tools — remembered in this browser so a country page can reuse it. */
export type MoveDetails = { passport?: string; plan?: string; budget?: string; family?: string; priorities?: string; people?: string; living?: string; runway?: string; estimate?: string; estimateFor?: string };

const KEY = "pwi-move-details";
const LINES: [keyof MoveDetails, string][] = [["passport", "Passport"], ["plan", "Plan"], ["budget", "Money I can invest"], ["family", "Moving with"], ["priorities", "What matters most"], ["people", "People moving"], ["living", "Household living costs"], ["runway", "Months before I take a salary"]];

export function introMessage(country: string, route: string | undefined, d: MoveDetails | null): string {
  const rows = [route && `Route I'm considering: ${route}`, ...LINES.map(([k, l]) => d?.[k] && `${l}: ${d[k]}`), d?.estimate && `Estimated first-year cost${d.estimateFor ? ` in ${d.estimateFor}` : ""} (from your calculator): ${d.estimate}`].filter(Boolean);
  return [
    "Hello,",
    `I'm planning a move to ${theName(country)} and would like introductions to immigration lawyers, company-formation partners and local founders.`,
    rows.join("\n"),
    "When I'd like to move: \nAnything else: ",
  ].filter(Boolean).join("\n\n");
}

/** "Ask for an introduction": opens Contact → Moving & introductions with the subject and message filled in. */
export function IntroLink({ country, route, details, className = "fh-btn", label = "Ask for an introduction →" }: { country: string; route?: string; details?: MoveDetails; className?: string; label?: string }) {
  const [saved, setSaved] = useState<MoveDetails | null>(null);
  useEffect(() => {
    if (details) { try { localStorage.setItem(KEY, JSON.stringify(details)); } catch {} return; }
    try { const v = localStorage.getItem(KEY); if (v) setSaved(JSON.parse(v)); } catch {}
  }, [details]);
  const href = contactHref({ topic: "move", subject: `Introduction for a move to ${theName(country)}`, message: introMessage(country, route, details ?? saved), about: country });
  return <Link href={href} className={className}>{label}</Link>;
}
