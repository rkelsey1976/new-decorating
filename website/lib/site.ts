/**
 * Site-wide config for SEO and absolute URLs.
 */

export const SITE_URL = "https://new-decorating.co.uk";

/** Business name for titles and branding */
export const SITE_NAME = "New Decorating";

/** Default meta title: targets "painter & decorator in bath" + 25 years USP (~60 chars) */
export const DEFAULT_META_TITLE = `Painter & Decorator in Bath | 25+ Years Experience | ${SITE_NAME}`;

/**
 * Google Business Profile – link for customers to leave a review (from GBP "Share review form").
 */
export const GBP_REVIEW_URL = "https://share.google/fUJXUr6TOncvERdQA";

/**
 * Google Maps – your business listing (for "View on Maps" / "Find us on Google Maps" links and schema sameAs/hasMap).
 * Uses the profile's permanent CID link (from the Google Business Profile mapsUri), which does not carry the
 * business name, so it stays valid when the profile name changes. Profile name since 7 Dec 2026: "New Decorating".
 */
export const GBP_MAPS_URL = "https://maps.google.com/maps?cid=16983748623855499291";

/**
 * Google Maps embed – iframe src for embedding your place on the homepage.
 * To update: Google Maps → your place → Share → Embed a map → copy the iframe src.
 */
/** Zoom 4 = wide view */
export const GBP_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19898.763234!2d-2.3987877!3d51.3759541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f4.1!3m3!1m2!1s0x8dcb0406d73cfc5f%3A0xebb26563bf6fb81b!2sNew%20Decorating!5e0!3m2!1sen!2suk";

/** Display review count and rating for trust bar / hero (keep in sync with reviewJsonLd on homepage) */
export const GOOGLE_REVIEW_COUNT = 17;
export const GOOGLE_RATING = 5;
