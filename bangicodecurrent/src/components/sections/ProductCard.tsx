import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { NewTabHint } from "@/components/NewTabHint";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/solutions";

/*
 * One of Bangicode's own live products other than DriveDesk (bangipos,
 * bangifidelity). Rendered as a pair under the DriveDesk panel, on the home
 * row and on /solutions, from the same component so the two surfaces cannot
 * describe a product differently.
 *
 * Light card on purpose. The DriveDesk panel above it is the one dark surface
 * in the section; two more dark panels would turn the band into a wall of
 * navy, and the product logos are designed for light grounds (navy BANGI).
 *
 * No data-placeholder: these are live products, not illustrative patterns.
 */
export async function ProductCard({
  product,
  namespace,
  headingLevel = "h3",
}: {
  product: Product;
  namespace: "Home.solutions" | "Solutions";
  headingLevel?: "h2" | "h3";
}) {
  const t = await getTranslations(namespace);
  const k = product.key;
  const Heading = headingLevel;

  return (
    <article className="reveal border-border bg-card flex flex-col rounded-lg border p-8 shadow-xs">
      <div className="flex flex-wrap items-center gap-3">
        <span className="bg-spark text-spark-foreground w-fit rounded-full px-2.5 py-1 font-mono text-xs">
          {t("ddBadge")}
        </span>
        <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
          {product.domain}
        </span>
      </div>

      {/*
       * The logo carries the brand; the heading carries the name for screen
       * readers and search. The logo's alt is empty because the heading right
       * under it already says the same word — announcing it twice is noise.
       * The SVG carries its own clear space (64 of 560 units, ~11%), hence the
       * negative start margin to line the tile up with the text edge.
       * `unoptimized`: an SVG gains nothing from the image optimiser, which
       * refuses SVG by default anyway.
       */}
      <Image
        src={product.logo.src}
        width={product.logo.width}
        height={product.logo.height}
        alt=""
        unoptimized
        className="-ms-3 mt-4 h-20 w-auto self-start sm:h-24"
      />

      <Heading className="sr-only">{t(`${k}Name`)}</Heading>
      <p className="font-display text-primary mt-5 text-lg font-bold tracking-tight text-balance">
        {t(`${k}Tagline`)}
      </p>
      <p className="font-body text-muted-foreground mt-3 text-sm leading-relaxed text-pretty sm:text-base">
        {t(`${k}Body`)}
      </p>

      <ul className="reveal-stagger mt-6 flex list-none flex-wrap gap-2 p-0">
        {product.featureKeys.map((f) => (
          <li
            key={f}
            className="border-border text-foreground/80 rounded-full border px-3 py-1 font-mono text-xs"
          >
            {t(f)}
          </li>
        ))}
      </ul>

      {/* mt-auto pins the buttons to the bottom so the pair lines up when one
          body runs a line longer than the other. Plain <a>: leaves the site,
          so it must not be locale-prefixed. */}
      <div className="mt-auto pt-8">
        <Button asChild variant="primary" shape="pill">
          <a href={product.url} target="_blank" rel="noopener noreferrer">
            {t(`${k}Cta`)}
            <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
            <NewTabHint />
          </a>
        </Button>
      </div>
    </article>
  );
}
