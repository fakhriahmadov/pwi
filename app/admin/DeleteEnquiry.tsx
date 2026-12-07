"use client";

/** Deletes one enquiry for good, after the admin confirms. */
export function DeleteEnquiry({ id, name }: { id: string; name: string }) {
  return (
    <form method="post" action={`/api/admin/registrations/${id}`} onSubmit={(e) => { if (!window.confirm(`Delete the enquiry from ${name}? This cannot be undone.`)) e.preventDefault(); }}>
      <button className="chip" name="action" value="enquiry-delete">Delete</button>
    </form>
  );
}
