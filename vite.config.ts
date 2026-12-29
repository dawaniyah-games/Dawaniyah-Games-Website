import { defineConfig, loadEnv, type Plugin, type ResolvedConfig } from 'vite'
import path from 'path'
import fs from 'node:fs'
import fsp from 'node:fs/promises'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'
import en from './src/app/i18n/locales/en'
import ar from './src/app/i18n/locales/ar'
import { buildStaticContent } from './scripts/static-seo-content'
import { BRAND_FILES, jsonLd, renderLandingPages } from './scripts/landing-pages'
import { buildRescudokuPages } from './scripts/rescudoku-page';
import { LANDING_PAGES } from './scripts/landing-content'
import { DREAM_HOME_WIKI, SITE_PAGES } from './src/app/content/sitePages'
import { SOCIAL_LINKS } from './src/app/content/socialLinks'

const AR_META = {
  title: 'شركة تطوير ألعاب تخدم السعودية والإمارات والخليج | ديوانية الألعاب',
  description:
    'استوديو ألعاب كندي في فانكوفر، ولدينا عملاء في السعودية. نطوّر ألعاب الجوال والكمبيوتر بمحركي Unity وUnreal، وننشر أدوات مفتوحة المصدر لمطوري Unity.',
};

const SAME_AS = [...SOCIAL_LINKS.filter(({ personal }) => !personal).map(({ url }) => url), 'https://github.com/dawaniyah-games/UiFramework'];

const BRAND_DIR = path.resolve(__dirname, 'src/assets/brand');

// The project pages (Dream Home wiki, Rescudoku) always open at the top. Without this the browser returns to
// where the visitor last was after a refresh or Back, which looks like the page starting at the bottom.
// The browser saves the position before the page hears about a refresh, so 'manual' has to stay on. A click on
// a link inside the page turns it off for that one step, so Back between sections still works.
const START_AT_TOP =
  `<script>(function(h){var set=function(v){h.scrollRestoration=v};set('manual');addEventListener('pageshow',function(e){if(e.persisted)scrollTo({top:0,behavior:'instant'})});addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href^="#"]'))set('auto')},true);addEventListener('hashchange',function(){set('manual')})})(history)</script>`;

function buildFaqJsonLd(locale: typeof en): string {
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: Object.values(locale.faq.items).map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  });
}

function normalizeSiteUrl(value: string | undefined): string {
  const raw = (value || '').trim();
  if (!raw) return '';
  try {
    const url = new URL(raw);
    // Ensure trailing slash for URL joining
    if (!url.pathname.endsWith('/')) url.pathname += '/';
    return url.toString();
  } catch {
    return '';
  }
}

