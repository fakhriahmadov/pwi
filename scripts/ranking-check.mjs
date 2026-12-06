#!/usr/bin/env node
/**
 * Back-test for the Founder hub ranking (lib/founder-score.ts) against the built-in data (content/founders.ts).
 *   node scripts/ranking-check.mjs            → run the rule checks and compare with the saved snapshot
 *   node scripts/ranking-check.mjs --update   → save today's results as the new snapshot (after a deliberate change)
 * Exits with 1 when a rule fails. Changed results are reported, not failed: review them, then --update.
 * Admin → Founder hub runs the same checks on the live data (including admin edits).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { countries } from "../content/founders.ts";
import { ruleChecks, compareSnapshot, makeSnapshot, DEFAULT_WEIGHTS, METHOD_VERSION, dataHash } from "../lib/founder-score.ts";

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "../content/founder-ranking-snapshot.json");
if (process.argv.includes("--update")) {
  fs.writeFileSync(file, JSON.stringify(makeSnapshot(countries, DEFAULT_WEIGHTS, new Date().toISOString().slice(0, 10)), null, 1) + "\n");
  console.log("Snapshot saved:", path.relative(process.cwd(), file));
  process.exit(0);
}
const snap = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
let failed = 0;
console.log(`Method ${METHOD_VERSION} · data ${dataHash(countries)} · snapshot ${snap ? `${snap.made} (method ${snap.method}, data ${snap.data})` : "none"}\n`);
for (const r of ruleChecks(countries, DEFAULT_WEIGHTS)) {
  console.log(`${r.problems.length ? "FAIL" : "pass"}  ${r.rule}`);
  r.problems.slice(0, 5).forEach((p) => console.log("        " + p));
  if (r.problems.length) failed++;
}
console.log("");
for (const c of compareSnapshot(countries, snap, DEFAULT_WEIGHTS)) {
  console.log(`${c.same ? "same   " : "CHANGED"}  ${c.b.label}`);
  if (!c.same) { console.log("          was: " + (c.was.join(" | ") || "—")); console.log("          now: " + c.now.join(" | ")); }
}
process.exit(failed ? 1 : 0);
