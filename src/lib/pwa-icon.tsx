import { ImageResponse } from "next/og";

import { THEME_COLOR, type Theme } from "@/lib/theme";

/**
 * The app's mark, drawn on a 1024 grid: a red tent with a dark open door, on
 * a sage hill under an amber sun, on peach. The same drawing is the design
 * system's app icon (Assets, App icons); change both together.
 *
 * Full-bleed and square: iOS and Android cut their own rounded or round shape,
 * and everything sits inside the central 80%, so a round "maskable" crop keeps
 * all of it. Rendered on demand through ImageResponse, so there are no binary
 * PNGs to keep in sync.
 */
const MARK = { peach: "#ffd6bc", sun: "#ffe3a3", sage: "#d9e8c4", tent: "#e24b2e", door: "#3b2230" };

function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">
      <rect width="1024" height="1024" fill={MARK.peach} />
      <circle cx="660" cy="372" r="150" fill={MARK.sun} />
      <path d="M0 790 C 180 700 360 690 520 730 S 860 770 1024 700 L 1024 1024 L 0 1024 Z" fill={MARK.sage} />
      <path
        d="M512 236 L 806 770 L 218 770 Z"
        fill={MARK.tent}
        stroke={MARK.tent}
        strokeWidth="28"
        strokeLinejoin="round"
      />
      <path
        d="M512 498 L 596 770 L 428 770 Z"
        fill={MARK.door}
        stroke={MARK.door}
        strokeWidth="16"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The home-screen icon, any size. */
export function renderIcon(size: number) {
  return new ImageResponse(<Mark size={size} />, { width: size, height: size });
}

/**
 * Android's status-bar icon for a notification: one colour, transparent, the
 * door cut out. The system tints it, so only the shape counts.
 */
export function renderBadge(size: number) {
  return new ImageResponse(
    (
      <svg width={size} height={size} viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
        <path
          fill="#ffffff"
          fillRule="evenodd"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinejoin="round"
          d="M48 14 84 80H12Z M48 46 58 80H38Z"
        />
      </svg>
    ),
    { width: size, height: size },
  );
}

/**
 * The iOS launch screen: the icon, rounded like on the home screen, centred
 * on the theme's canvas. iOS shows it while an installed app starts, instead
 * of a blank white screen.
 */
export function renderSplash(width: number, height: number, theme: Theme) {
  const icon = Math.round(width * 0.3);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: THEME_COLOR[theme],
        }}
      >
        <div
          style={{
            display: "flex",
            width: icon,
            height: icon,
            borderRadius: Math.round(icon * 0.225),
            overflow: "hidden",
          }}
        >
          <Mark size={icon} />
        </div>
      </div>
    ),
    { width, height },
  );
}
