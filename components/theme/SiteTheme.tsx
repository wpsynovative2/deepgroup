import { Montserrat } from "next/font/google";
import { SITE_THEME } from "@/lib/theme";
import "./site-theme.css";

// Variable font: one file covers every weight. The headings reuse the Cormorant Garamond
// the root layout already loads (--font-cormorant). Loading a second copy here would merge
// with that one under the same family name and change the script text in the classic look.
const sans = Montserrat({ subsets: ["latin"], display: "swap" });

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
