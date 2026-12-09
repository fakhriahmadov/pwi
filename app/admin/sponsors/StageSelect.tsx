"use client";
import { useRef } from "react";
import { setStage } from "./actions";

/** The stage of one sponsor in the list: choosing another stage saves it at once. */
export function StageSelect({ id, stage, back, label, stages }: { id: string; stage: string; back: string; label: string; stages: { id: string; label: string }[] }) {
  const form = useRef<HTMLFormElement>(null);
  return (
    <form ref={form} action={setStage} className="sp-stage-f">
      <input type="hidden" name="id" value={id} /><input type="hidden" name="back" value={back} />
      <select name="stage" defaultValue={stage} className={`sp-stage sp-s-${stage}`} aria-label={`Stage for ${label}`} onChange={() => form.current?.requestSubmit()}>
        {stages.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
      </select>
    </form>
  );
}
