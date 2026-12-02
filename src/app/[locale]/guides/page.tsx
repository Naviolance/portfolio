import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { guides } from "@/data/guides";
import { updated } from "@/data/dates";
import { formatDate } from "@/lib/format";
import { languageAlternates, shareMetadata } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/Eyebrow";

// The list of guides: articles answering the questions clients type into
// Google, newest first. Content in data/guides.ts.
export async function generateMetadata(props: PageProps<"/[locale]/guides">): Promise<Metadata> {
  const { locale } = (await props.params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "guides" });
  return {
    title: t("title"),
    description: t("metaDescription"),
    alternates: languageAlternates(locale, "/guides"),
    ...shareMetadata(locale, { title: t("title"), description: t("metaDescription"), path: `/${locale}/guides` }),
  };
}

export default async function GuidesPage(props: PageProps<"/[locale]/guides">) {
  const { locale } = (await props.params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("guides");
  const list = [...guides].sort((a, b) => (updated.guides[b.id] ?? b.published).localeCompare(updated.guides[a.id] ?? a.published));

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
      <Eyebrow>{t("eyebrow")}</Eyebrow>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">{t("heading")}</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{t("intro")}</p>

      <ul className="mt-10 border-b border-line">
        {list.map((guide) => (
          <li key={guide.id} className="border-t border-line">
            <Link href={`/guides/${guide.slug[locale]}`} className="group block py-6">
              <p className="font-mono text-xs text-label">
                {formatDate(updated.guides[guide.id] ?? guide.published, locale)} · {t("readMinutes", { n: guide.readMinutes })}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink group-hover:text-accent-ink">
                {guide.title[locale]}
              </h2>
              <p className="mt-2 text-[15px] text-ink-soft">{guide.metaDescription[locale]}</p>
              <p className="mt-3 font-medium text-accent-ink">{t("read")} →</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
