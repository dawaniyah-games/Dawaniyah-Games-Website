// Renders the pages of scripts/landing-content.ts to plain HTML at build time (and in dev, see vite.config.ts).
// They need no JavaScript, so a search engine always gets the full text.
import { SITE_PAGES, sitePageLinks, type PageLang } from '../src/app/content/sitePages';
import { SOCIAL_LINKS } from '../src/app/content/socialLinks';
import { LANDING_PAGES, type Section } from './landing-content';

export const BRAND_FILES = ['logo-mark.webp', 'logo-word-en.webp', 'logo-word-ar.webp'];

const UI = {
  en: {
    dir: 'ltr', locale: 'en_US', home: 'Home', other: 'العربية', studio: 'Dawaniyah Games', word: 'logo-word-en.webp',
    faq: 'Questions', ctaTitle: 'Tell us about your game',
    ctaText: 'Write in Arabic or English. We reply with questions and next steps, then agree scope, timeline and cost before work starts.',
    email: 'Email us', whatsapp: 'WhatsApp', more: 'More from the studio', place: 'Vancouver, British Columbia, Canada',
  },
  ar: {
    dir: 'rtl', locale: 'ar_SA', home: 'الرئيسية', other: 'English', studio: 'ديوانية الألعاب', word: 'logo-word-ar.webp',
    faq: 'أسئلة شائعة', ctaTitle: 'حدّثنا عن لعبتك',
    ctaText: 'اكتب لنا بالعربية أو الإنجليزية. نرد بالأسئلة والخطوات التالية، ثم نتفق على النطاق والمدة والتكلفة قبل بدء العمل.',
    email: 'راسلنا', whatsapp: 'واتساب', more: 'المزيد من الاستوديو', place: 'فانكوفر، بريتيش كولومبيا، كندا',
  },
} as const;

const CSS = `
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:#fbf3e6;color:#2b1b4d;font:400 18px/1.6 Fredoka,'Baloo Bhaijaan 2',system-ui,sans-serif}
[dir=rtl] body{font-family:'Baloo Bhaijaan 2',Fredoka,system-ui,sans-serif;line-height:1.75}
a{color:#b8322a}
a:focus-visible{outline:3px solid #8a5cf0;outline-offset:3px;border-radius:4px}
.wrap{max-width:1040px;margin:0 auto;padding:0 clamp(20px,5vw,48px)}
.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:88px}
.logo{display:flex;align-items:center;gap:10px}
.logo img{width:auto;height:56px}.logo .word{height:36px}[dir=rtl] .logo .word{height:52px}
.top nav{display:flex;gap:22px}.top nav a{color:inherit;font-weight:500;text-decoration:none;padding:10px 0}
.top nav a:hover{color:#b8322a}
.hero{background:linear-gradient(146.6deg,#fde7c8 7.4%,#d9c8f5 81.5%)}
.hero .wrap{padding-block:clamp(48px,8vw,96px)}
h1,h2{text-wrap:balance}
h1{font:600 clamp(34px,5vw,56px)/1.14 Fredoka,'Baloo Bhaijaan 2',sans-serif;margin:0;max-width:18em}
h2{font:600 clamp(26px,3vw,34px)/1.2 Fredoka,'Baloo Bhaijaan 2',sans-serif;margin:0 0 14px}
[dir=rtl] h1{font:400 clamp(36px,5.4vw,60px)/1.35 Lalezar,'Baloo Bhaijaan 2',sans-serif}
[dir=rtl] h2{font:400 clamp(28px,3.2vw,38px)/1.4 Lalezar,'Baloo Bhaijaan 2',sans-serif}
h3{font-size:20px;font-weight:600;line-height:1.35;margin:0 0 4px}
p{margin:0 0 14px;max-width:44em}
.lead{font-size:clamp(19px,2vw,22px);margin:22px 0 0;max-width:36em}
main section{padding-block:clamp(36px,5vw,56px) 0}
dl{margin:0;border-top:1px solid #2b1b4d2e}
dl div{display:grid;grid-template-columns:minmax(0,16em) minmax(0,1fr);gap:4px 32px;padding:16px 0;border-bottom:1px solid #2b1b4d2e}
dt{font-weight:600}dd{margin:0}
.faq h3{margin-top:22px}
.cta{background:#2b1b4d;color:#fff;margin-top:clamp(48px,7vw,88px)}
.cta .wrap{padding-block:clamp(44px,6vw,72px)}
.buttons{display:flex;flex-wrap:wrap;gap:14px;margin-top:24px}
.btn{display:inline-block;padding:13px 28px;border-radius:999px;font-weight:600;text-decoration:none;background:#f4b740;color:#2b1b4d}
.btn.line{background:none;color:#fff;box-shadow:inset 0 0 0 2px #ffffffb3}
footer{background:#0f081f;color:#ffffffd9}
footer .wrap{padding-block:36px 48px}
footer ul{list-style:none;display:flex;flex-wrap:wrap;gap:6px 26px;margin:14px 0 26px;padding:0}
footer a{color:#fff;display:inline-block;padding:6px 0}
footer p{margin:0;font-size:16px}
@media(max-width:640px){dl div{grid-template-columns:1fr}.logo img{height:44px}.logo .word{height:28px}[dir=rtl] .logo .word{height:42px}.top nav{gap:16px}}
`;

const FONTS =
  'https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@400;500;600;700&family=Fredoka:wght@400;500;600&family=Lalezar&display=swap';

