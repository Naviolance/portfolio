import type { Locale } from "@/i18n/routing";
import type { Localized } from "@/lib/localized";

// Each guide's address in each language: /en/guides/<en>, /fr/guides/<fr>.
// French words in French addresses, because the guides exist to answer
// French searches. Changing one breaks links already shared. Kept apart
// from guides.ts so the language switch (a client component) can use it.
export const GUIDE_SLUGS = {
  "website-cost": { en: "website-cost-cameroon", fr: "prix-site-web-cameroun" },
} satisfies Record<string, Localized>;

export type GuideId = keyof typeof GUIDE_SLUGS;

// The same guide's path in another language, or null if `path` isn't a guide.
export function guidePathIn(path: string, from: Locale, to: Locale) {
  const slug = path.match(/^\/guides\/([^/]+)$/)?.[1];
  const entry = Object.values(GUIDE_SLUGS).find((slugs) => slugs[from] === slug);
  return entry ? `/guides/${entry[to]}` : null;
}
