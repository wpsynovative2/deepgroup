import { Montserrat } from "next/font/google";
import "./home-theme.css";

/**
 * Home page look, under client review (December 2026).
 *
 *   "gold"    New palette: burnt amber to gold gradient, peach and black,
 *             with Cormorant Garamond headings and Montserrat text.
 *   "classic" The original maroon and gold look, exactly as before.
 *
 * Only the home page reads this switch. Every other page always stays classic.
 * To remove the trial for good: delete this file and home-theme.css, then
 * remove <HomeTheme /> and the viewport export from app/page.tsx and the
 * data-hero-last span from components/home/Hero.tsx.
 */
export const HOME_THEME: "gold" | "classic" = "gold";

// Variable font: one file covers every weight. The headings reuse the Cormorant Garamond
// the root layout already loads (--font-cormorant). Loading a second copy here would merge
// with that one under the same family name and change the script text on other pages.
const sans = Montserrat({ subsets: ["latin"], display: "swap" });

/**
 * Turns the trial theme on for the page it is rendered in. It hands Montserrat to
 * home-theme.css as a CSS variable, and its data-home-theme attribute is the marker
 * every rule in that file is gated on. Client navigation removes it with the page.
 */
export function HomeTheme() {
  if (HOME_THEME !== "gold") return null;
  return (
    <style
      data-home-theme="gold"
      dangerouslySetInnerHTML={{ __html: `body{--font-home-sans:${sans.style.fontFamily}}` }}
    />
  );
}