export function esc(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

/** For a <script type="application/ld+json"> block. */
export function jsonLd(data: unknown): string {
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;
}

function renderSection({ heading, paragraphs = [], list = [] }: Section): string {
  const rows = list.map(([title, text]) => `<div><dt>${title}</dt><dd>${text}</dd></div>`).join('');
  return `<section><h2>${esc(heading)}</h2>${paragraphs.map((p) => `<p>${p}</p>`).join('')}${rows ? `<dl>${rows}</dl>` : ''}</section>`;
}

export type RenderedPage = { path: string; html: string };

/** `base` is the site path ("/"), `siteUrl` the absolute address of the same place, analytics the tags from index.html. */
export function renderLandingPages(base: string, siteUrl: string, analytics = ''): RenderedPage[] {
  return SITE_PAGES.flatMap((page) =>
    (['en', 'ar'] as const).filter((lang) => page[lang]).map((lang) => renderPage(page.slug, lang, base, siteUrl, analytics)),
  );
}

function renderPage(slug: string, lang: PageLang, base: string, siteUrl: string, analytics: string): RenderedPage {
  const page = LANDING_PAGES[slug];
  const copy = page?.[lang];
  if (!copy) throw new Error(`landing-content.ts has no ${lang} text for "${slug}"`);

  const ui = UI[lang];
  const prefix = (l: PageLang) => (l === 'ar' ? 'ar/' : '');
  const home = `${base}${prefix(lang)}`;
  const path = `${prefix(lang)}${slug}/`;
  const url = siteUrl + path;
  const otherLang: PageLang = lang === 'en' ? 'ar' : 'en';
  const hasOther = Boolean(page[otherLang]);
  const otherHref = `${base}${prefix(otherLang)}${hasOther ? `${slug}/` : ''}`;

  const alternates = hasOther
    ? `<link rel="alternate" hreflang="en" href="${siteUrl}${slug}/">
<link rel="alternate" hreflang="ar" href="${siteUrl}ar/${slug}/">
<link rel="alternate" hreflang="x-default" href="${siteUrl}${slug}/">`
    : '';

  const graph: object[] = [
    {
      '@type': slug === 'about' ? 'AboutPage' : 'WebPage',
      '@id': url,
      url,
      name: copy.title,
      description: copy.description,
      inLanguage: lang,
      dateModified: page.updated,
      about: { '@id': `${siteUrl}#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: ui.studio, item: siteUrl + prefix(lang) },
        { '@type': 'ListItem', position: 2, name: SITE_PAGES.find((p) => p.slug === slug)?.[lang], item: url },
      ],
    },
  ];
  if (page.service) {
    graph.push({
      '@type': 'Service',
      name: copy.heading,
      description: copy.description,
      serviceType: 'Game development',
      provider: { '@type': 'Organization', '@id': `${siteUrl}#organization`, name: 'Dawaniyah Games', url: siteUrl },
      ...(page.areaServed ? { areaServed: page.areaServed.map((name) => ({ '@type': 'Country', name })) } : {}),
    });
  }

  const body = [
    ...copy.sections.map(renderSection),
    `<section class="faq"><h2>${ui.faq}</h2>${copy.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>`,
  ]
    .join('\n')
    .replaceAll('{home}', home)
    .replaceAll('{base}', base);

  const links = sitePageLinks(lang, base)
    .filter((link) => link.slug !== slug)
    .map((link) => `<li><a href="${link.href}">${link.label}</a></li>`)
    .join('');

  const social = SOCIAL_LINKS.map(({ name, url: href }) => `<a href="${href}" rel="noopener" dir="ltr">${name}</a>`).join(' · ');

  const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${ui.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(copy.title)}</title>
<meta name="description" content="${esc(copy.description)}">
<link rel="canonical" href="${url}">
${alternates}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Dawaniyah Games">
<meta property="og:title" content="${esc(copy.title)}">
<meta property="og:description" content="${esc(copy.description)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${ui.locale}">
<meta property="og:image" content="${siteUrl}og-image.png?v=3">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2B1B4D">
<link rel="icon" href="${base}favicon.ico?v=2" sizes="48x48">
<link rel="icon" type="image/png" sizes="96x96" href="${base}favicon-96.png?v=2">
<link rel="apple-touch-icon" href="${base}apple-touch-icon.png?v=2">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<style>${CSS}</style>
${jsonLd({ '@context': 'https://schema.org', '@graph': graph })}
${analytics}
</head>
<body>
<header class="top"><div class="wrap">
<a class="logo" href="${home}" aria-label="${ui.studio}"><img src="${base}brand/logo-mark.webp" width="250" height="210" alt=""><img class="word" src="${base}brand/${ui.word}" width="${lang === 'ar' ? 261 : 383}" height="${lang === 'ar' ? 154 : 95}" alt=""></a>
<nav><a href="${home}">${ui.home}</a><a href="${otherHref}" hreflang="${otherLang}" lang="${otherLang}">${ui.other}</a></nav>
</div></header>
<main>
<div class="hero"><div class="wrap"><h1>${esc(copy.heading)}</h1><p class="lead">${copy.intro}</p></div></div>
<div class="wrap">
${body}
</div>
<div class="cta"><div class="wrap"><h2>${ui.ctaTitle}</h2><p>${ui.ctaText}</p>
<div class="buttons"><a class="btn" href="mailto:info@dawaniyahgames.com">${ui.email}</a><a class="btn line" href="https://wa.me/16048036135" rel="noopener">${ui.whatsapp}</a></div></div></div>
</main>
<footer><div class="wrap"><h3>${ui.more}</h3>
<ul>${links}<li><a href="${base}uiframework/">UI Framework</a></li></ul>
<p>${ui.studio} · ${ui.place} · <a href="mailto:info@dawaniyahgames.com">info@dawaniyahgames.com</a> · <a href="tel:+16048036135" dir="ltr">+1 604 803 6135</a></p>
<p>${social}</p>
</div></footer>
</body>
</html>
`;
  return { path, html };
}
