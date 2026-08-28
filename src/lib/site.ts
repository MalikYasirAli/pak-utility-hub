// Central site constants — change these in one place.
export const SITE_URL = "https://pak-utility-hub-v2vp.vercel.app";

// Google Analytics 4 measurement ID for the Pak Utility Hub website.
export const GA_MEASUREMENT_ID = "G-466L38BPSS";

// Contact email address for user questions, bug reports and suggestions.
export const CONTACT_EMAIL = "yasiralisattar137137@gmail.com";

export const canonical = (path: string) =>
  `${SITE_URL}${path === "/" ? "/" : path}`;
