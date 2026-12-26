import { renderBadge, renderIcon, renderSplash } from "@/lib/pwa-icon";
import { SPLASH_SCREENS } from "@/lib/pwa-splash";

/** Home-screen icon sizes the manifest lists. */
const SIZES = [192, 512];

/**
 * Every generated app image, under one path the proxy already lets through:
 *   /pwa-icon/192, /pwa-icon/512           the home-screen icon
 *   /pwa-icon/badge                        Android's notification badge
 *   /pwa-icon/splash-light-1179x2556       an iOS launch screen (see pwa-splash.ts)
 */
export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const { size } = await params;

  if (size === "badge") return renderBadge(96);

  const splash = /^splash-(light|dark)-(\d+)x(\d+)$/.exec(size);
  if (splash) {
    const [, theme, w, h] = splash;
    const known = SPLASH_SCREENS.some((s) => s.w === Number(w) && s.h === Number(h));
    if (!known) return new Response("Not found", { status: 404 });
    return renderSplash(Number(w), Number(h), theme as "light" | "dark");
  }

  const n = Number(size);
  if (!SIZES.includes(n)) return new Response("Not found", { status: 404 });
  return renderIcon(n);
}
