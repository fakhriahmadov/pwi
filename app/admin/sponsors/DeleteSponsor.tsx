"use client";
import { deleteSponsor } from "./actions";

/** Deletes a sponsor and its history after the admin confirms. */
export function DeleteSponsor({ id, name }: { id: string; name: string }) {
  return (
    <form action={deleteSponsor} onSubmit={(e) => { if (!window.confirm(`Delete ${name} and its history? This cannot be undone.`)) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <button className="btn btn-ghost sp-danger">Delete sponsor</button>
    </form>
  );
}
