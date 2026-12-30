import localFont from "next/font/local";
import { SITE_THEME } from "@/lib/theme";
import "./site-theme.css";

// Variable font: one file covers every weight. The headings reuse the Cormorant Garamond
// the root layout already loads (--font-cormorant).
const sans = localFont({ src: "../../app/fonts/montserrat.woff2", weight: "100 900", display: "swap" });

/**
 * Turns the gold theme on (switch: SITE_THEME in lib/theme.ts). It hands Montserrat to
 * site-theme.css as a CSS variable, and its data-site-theme attribute is the marker
 * every rule in that file is gated on.
 */
export function SiteTheme() {
  if (SITE_THEME !== "gold") return null;
  return (
    <style
      data-site-theme="gold"
      dangerouslySetInnerHTML={{ __html: `body{--font-home-sans:${sans.style.fontFamily}}` }}
    />
  );
}
