/**
 * What /solutions shows, in two tiers.
 *
 * DRIVEDESK is a real, shipping product that Bangicode built and runs. It has a
 * login, a demo booking, its own domain, and paying-customer plumbing
 * (multi-tenant, multi-currency, white-label). It is NOT illustrative, it is not
 * data-placeholder, and it must never sit under the "not sold off the shelf"
 * note — that note would be a false statement about a live product.
 *
 * SOLUTIONS are the remaining ILLUSTRATIVE patterns: shapes that recur across
 * client work, built per client, not products for sale. Everything rendering
 * them keeps `data-placeholder="true"` and the visible disclaimer.
 *
 * Copy lives in the `Solutions` message namespace under each `key` prefix, and
 * the homepage row seeds name/tag/summary from `Home.solutions` so the two
 * surfaces cannot describe the same platform differently.
 *
 * Note on key numbering: the pattern keys stay p02–p04 even though there are now
 * three of them. p01 was RentFlow, the invented placeholder DriveDesk replaced.
 * Renumbering would have meant ~90 key renames across three locale files for
 * zero user-visible change, in the same commit that introduces new product copy.
 */
export const DRIVEDESK = {
  /** Canonical product site. Opened in a new tab. */
  url: "https://drivedesk.ma",
  /**
   * Message keys for the six feature chips, in display order, mirroring
   * drivedesk.ma's own feature grid. Shared so the home row and /solutions
   * cannot drift — they were two hand-written lists of the same six keys.
   *
   * The copy itself lives in the `Home.solutions` and `Solutions` catalogs
   * because it is translated, not configuration.
   *
   * NOTE: deliberately no `slug`. There is no /solutions/drivedesk route — the
   * product lives on its own domain and the card links out. A slug here read as
   * a promise of a route that returns 404.
   */
  featureKeys: ["ddF01", "ddF02", "ddF03", "ddF04", "ddF05", "ddF06"],
} as const;

/**
 * The other products Bangicode builds and runs, shown as a pair of cards under
 * the DriveDesk panel. Same tier as DriveDesk — real, live, on their own
 * domains — so the same rules apply: NO data-placeholder, never under the
 * "not sold off the shelf" note, and the card links out rather than to a
 * /solutions/<slug> route that does not exist.
 *
 * DriveDesk keeps the full-width featured panel because it is the one with a
 * case study behind it (RentCar.ma, FeaturedCase). These two are its siblings,
 * not its replacements.
 *
 * `key` is the message-key prefix in both `Home.solutions` and `Solutions`
 * (`<key>Name`, `<key>Tagline`, `<key>Body`, `<key>F01…`, `<key>Cta`).
 *
 * Logos are the `-horizontal-compact` lockups from each product's design
 * system (no tagline — the card states the tagline in text, translated). They
 * are drawn in paths, so they need no font, and the intrinsic size is the
 * SVG's own viewBox.
 */
export const PRODUCTS = [
  {
    key: "pos",
    url: "https://bangipos.ma",
    domain: "bangipos.ma",
    logo: { src: "/products/bangipos.svg", width: 1297, height: 560 },
    featureKeys: ["posF01", "posF02", "posF03", "posF04", "posF05", "posF06"],
  },
  {
    key: "fid",
    url: "https://bangifidelity.ma",
    domain: "bangifidelity.ma",
    logo: { src: "/products/bangifidelity.svg", width: 1596, height: 560 },
    featureKeys: ["fidF01", "fidF02", "fidF03", "fidF04", "fidF05", "fidF06"],
  },
] as const;

export type Product = (typeof PRODUCTS)[number];

export const SOLUTIONS = [
  { slug: "tableserve", key: "p02" },
  { slug: "scholaris", key: "p03" },
  { slug: "shopcore", key: "p04" },
] as const;

export type Solution = (typeof SOLUTIONS)[number];

export function findSolution(slug: string): Solution | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
