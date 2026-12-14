import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { NewTabHint } from "@/components/NewTabHint";
import { DRIVEDESK, PRODUCTS } from "@/lib/solutions";

/*
 * The stats strip that closes Design D's dark hero band. It is a separate
 * component (and a separate <section>) only because it was already one — it is
 * meant to read as the bottom of the hero, so it carries the same
 * data-surface="dark" and the same background, joined by a hairline.
 *
 * Order is D's: clients, projects, years. D had a fourth, "24/7 client support",
 * dropped on 2026-08-16 — a studio of this size cannot staff a round-the-clock
 * desk, and a promise the business cannot keep is worse than no promise.
 */
/**
 * @param showProduct - render the own-products row (DriveDesk, bangipos,
 *   bangifidelity) under the stats. Default true
 *   (the home page). /about passes false: it renders this same component AND
 *   has its own DriveDesk entry in the founding-story column, where the fact
 *   sits better next to "founded 2020 / 12 people / four practices". Without
 *   this the product would appear twice on one page.
 */
export async function ThesisLineStats({
  showProduct = true,
}: {
  showProduct?: boolean;
}) {
  const t = await getTranslations("Home.thesis");

  const stats = [
    { value: t("clientsValue"), label: t("clientsLabel") },
    { value: t("projectsValue"), label: t("projectsLabel") },
    { value: t("yearsValue"), label: t("yearsLabel") },
  ];

  /*
   * Our own live products, DriveDesk first. Names, lines and link labels are
   * messages; the URLs come from lib/solutions so this row and /solutions
   * cannot point at different addresses.
   */
  const pos = PRODUCTS.find((p) => p.key === "pos")!;
  const fid = PRODUCTS.find((p) => p.key === "fid")!;
  const products = [
    {
      name: t("productName"),
      body: t("productBody"),
      cta: t("productCta"),
      url: DRIVEDESK.url,
    },
    { name: t("posName"), body: t("posBody"), cta: t("posCta"), url: pos.url },
    { name: t("fidName"), body: t("fidBody"), cta: t("fidCta"), url: fid.url },
  ];

  return (
    <section
      id="thesis"
      data-surface="dark"
      className="border-border bg-background border-t"
    >
      <div className="max-w-content mx-auto px-4 py-14 text-center sm:px-6 sm:py-16">
        <p className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
          {t("eyebrow")}
        </p>

        <h2 className="font-display text-foreground mx-auto mt-4 max-w-2xl text-xl font-bold tracking-tight text-balance sm:text-2xl">
          {t("headline")}
        </h2>

        {/*
          Three across at every width. It was `grid-cols-2 sm:grid-cols-4`,
          which balanced with four stats — 2×2 on mobile, one row on desktop.
          With three, that leaves an orphan on the second mobile row and an
          empty fourth column pulling the row off-centre on desktop.
        */}
        {/*
         * tabular-nums on the values. These are three numbers set side by side
         * in a grid at 48px, and proportional digits give "20", "24" and "5"
         * three different optical widths under three centred labels — the kind
         * of misalignment that is invisible until you notice it and then cannot
         * be unseen. Tabular figures are what a numeric column wants.
         *
         * It also protects the /ar values, which are authored with the sign on
         * the far side to survive bidi; equal-width digits keep those from
         * drifting relative to their labels.
         */}
        <dl className="reveal-stagger border-border mt-12 grid grid-cols-3 gap-y-10 border-t pt-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-2">
              <dt className="text-muted-foreground font-mono text-xs tracking-wider">
                {stat.label}
              </dt>
              <dd className="font-display text-secondary-container text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        {/*
         * Our own products, one screen below the hero.
         *
         * Everything above this line is a claim — 20+, 24+, 5y, "code that
         * lasts" — and a visitor has no way to check any of it until the
         * featured case, a screen further down. These are the things on the
         * page they can verify in a click: products we built and run, live on
         * their own domains. They belong where the claims are made, not only
         * in /solutions where someone has to go looking for them.
         *
         * A footnote row, not cards. The stats are the point of this band; the
         * products sit under them as three short columns with a link each —
         * stacked on mobile, three across from sm — so the band grows by a
         * line or two rather than by a second section.
         */}
        {showProduct && (
          <div className="border-border mt-10 border-t pt-8">
            <p className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
              {t("productLabel")}
            </p>
            <ul className="reveal-stagger mt-6 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-3 sm:gap-6">
              {products.map((p) => (
                <li key={p.url} className="flex flex-col items-center gap-2">
                  <span className="font-display text-foreground text-xl font-bold tracking-tight">
                    {p.name}
                  </span>
                  <span className="font-body text-muted-foreground max-w-xs text-sm text-balance">
                    {p.body}
                  </span>
                  {/* Plain <a>: leaves the site, so it must not be locale-prefixed. */}
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-container focus-visible:ring-ring mt-1 inline-flex items-center gap-1.5 rounded-sm py-1.5 font-mono text-sm underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {p.cta}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 rtl:-scale-x-100"
                    />
                    <NewTabHint />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
