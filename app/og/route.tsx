import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import path from "path";
import { ogImageAllowed, ogSign } from "@/lib/og";

// Share card for a page (1200×630): section, page name, address. Linked from each page's Open Graph tags.
export const runtime = "nodejs";

const INK = "#0A0A0A", PAPER = "#FFFFFF", RED = "#E5484A", STONE = "#B5B0A8", LINE = "#2B2926";
let fonts: { name: string; data: Buffer; weight: 400 | 500; style: "normal" }[] | null = null;
async function loadFonts() {
  if (fonts) return fonts;
  const f = (n: string) => readFile(path.join(process.cwd(), "lib/og-fonts", n));
  const [g4, g5, p4, p5] = await Promise.all([f("space-grotesk-400.ttf"), f("space-grotesk-500.ttf"), f("poppins-400.ttf"), f("poppins-500.ttf")]);
  fonts = [
    { name: "Space Grotesk", data: g4, weight: 400, style: "normal" }, { name: "Space Grotesk", data: g5, weight: 500, style: "normal" },
    { name: "Poppins", data: p4, weight: 400, style: "normal" }, { name: "Poppins", data: p5, weight: 500, style: "normal" },
  ];
  return fonts;
}

async function picture(src: string, origin: string) {
  try {
    const r = await fetch(new URL(src, origin), { cache: "force-cache" });
    const type = r.headers.get("content-type") || "";
    if (!r.ok || !/^image\/(jpeg|png|webp)/.test(type)) return null;
    return `data:${type.split(";")[0]};base64,${Buffer.from(await r.arrayBuffer()).toString("base64")}`;
  } catch { return null; }
}

export async function GET(req: Request) {
  const u = new URL(req.url);
  const title = (u.searchParams.get("t") || "").slice(0, 160), kicker = u.searchParams.get("k") || undefined;
  const pagePath = u.searchParams.get("p") || "/", image = u.searchParams.get("i") || undefined;
  const signed = title && u.searchParams.get("s") === ogSign({ title, kicker, path: pagePath, image });
  if (!signed) return new Response("Not found", { status: 404 });

  const pic = image && ogImageAllowed(image) ? await picture(image, u.origin) : null;
  const len = title.length, wide = !pic;
  const size = wide ? (len <= 14 ? 132 : len <= 28 ? 104 : len <= 48 ? 80 : len <= 80 ? 64 : 52) : (len <= 14 ? 104 : len <= 28 ? 80 : len <= 48 ? 64 : len <= 80 ? 52 : 44);
  const full = "privatewealth.institute" + (pagePath === "/" ? "" : pagePath), max = wide ? 68 : 44;
  const address = full.length > max ? full.slice(0, max - 1) + "…" : full;
  const words = title.replace(/[.\s]+$/, "").split(/\s+/);

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", background: INK, color: PAPER, fontFamily: "Poppins" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px 56px" }}>
          <div style={{ display: "flex", fontFamily: "Space Grotesk", fontWeight: 500, fontSize: 30, letterSpacing: "-0.02em" }}>
            <span>Private</span><span style={{ color: RED, marginLeft: -5 }}>.</span><span style={{ marginLeft: 8 }}>Wealth Institute</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {kicker && <div style={{ display: "flex", fontSize: 20, fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: RED }}>{kicker}</div>}
            {/* One item per word so the closing red full stop stays on the last word when the title wraps. */}
            <div style={{ display: "flex", flexWrap: "wrap", columnGap: size * 0.26, fontFamily: "Space Grotesk", fontWeight: 400, fontSize: size, lineHeight: 1.04, letterSpacing: "-0.04em", maxWidth: wide ? 1040 : 640 }}>
              {words.map((w, i) => i < words.length - 1 ? <span key={i}>{w}</span> : <span key={i} style={{ display: "flex" }}><span>{w}</span><span style={{ color: RED }}>.</span></span>)}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, borderTop: `1px solid ${LINE}`, paddingTop: 24, fontSize: 22, color: STONE }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: RED }} />
            {address}
          </div>
        </div>
        {pic && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={pic} alt="" width={420} height={630} style={{ width: 420, height: 630, objectFit: "cover" }} />
        )}
      </div>
    ),
    { width: 1200, height: 630, fonts: await loadFonts(), headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable" } },
  );
}
