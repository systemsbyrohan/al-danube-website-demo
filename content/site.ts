/**
 * Facts shared by both languages.
 * Contact details were taken from the current website (aldanubeoman.com) and
 * must be confirmed by Al Danube before launch.
 */
export const site = {
  url: "https://www.aldanubeoman.com",
  established: 2004,
  phone: { display: "+968 2200 7722", href: "tel:+96822007722" },
  fax: "+968 2200 7711",
  whatsapp: { display: "+968 7999 8012", href: "https://wa.me/96879998012" },
  email: "info@aldanubeoman.com",
};

/**
 * NEXT_PUBLIC_REVIEW_MODE=on shows "awaiting client content" notes, proposed
 * values and empty sections, for working sessions with the client.
 */
export const REVIEW = process.env.NEXT_PUBLIC_REVIEW_MODE === "on";

/** Search engines stay blocked until the launch build sets this to "on". */
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "on";

/**
 * The preview build shows the sections still awaiting approval, each clearly
 * labelled. The launch build (indexable) leaves them out.
 */
export const SAMPLE = !INDEXABLE;

/** URL that receives enquiry form posts. Empty = demonstration only. */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
