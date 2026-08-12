// Central site constants — change these in one place.
export const SITE_URL = "https://pak-utility-hub-v2vp.vercel.app";

// Placeholder contact address. Replace with your real inbox when ready.
export const CONTACT_EMAIL = "contact@example.com";

export const canonical = (path: string) => `${SITE_URL}${path === "/" ? "/" : path}`;
