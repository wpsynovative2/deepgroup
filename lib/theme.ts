/**
 * Site look, under client review (December 2026).
 *
 *   "gold"    Burnt amber to gold gradient, peach and black, with Cormorant
 *             Garamond headings and Montserrat text.
 *   "classic" The original maroon and gold look.
 *
 * This one switch covers every page, the browser bar color and the share images.
 */
export const SITE_THEME = "gold" as "gold" | "classic";

/** Hex colors for places that cannot read CSS variables (manifest, viewport, share images). */
export const THEME_COLORS =
  SITE_THEME === "gold"
    ? { primary: "#a65300", band: "#6b3606", accent: "#f5c563", tint: "#feefd5" }
    : { primary: "#650727", band: "#650727", accent: "#c9943c", tint: "#f6ecd9" };
