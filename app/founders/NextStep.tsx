import Link from "next/link";
import type { ReactNode } from "react";

/** The "what now?" bar under each calculator: one sentence on what we can do, a main button and an optional second one. */
export function NextStep({ title, text, primary, secondary }: { title: string; text: string; primary: ReactNode; secondary?: { href: string; label: string } }) {
  return (
    <div className="fh-next" role="group" aria-label="Next step">
      <div className="stack min0" style={{ ["--g" as string]: "6px", flex: "1 1 320px" }}>
        <span className="fh-k">Next step</span>
        <span className="t">{title}</span>
        <p>{text}</p>
      </div>
      <div className="row" style={{ ["--g" as string]: "10px", flex: "0 1 auto" }}>
        {primary}
        {secondary && <Link href={secondary.href} className="fh-btn ghost">{secondary.label}</Link>}
      </div>
    </div>
  );
}