function buildSeoFilesPlugin(env: Record<string, string>): Plugin {
  let resolved: ResolvedConfig;

  return {
    name: 'build-seo-files',
    apply: 'build',
    configResolved(config) {
      resolved = config;
    },
    transformIndexHtml(html) {
      const base = resolved.base || '/';
      return html
        .replace('<div id="root"></div>', () => `<div id="root">${buildStaticContent(en, 'en', base)}</div>`)
        .replace('"sameAs": "social-links"', () => `"sameAs": ${JSON.stringify(SAME_AS)}`)
        .replace('<!--faq-jsonld-->', () => buildFaqJsonLd(en));
    },
    async closeBundle() {
      const outDir = path.resolve(resolved.root, resolved.build.outDir);
      const base = resolved.base || '/';

      // Optional: set VITE_SITE_URL (e.g. https://dawaniyahgames.com)
      const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL);
      const siteBaseUrl = siteUrl ? new URL(base.replace(/^\//, ''), siteUrl).toString() : '';
      const sitemapUrl = siteBaseUrl ? new URL('sitemap.xml', siteBaseUrl).toString() : '';

      // robots.txt
      const robotsLines = [
        'User-agent: *',
        'Allow: /',
        // Use absolute sitemap URL if available; otherwise keep it relative (works on most crawlers)
        `Sitemap: ${sitemapUrl || new URL('sitemap.xml', 'http://localhost').pathname}`,
        '',
      ];
      await fsp.writeFile(path.join(outDir, 'robots.txt'), robotsLines.join('\n'), 'utf8');

      // sitemap.xml: the home page, the landing pages, Rescudoku and the Dream Home wiki in both languages, then the UI Framework docs.
      // lastmod is only given where the date is real; search engines ignore it once it proves wrong.
      const baseLoc = siteBaseUrl || base || '/';
      const arLoc = `${baseLoc}ar/`;
      const docsLoc = `${baseLoc}uiframework/`;

      const urlXml = (loc: string, lastmod?: string, alternates?: { en: string; ar: string }) =>
        `  <url>\n    <loc>${loc}</loc>\n` +
        (alternates
          ? `    <xhtml:link rel="alternate" hreflang="en" href="${alternates.en}" />\n` +
            `    <xhtml:link rel="alternate" hreflang="ar" href="${alternates.ar}" />\n` +
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${alternates.en}" />\n`
          : '') +
        (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : '') +
        `  </url>\n`;

      const homeAlternates = { en: baseLoc, ar: arLoc };
      const rescudokuAlternates = { en: `${baseLoc}rescudoku/`, ar: `${arLoc}rescudoku/` };
      const landingXml = SITE_PAGES.map(({ slug, ar: hasArabic }) => {
        const alternates = { en: `${baseLoc}${slug}/`, ar: `${arLoc}${slug}/` };
        const { updated } = LANDING_PAGES[slug];
        return hasArabic
          ? urlXml(alternates.en, updated, alternates) + urlXml(alternates.ar, updated, alternates)
          : urlXml(alternates.en, updated);
      }).join('');

      const wikiAlternates = { en: `${baseLoc}${DREAM_HOME_WIKI.slug}/`, ar: `${arLoc}${DREAM_HOME_WIKI.slug}/` };
      const wikiXml = urlXml(wikiAlternates.en, undefined, wikiAlternates) + urlXml(wikiAlternates.ar, undefined, wikiAlternates);

      // UI Framework docs sub-pages, one folder per tab (written by scripts/split-uiframework-docs.mjs).
      const docsDir = path.join(outDir, 'uiframework');
      // Every folder under /uiframework/ with an index.html: docs tabs and guides (e.g. guides/unity-popup-system/).
      const docsPageLocs: string[] = [];
      const walkDocs = (dir: string, rel: string) => {
        if (!fs.existsSync(dir)) return;
        for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
          if (!d.isDirectory() || d.name === 'images') continue;
          const childRel = `${rel}${d.name}/`;
          if (fs.existsSync(path.join(dir, d.name, 'index.html'))) docsPageLocs.push(docsLoc + childRel);
          walkDocs(path.join(dir, d.name), childRel);
        }
      };
      walkDocs(docsDir, '');
      docsPageLocs.sort();

      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlXml(baseLoc, undefined, homeAlternates)}${urlXml(arLoc, undefined, homeAlternates)}${landingXml}${urlXml(rescudokuAlternates.en, undefined, rescudokuAlternates)}${urlXml(rescudokuAlternates.ar, undefined, rescudokuAlternates)}${wikiXml}${urlXml(docsLoc)}${docsPageLocs.map((loc) => urlXml(loc)).join('')}</urlset>
`;
      await fsp.writeFile(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf8');

      // /ar/index.html: the Arabic home page as its own indexable URL, with Arabic meta,
      // a self-referencing canonical and Arabic crawlable content. The app reads the
      // language from the /ar/ path (see src/app/i18n).
      const indexPath = path.join(outDir, 'index.html');
      let arHtml = await fsp.readFile(indexPath, 'utf8');
      const enHtml = arHtml;
      const enTitle = arHtml.match(/<title>(.*?)<\/title>/)?.[1];
      if (!enTitle) throw new Error('index.html has no <title>');
      arHtml = arHtml
        .replace('<html lang="en">', '<html lang="ar" dir="rtl">')
        .replaceAll(enTitle, AR_META.title)
        .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${AR_META.description}$2`)
        .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${AR_META.description}$2`)
        .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${AR_META.description}$2`)
        .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${arLoc}" />`)
        .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${arLoc}$2`)
        .replace('<meta property="og:locale" content="en_US" />', '<meta property="og:locale" content="ar_SA" />')
        .replace('<meta property="og:locale:alternate" content="ar_SA" />', '<meta property="og:locale:alternate" content="en_US" />');
      const enStatic = buildStaticContent(en, 'en', base);
      arHtml = arHtml
        .replace(enStatic, () => buildStaticContent(ar, 'ar', base))
        .replace(buildFaqJsonLd(en), () => buildFaqJsonLd(ar));
      await fsp.mkdir(path.join(outDir, 'ar'), { recursive: true });
      await fsp.writeFile(path.join(outDir, 'ar', 'index.html'), arHtml, 'utf8');

      // Landing pages, with the same analytics tags as the home page.
      const gtm = enHtml.match(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->/)?.[0] ?? '';
      const ga = enHtml.match(/<!-- Google Analytics -->(?:\s*<script[\s\S]*?<\/script>){2}/)?.[0] ?? '';
      const analytics = `${gtm}\n${ga}`;
      for (const page of renderLandingPages(base, baseLoc, analytics)) {
        await fsp.mkdir(path.join(outDir, page.path), { recursive: true });
        await fsp.writeFile(path.join(outDir, page.path, 'index.html'), page.html, 'utf8');
      }

      const projectHead = `${START_AT_TOP}\n${analytics}`;

      // The Rescudoku page comes finished from the game project. Its Arabic page and tags are added here.
      const rescudokuPath = path.join(outDir, 'rescudoku', 'index.html');
      const rescudokuHtml = await fsp.readFile(rescudokuPath, 'utf8');
      const rescudoku = buildRescudokuPages(rescudokuHtml, base, siteBaseUrl || 'https://www.dawaniyahgames.com/', projectHead);
      await fsp.writeFile(rescudokuPath, rescudoku.en, 'utf8');
      await fsp.mkdir(path.join(outDir, 'ar', 'rescudoku'), { recursive: true });
      await fsp.writeFile(path.join(outDir, 'ar', 'rescudoku', 'index.html'), rescudoku.ar, 'utf8');

      // The Dream Home wiki pages come from public/ with a marker where the analytics tags go.
      for (const dir of [DREAM_HOME_WIKI.slug, `ar/${DREAM_HOME_WIKI.slug}`]) {
        const file = path.join(outDir, dir, 'index.html');
        const html = await fsp.readFile(file, 'utf8');
        if (!html.includes('<!--analytics-->')) throw new Error(`${dir}/index.html has no <!--analytics--> marker`);
        await fsp.writeFile(file, html.replace('<!--analytics-->', () => projectHead), 'utf8');
      }
      await fsp.mkdir(path.join(outDir, 'brand'), { recursive: true });
      for (const file of BRAND_FILES) await fsp.copyFile(path.join(BRAND_DIR, file), path.join(outDir, 'brand', file));

      // Copy OG/favicons into dist root so meta tags resolve at %BASE_URL%...
      const srcLogo = path.resolve(resolved.root, 'src/assets/logo-icon.png');
      const outLogo = path.resolve(outDir, 'logo-icon.png');
      const outFavicon = path.resolve(outDir, 'favicon.png');
      if (fs.existsSync(srcLogo)) {
        await fsp.copyFile(srcLogo, outLogo);
        await fsp.copyFile(srcLogo, outFavicon);
      }
    },
  };
}

// Dev only: serve every folder in public/ that has an index.html like a static host does (GitHub Pages):
// the UI Framework docs, the Dream Home wiki and its privacy pages. Without this, Vite's SPA fallback
// answers them with the main app.
function publicPagesDevPlugin(): Plugin {
  return {
    name: 'public-pages-dev',
    apply: 'serve',
    configureServer(server) {
      const { base, publicDir } = server.config;
      server.middlewares.use((req, res, next) => {
        const [pathname, query] = (req.url || '').split(/\?(.*)/s);
        const search = query ? `?${query}` : '';
        const folder = pathname.startsWith(base) ? pathname.slice(base.length) : '';
        if (!folder || !fs.existsSync(path.join(publicDir, folder, 'index.html'))) return next();
        if (!pathname.endsWith('/')) {
          res.statusCode = 301;
          res.setHeader('Location', `${pathname}/${search}`);
          res.end();
          return;
        }
        req.url = `${pathname}index.html${search}`;
        next();
      });
    },
  };
}

// Dev only: the landing pages exist only after a build, so render them on request.
function landingPagesDevPlugin(): Plugin {
  return {
    name: 'landing-pages-dev',
    apply: 'serve',
    configureServer(server) {
      const { base } = server.config;
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        const brandFile = BRAND_FILES.find((file) => pathname === `${base}brand/${file}`);
        if (brandFile) {
          res.setHeader('Content-Type', 'image/webp');
          res.end(fs.readFileSync(path.join(BRAND_DIR, brandFile)));
          return;
        }
        const page = renderLandingPages(base, base).find((p) => pathname === base + p.path);
        if (!page) return next();
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(page.html);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Load env from .env files so plugins can access VITE_SITE_URL during build.
  // Use prefix '' to load all keys (we only consume VITE_* keys).
  const fileEnv = loadEnv(mode, process.cwd(), '');
  // Important: GitHub Actions provides env vars via process.env (not via .env files).
  // Merge so VITE_SITE_URL works in CI even when no .env file exists.
  const env = { ...(process.env as Record<string, string | undefined>), ...fileEnv } as Record<string, string>;

  // Set VITE_BASE (e.g. '/') when using a custom domain.
  // If not set, auto-derive GitHub Pages project base '/<repo>/' for Actions builds.
  // GitHub Pages serves the site from '/<repo>/' (project pages).
  // In Actions, GITHUB_REPOSITORY is like 'owner/repo'. Locally it's undefined.
  const base = (() => {
    const explicitBase = env.VITE_BASE || process.env.VITE_BASE;
    if (explicitBase) return explicitBase;
    const repo = process.env.GITHUB_REPOSITORY?.split('/')?.[1];
    if (!repo) return '/';
    // For user/org pages (repo named '<user>.github.io'), the site is served from '/'.
    if (repo.endsWith('.github.io')) return '/';
    return `/${repo}/`;
  })();

  return {
    base,
    plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    imagetools(),
    react(),
    tailwindcss(),
    buildSeoFilesPlugin(env),
    publicPagesDevPlugin(),
    landingPagesDevPlugin(),
    ],
    resolve: {
      alias: {
        // Alias @ to the src directory
        '@': path.resolve(__dirname, './src'),
      },
    },
  };
})
