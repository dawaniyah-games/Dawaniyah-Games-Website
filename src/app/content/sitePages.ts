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

export type PageLang = 'en' | 'ar';

/** Links for one language, with paths under `base` (which ends in a slash). */
export function sitePageLinks(lang: PageLang, base: string) {
  return SITE_PAGES.filter((page) => page[lang]).map((page) => ({
    slug: page.slug,
    label: page[lang] as string,
    href: `${base}${lang === 'ar' ? 'ar/' : ''}${page.slug}/`,
  }));
}
