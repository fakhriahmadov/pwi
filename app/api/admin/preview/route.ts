import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { adminFromRequest } from "@/lib/accounts";

/** Turns on preview (draft) mode for the signed-in admin, then opens the page. */
export async function GET(req: Request) {
  const admin = await adminFromRequest(req);
  if (admin instanceof Response) return admin;
  const path = new URL(req.url).searchParams.get("path") || "/";
  (await draftMode()).enable();
  redirect(path.startsWith("/") && !path.startsWith("//") ? path : "/");
}
