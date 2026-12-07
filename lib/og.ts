import { createHmac } from "crypto";
import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Share cards: every page gets its own 1200×630 image with the page's name, its section and its address,
 * drawn by /og. The parameters are signed so the image address cannot be used to put other text on a card
 * that carries the institute's name.
 */
export type OgCard = { title: string; kicker?: string; path: string; image?: string };

const secret = () => process.env.AUTH_SECRET || "pwi-og-cards";
const payload = (c: OgCard) => [c.title, c.kicker ?? "", c.path, c.image ?? ""].join("\u0000");
export const ogSign = (c: OgCard) => createHmac("sha256", secret()).update(payload(c)).digest("hex").slice(0, 20);

/** Only images this site serves can be placed on a card. */
export const ogImageAllowed = (src?: string) => !!src && /^\/(images|media)\/[\w./%-]+$/.test(src) && !src.includes("..");

/** Full addresses on this site (as some helpers return) become paths. */
const local = (src?: string) => (src && src.startsWith(site.url) ? src.slice(site.url.length) : src);

export function ogUrl(c: OgCard) {
  const img = local(c.image);
  const card = { ...c, image: ogImageAllowed(img) ? img : undefined };
  const q = new URLSearchParams({ t: card.title, p: card.path });
  if (card.kicker) q.set("k", card.kicker);
  if (card.image) q.set("i", card.image);
  q.set("s", ogSign(card));
  return `/og?${q.toString()}`;
}

/**
 * Open Graph + X/Twitter tags for a page, with its own card. `title` is the name on the card and in the link
 * preview; `extra` adds article fields (publishedTime, section…).
 */
export function shareMeta(o: { title: string; description?: string; kicker?: string; path: string; image?: string; type?: "website" | "article"; extra?: Record<string, unknown>; cardTitle?: string }): Pick<Metadata, "openGraph" | "twitter"> {
  const img = ogUrl({ title: o.cardTitle ?? o.title, kicker: o.kicker, path: o.path, image: o.image });
  const alt = `${o.cardTitle ?? o.title} — ${site.name}`;
  return {
    openGraph: { siteName: site.name, locale: "en_GB", type: o.type ?? "website", title: o.title, ...(o.description ? { description: o.description } : {}), url: o.path, images: [{ url: img, width: 1200, height: 630, alt }], ...(o.extra ?? {}) } as Metadata["openGraph"],
    twitter: { card: "summary_large_image", title: o.title, ...(o.description ? { description: o.description } : {}), images: [img] },
  };
}
