// The Rescudoku page comes finished from the game project (public/rescudoku/index.html) and may be replaced
// as it is, so everything search engines need is added here, at build time:
//   /rescudoku/      the page as delivered. #ar still opens Arabic there, because the game links to it.
//   /ar/rescudoku/   the same page with only its Arabic, so Arabic searches have an address of their own.
// Each edit must find its text. If a newer page has changed, the build stops instead of publishing half a page.

const AR = {
  title: 'سودوكو الغابة: لعبة ذكاء وألغاز حيوانات',
  description: 'سودوكو حيوانات بلا أرقام. اعثر على مكان كل صغير: واحد في كل صف وعمود ولون. مجانًا على iPhone وiPad، أو جرّبها في متصفحك.',
  ogTitle: 'سودوكو الغابة',
  ogDescription: 'سودوكو حيوانات في الغابة. مجانًا على iPhone وiPad.',
};

// The Google Play version is not public yet.
const APP_STORE = 'https://apps.apple.com/app/id6851853723';

function swap(html: string, from: string | RegExp, to: string): string {
  const found = typeof from === 'string' ? html.split(from).length - 1 : (html.match(new RegExp(from.source, 'g')) ?? []).length;
  if (found !== 1) throw new Error(`Rescudoku page: expected one match, found ${found}: ${from}`);
  return html.replace(from, () => to);
}

const meta = (html: string, attr: string, content: string) =>
  swap(html, new RegExp(`<meta ${attr} content="[^"]*">`), `<meta ${attr} content="${content}">`);

function jsonLd(lang: 'en' | 'ar', url: string, description: string, site: string) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    '@id': `${site}rescudoku/#game`,
    name: lang === 'ar' ? 'سودوكو الغابة' : 'Rescudoku',
    alternateName: lang === 'ar' ? 'Rescudoku' : 'سودوكو الغابة',
    url,
    description,
    image: `${site}rescudoku/img/share.jpg`,
    genre: lang === 'ar' ? 'ألغاز منطقية' : 'Logic puzzle',
    playMode: 'https://schema.org/SinglePlayer',
    gamePlatform: ['iOS', 'Web browser'],
    sameAs: APP_STORE,
    inLanguage: ['en', 'ar'],
    isAccessibleForFree: true,
    publisher: { '@type': 'Organization', '@id': `${site}#organization`, name: 'Dawaniyah Games', url: site },
  };
  return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
}

/** `base` is the site's path (/), `site` its full address with a final slash. */
export function buildRescudokuPages(source: string, base: string, site: string, analytics: string) {
  const enUrl = `${site}rescudoku/`;
  const arUrl = `${site}ar/rescudoku/`;
  const alternates = [['en', enUrl], ['ar', arUrl], ['x-default', enUrl]]
    .map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${href}">`)
    .join('\n');
  const head = (lang: 'en' | 'ar', url: string, description: string) =>
    `${alternates}\n<meta property="og:url" content="${url}">\n${jsonLd(lang, url, description, site)}\n${analytics}\n</head>`;

  const enDescription = source.match(/<meta name="description" content="([^"]*)">/)?.[1] ?? '';
  // The language button goes to the other language's own address.
  const shared = swap(
    source,
    "history.replaceState(null,'',l==='ar'?'#ar':'#en'); setLang(l);",
    `location.href=l==='ar'?'${base}ar/rescudoku/':'${base}rescudoku/';`,
  );
  const en = swap(shared, '</head>', head('en', enUrl, enDescription));

  let ar = swap(shared, '<html lang="en" dir="ltr">', '<html lang="ar" dir="rtl">');
  ar = swap(ar, /<title>[^<]*<\/title>/, `<title>${AR.title}</title>`);
  ar = meta(ar, 'name="description"', AR.description);
  ar = meta(ar, 'property="og:title"', AR.ogTitle);
  ar = meta(ar, 'property="og:description"', AR.ogDescription);
  ar = swap(ar, `<link rel="canonical" href="${enUrl}">`, `<link rel="canonical" href="${arUrl}">`);
  // setLang also draws the board and points the legal links at their Arabic.
  ar = swap(ar, 'buildBoard(); fromHash();', "setLang('ar');");
  ar = swap(ar, "addEventListener('hashchange',fromHash);", '');
  // Leave out the English copy, so this is an Arabic page and not a duplicate of the other one.
  ar = ar.replace(/<img\b[^>]*\blang="en"[^>]*>/g, '').replace(/<span lang="en">(?:(?!<\/?span\b)[\s\S])*<\/span>/g, '');
  const body = ar.slice(ar.indexOf('<body'), ar.indexOf('<script>'));
  if (/\slang="en"/.test(body)) throw new Error('Rescudoku page: some English was left in the Arabic page');
  // The page's files stay in /rescudoku/.
  ar = ar.replace(/(["'`(])((?:img|play)\/|promo-)/g, `$1${base}rescudoku/$2`);
  ar = swap(ar, '</head>', head('ar', arUrl, AR.description));
  return { en, ar };
}
