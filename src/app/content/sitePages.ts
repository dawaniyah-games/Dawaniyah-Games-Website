/**
 * The plain HTML pages beside the home page. Used by the footer, the crawlable home copy, the page
 * generator (scripts/landing-pages.ts) and the sitemap. The text of each page is in scripts/landing-content.ts.
 * A page without `ar` exists in English only.
 */
export type SitePage = { slug: string; en: string; ar?: string };

export const SITE_PAGES: SitePage[] = [
  { slug: 'mobile-game-development', en: 'Mobile game development', ar: 'تطوير ألعاب الجوال' },
  { slug: 'unity-game-development', en: 'Unity game development', ar: 'تطوير ألعاب Unity' },
  { slug: 'game-design', en: 'Game design', ar: 'تصميم الألعاب' },
  { slug: 'saudi-arabia', en: 'Saudi Arabia', ar: 'السعودية' },
  { slug: 'gulf', en: 'UAE and the Gulf', ar: 'الإمارات والخليج' },
  { slug: 'usa', en: 'United States' },
  { slug: 'about', en: 'About us', ar: 'من نحن' },
];

/** The Dream Home wiki. Its two pages are finished files in public/, so it is not in SITE_PAGES, which are generated. */
export const DREAM_HOME_WIKI = { slug: 'dreamhome', en: 'Dream Home', ar: 'بيتي' } satisfies SitePage;

export type PageLang = 'en' | 'ar';

/** `base` ends in a slash. */
export function sitePageHref(slug: string, lang: PageLang, base: string): string {
  return `${base}${lang === 'ar' ? 'ar/' : ''}${slug}/`;
}

/** The footer links for one language. */
export function sitePageLinks(lang: PageLang, base: string) {
  const pages: SitePage[] = [...SITE_PAGES, DREAM_HOME_WIKI];
  return pages.filter((page) => page[lang]).map((page) => ({
    slug: page.slug,
    label: page[lang] as string,
    href: sitePageHref(page.slug, lang, base),
  }));
}
