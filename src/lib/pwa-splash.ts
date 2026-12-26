import type { Theme } from "@/lib/theme";

/**
 * iPhone launch screens, one per screen size iOS still asks for, in pixels,
 * with the CSS size and pixel ratio its media query matches on. iOS picks the
 * one whose query fits the device exactly and shows nothing for the rest.
 *
 * Kept apart from pwa-icon.tsx so the root layout can list them without
 * pulling in the image renderer.
 */
export const SPLASH_SCREENS = [
  { w: 1320, h: 2868, cssW: 440, cssH: 956, ratio: 3 }, // 16 Pro Max
  { w: 1206, h: 2622, cssW: 402, cssH: 874, ratio: 3 }, // 16 Pro
  { w: 1290, h: 2796, cssW: 430, cssH: 932, ratio: 3 }, // 14-15 Pro Max, 15-16 Plus
  { w: 1179, h: 2556, cssW: 393, cssH: 852, ratio: 3 }, // 14-15 Pro, 15, 16
  { w: 1284, h: 2778, cssW: 428, cssH: 926, ratio: 3 }, // 12-13 Pro Max, 14 Plus
  { w: 1170, h: 2532, cssW: 390, cssH: 844, ratio: 3 }, // 12-14, 12-13 Pro
  { w: 1125, h: 2436, cssW: 375, cssH: 812, ratio: 3 }, // X, XS, 11 Pro, 12-13 mini
  { w: 1242, h: 2688, cssW: 414, cssH: 896, ratio: 3 }, // XS Max, 11 Pro Max
  { w: 828, h: 1792, cssW: 414, cssH: 896, ratio: 2 }, // XR, 11
  { w: 750, h: 1334, cssW: 375, cssH: 667, ratio: 2 }, // SE, 8
] as const;

const THEMES: Theme[] = ["light", "dark"];

export const splashPath = (theme: Theme, w: number, h: number) => `/pwa-icon/splash-${theme}-${w}x${h}`;

/** For `metadata.appleWebApp.startupImage`: every size, in light and in dark. */
export const startupImages = SPLASH_SCREENS.flatMap((s) =>
  THEMES.map((theme) => ({
    url: splashPath(theme, s.w, s.h),
    media:
      `(device-width: ${s.cssW}px) and (device-height: ${s.cssH}px) and ` +
      `(-webkit-device-pixel-ratio: ${s.ratio}) and (orientation: portrait) and ` +
      `(prefers-color-scheme: ${theme})`,
  })),
);
