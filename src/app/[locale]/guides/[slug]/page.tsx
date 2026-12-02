import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { guides, guideBySlug, type Guide, type GuideBlock } from "@/data/guides";
import { getTier, priceLabel } from "@/data/pricing";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { updated, schemaDate } from "@/data/dates";
import { businessId } from "@/lib/business-schema";
import { JsonLd } from "@/components/JsonLd";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { buttonClass } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { languageAlternates, shareMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

// One guide, at a translated address: /en/guides/website-cost-cameroon,
// /fr/guides/prix-site-web-cameroun. The answer first, then the details,
// then the service it leads to.

// Each language only has its own slugs; any other address is a 404.
export const dynamicParams = false;

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = params.locale as Locale;
  return guides.map((guide) => ({ slug: guide.slug[locale] }));
}

const pathsOf = (guide: Guide) => ({ en: `/guides/${guide.slug.en}`, fr: `/guides/${guide.slug.fr}` });

export async function generateMetadata(props: PageProps<"/[locale]/guides/[slug]">): Promise<Metadata> {
  const { slug, locale } = (await props.params) as { slug: string; locale: Locale };
  const guide = guideBySlug(slug, locale);
  if (!guide) return {};
  return {
    title: guide.title[locale],
    description: guide.metaDescription[locale],
    alternates: languageAlternates(locale, pathsOf(guide)),
    ...shareMetadata(locale, {
      title: guide.title[locale],
      description: guide.metaDescription[locale],
      path: `/${locale}${pathsOf(guide)[locale]}`,
      type: "article",
    }),
  };
}

function Block({ block, locale }: { block: GuideBlock; locale: Locale }) {
  switch (block.type) {
    case "p":
      return <p className="mt-4 text-[17px] leading-relaxed text-ink">{block.text[locale]}</p>;
    case "list":
      return (
        <ul className="mt-4 list-disc space-y-2 pl-5 text-[17px] leading-relaxed text-ink marker:text-label">
          {block.items.map((item) => (
            <li key={item.en}>{item[locale]}</li>
          ))}
        </ul>
      );
    case "checklist":
      return (
        <ul className="mt-4 space-y-2.5">
          {block.items.map((item) => (
            <li key={item.en} className="flex gap-2.5 text-[17px] text-ink">
              <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden className="mt-1 shrink-0 text-accent">
                <path d="M3 8.5l3.2 3.2L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              {item[locale]}
            </li>
          ))}
        </ul>
      );
    case "prices":
      return (
        <div className="mt-5">
          <table className="w-full border-collapse text-left text-[15px]">
            <tbody>
              {block.tiers.map((id) => {
                const tier = getTier(id);
                const price = priceLabel(tier.fcfa, locale);
                return (
                  <tr key={id} className="border-t border-line align-top">
                    <th scope="row" className="py-3.5 pr-4 font-normal">
                      <span className="block font-semibold text-ink">{tier.name[locale]}</span>
                      <span className="mt-0.5 block text-sm text-ink-soft">{tier.description[locale]}</span>
                    </th>
                    <td className="py-3.5 text-right whitespace-nowrap">
                      <span className="block font-display font-bold text-ink">{price.fcfa}</span>
                      <span className="block font-mono text-xs text-label">{price.usd}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="border-t border-line pt-3 text-sm text-ink-soft">{block.note[locale]}</p>
        </div>
      );
  }
}

export default async function GuidePage(props: PageProps<"/[locale]/guides/[slug]">) {
  const { slug, locale } = (await props.params) as { slug: string; locale: Locale };
  setRequestLocale(locale);
  const guide = guideBySlug(slug, locale)!;
  const t = await getTranslations("guides");
  const service = services.find((s) => s.id === guide.service)!;
  const modified = updated.guides[guide.id] ?? guide.published;
  const url = `${site.url}/${locale}${pathsOf(guide)[locale]}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title[locale],
    description: guide.metaDescription[locale],
    inLanguage: locale,
    url,
    mainEntityOfPage: url,
    datePublished: schemaDate(guide.published),
    dateModified: schemaDate(modified),
    author: { "@type": "Person", name: site.fullName, url: `${site.url}/${locale}` },
    publisher: { "@id": businessId },
  };

  return (
    <article className="mx-auto max-w-2xl px-5 py-14 sm:py-20">
      <JsonLd data={articleSchema} />
      <Link href="/guides" className="font-mono text-xs text-ink-soft hover:text-accent-ink">
        ← {t("all")}
      </Link>
      <Eyebrow className="mt-6">{t("eyebrow")}</Eyebrow>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-[2.6rem] sm:leading-[1.08]">
        {guide.title[locale]}
      </h1>
      <p className="mt-4 font-mono text-xs text-ink-soft">
        {t("byline", { name: site.name, date: formatDate(modified, locale) })} · {t("readMinutes", { n: guide.readMinutes })}
      </p>

      {/* The answer first, for readers in a hurry. */}
      <div className="mt-8 border-l-2 border-accent bg-panel px-5 py-5 sm:px-6">
        <Eyebrow>{t("shortAnswer")}</Eyebrow>
        <p className="mt-2 text-[17px] leading-relaxed text-ink">{guide.answer[locale]}</p>
      </div>

      {guide.sections.map((section) => (
        <section key={section.heading.en} className="mt-12">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{section.heading[locale]}</h2>
          {section.blocks.map((block, i) => (
            <Block key={i} block={block} locale={locale} />
          ))}
        </section>
      ))}

      <div className="mt-14 border border-line bg-panel p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink">{t("ctaTitle")}</h2>
        <p className="mt-2 text-ink-soft">{t("ctaText")}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={whatsappLink(t("whatsapp", { title: guide.title[locale] }))}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass()}
          >
            {t("ctaButton")} <span aria-hidden>↗</span>
          </a>
          <Link href={`/services/${service.slug[locale]}`} className="inline-flex min-h-11 items-center font-medium text-accent-ink hover:text-ink">
            {service.title[locale]} →
          </Link>
          <Link href={{ pathname: "/", hash: "pricing" }} className="inline-flex min-h-11 items-center font-medium text-accent-ink hover:text-ink">
            {t("allPrices")} →
          </Link>
        </div>
      </div>
    </article>
  );
}
