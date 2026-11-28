import { NextResponse } from "next/server";
import { storeImage, UploadError } from "@/lib/media";
import { adminFromRequest } from "@/lib/accounts";

/** Uploads an image for use inside an article body. Returns its URL. */
export async function POST(req: Request) {
  const admin = await adminFromRequest(req);
  if (admin instanceof Response) return admin;
  try {
    const id = await storeImage((await req.formData()).get("file"));
    if (!id) return NextResponse.json({ ok: false, message: "Please choose an image." }, { status: 400 });
    return NextResponse.json({ ok: true, url: `/media/${id}` });
  } catch (e) {
    const msg = e instanceof UploadError ? e.message : "The upload failed. Please try again.";
    if (!(e instanceof UploadError)) console.error(e);
    return NextResponse.json({ ok: false, message: msg }, { status: 400 });
  }
}
