import { db } from "@/lib/db";
import { adminFromRequest } from "@/lib/accounts";

/** Opens a saved sponsor PDF for the admin who wants to check it. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const who = await adminFromRequest(req);
  if (who instanceof Response) return who;
  const { id } = await params;
  const f = await db.sponsorFile.findUnique({ where: { id } });
  if (!f) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(f.data), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${f.name.replace(/"/g, "")}"`, "Cache-Control": "private, no-store" },
  });
}
