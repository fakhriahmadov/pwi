"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useSubmit } from "@/components/useSubmit";
import { FORM_TOPICS as TOPICS } from "@/lib/enquiry-topics";

const STEPS: [string, string][] = [
  ["We read your message", "Every request reaches the institute’s team directly."],
  ["We reply by email", "Usually with a question or two, so we understand exactly what you need."],
  ["We make the introduction", "If someone in our network fits, we connect you both by email."],
];

/** Contact page body: the form (category, you, your message) and a side column with the request summary and what happens next. */
export function ContactForm({ initialTopic, subject = "", message = "", about = "", email, aside }: { initialTopic: string; subject?: string; message?: string; about?: string; email: string; aside?: ReactNode }) {
  const [topic, setTopic] = useState(initialTopic);
  const [subj, setSubj] = useState(subject);
  const { state, submit } = useSubmit("/api/enquiry");
  const msg = useRef<HTMLTextAreaElement>(null);
  const filled = !!(subject || message);
  const cur = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];
  // The message box grows with its text, so a pre-filled request is readable without scrolling inside it.
  const grow = () => { const el = msg.current; if (el) { el.style.height = "auto"; el.style.height = `${Math.min(el.scrollHeight + 2, 720)}px`; } };
  useEffect(grow, []);

  const side = (
    <aside className="ct-side">
      {filled && (
        <div className="ct-req">
          <span className="kicker">Your request</span>
          <b>{subj || subject}</b>
          <span>{cur.label}{about ? ` · ${about}` : ""}</span>
          <small>Filled in from your choices. Change anything in the form before sending.</small>
        </div>
      )}
      <div className="stack" style={{ ["--g" as string]: "16px" }}>
        <span className="kicker" style={{ color: "var(--ink-muted)" }}>What happens next</span>
        <ol className="ct-steps">{STEPS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
      </div>
      <div className="stack" style={{ ["--g" as string]: "6px", borderTop: "1px solid var(--line)", paddingTop: 20 }}>
        <span className="kicker" style={{ color: "var(--ink-muted)" }}>Prefer email?</span>
        <a href={`mailto:${email}`} className="h3" style={{ fontSize: 20, overflowWrap: "anywhere" }}>{email}</a>
      </div>
      {aside}
    </aside>
  );

  if (state.status === "done")
    return (
      <div className="ct-grid">
        <div className="ct-done" role="status">
          <span className="kicker">{cur.label}</span>
          <h2 className="h2">Message sent<span className="dot">.</span></h2>
          <p>Thank you. We’ve received your message{about ? ` about ${about}` : ""} and will reply by email.</p>
          <ol className="ct-steps">{STEPS.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ol>
          <div className="row" style={{ ["--g" as string]: "10px" }}><a className="btn btn-red" href="/founders">Back to the Founder hub</a><a className="btn btn-ghost" href="/">Home</a></div>
        </div>
      </div>
    );

  return (
    <div className="ct-grid">
      <form id="form" className="ct-form" onSubmit={(e) => submit(e, { topic, ...(about ? { about } : {}) })}>
        <fieldset className="ct-sec">
          <legend><span className="ct-n">01</span>What is it about?</legend>
          <div className="ct-topics">
            {TOPICS.map((t) => (
              <button key={t.id} type="button" className="ct-topic" aria-pressed={topic === t.id} onClick={() => setTopic(t.id)}>
                <b>{t.label}</b><span>{t.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="ct-sec">
          <legend><span className="ct-n">02</span>About you</legend>
          <div className="ct-2">
            <div className="field"><label htmlFor="c-name">Full name</label><input id="c-name" name="name" required className="input" autoComplete="name" /></div>
            <div className="field"><label htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" required className="input" autoComplete="email" /></div>
            <div className="field"><label htmlFor="c-org">Company or organisation <span className="ct-opt">optional</span></label><input id="c-org" name="company" className="input" autoComplete="organization" /></div>
            <div className="field"><label htmlFor="c-country">Where you live now <span className="ct-opt">optional</span></label><input id="c-country" name="country" className="input" autoComplete="country-name" /></div>
          </div>
        </fieldset>

        <fieldset className="ct-sec">
          <legend><span className="ct-n">03</span>Your message</legend>
          {filled && <p className="ct-filled">We’ve filled this in from your choices{about ? ` for ${about}` : ""}. Edit anything before sending.</p>}
          <div className="field"><label htmlFor="c-subject">Subject</label><input id="c-subject" name="subject" className="input" maxLength={200} value={subj} onChange={(e) => setSubj(e.target.value)} placeholder="In a few words" /></div>
          <div className="field"><label htmlFor="c-msg">Message</label><textarea ref={msg} id="c-msg" name="message" required className="input ct-msg" rows={6} maxLength={5000} defaultValue={message} onInput={grow} placeholder="Tell us what you have in mind." /></div>
        </fieldset>

        <div className="ct-send">
          <label className="check"><input type="checkbox" name="consent" required /><span>I agree that the Private Wealth Institute may store my details to answer this enquiry (<a href="/legal/privacy">privacy policy</a>).</span></label>
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          {state.status === "error" && <p className="notice err" role="alert">{state.message}</p>}
          <button className="btn btn-red" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending…" : "Send message →"}</button>
        </div>
      </form>
      {side}
    </div>
  );
}
