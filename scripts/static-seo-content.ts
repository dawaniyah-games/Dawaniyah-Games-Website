// Builds the crawlable HTML that ships inside <div id="root"> for / and /ar/.
//
// The site is a client-rendered React app, so without this the HTML that search engines and
// AI crawlers (GPTBot, ClaudeBot, PerplexityBot, which do not run JavaScript) receive is empty.
// The copy comes from the same locale files the app renders, so it always matches the page.
// React's createRoot().render() replaces this markup as soon as the app starts.

import { sitePageHref, sitePageLinks } from '../src/app/content/sitePages';
import { PROJECT_GROUPS } from '../src/app/content/projects';
import { SOCIAL_LINKS } from '../src/app/content/socialLinks';

type Locale = Record<string, any>;

function esc(value: unknown): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const UI_FRAMEWORK_COPY = {
  en: {
    heading: 'UI Framework for Unity (free and open source)',
    text:
      'Our free, open-source UI framework for Unity: smooth, organized game UI, AI-ready. Build Unity game UI from Addressable scenes on a state stack, with shared elements, built-in animations and an editor that generates the scripts, scenes and config for you. Unity 2022.3 to Unity 6, MIT license.',
    docs: 'Read the UI Framework docs',
    github: 'UI Framework on GitHub',
    langLink: 'العربية',
  },
  ar: {
    heading: 'UI Framework لمحرك Unity (مجاني ومفتوح المصدر)',
    text:
      'إطار عمل واجهات مجاني ومفتوح المصدر لمحرك Unity: واجهات ألعاب سلسة ومنظمة، وجاهزة للعمل مع الذكاء الاصطناعي. ابنِ واجهات لعبتك من مشاهد Addressables على كومة حالات، مع عناصر مشتركة وحركات جاهزة ومحرر يولّد السكربتات والمشاهد والإعدادات. يدعم Unity 2022.3 حتى Unity 6 برخصة MIT.',
    docs: 'توثيق UI Framework',
    github: 'UI Framework على GitHub',
    langLink: 'English',
  },
} as const;

export function buildStaticContent(t: Locale, lang: 'en' | 'ar', base: string): string {
  const ui = UI_FRAMEWORK_COPY[lang];
  const services = Object.values<any>(t.services?.items ?? {});
  const faqs = Object.values<any>(t.faq?.items ?? {});
  const reasons = Object.values<any>(t.why?.reasons ?? {});
  const home = lang === 'en' ? base : `${base}ar/`;
  const otherLangHref = lang === 'en' ? `${base}ar/` : base;

  return `
<div id="seo-static" style="max-width:960px;margin:0 auto;padding:32px 20px;color:#fff;background:#100425;font-family:Inter,system-ui,sans-serif;line-height:1.6">
  <header>
    <nav aria-label="Main">
      <a href="${home}#services" style="color:#fff">${esc(t.nav?.services)}</a> ·
      <a href="${home}#portfolio" style="color:#fff">${esc(t.nav?.portfolio)}</a> ·
      <a href="${base}uiframework/" style="color:#fff">UI Framework</a> ·
      <a href="${home}#about" style="color:#fff">${esc(t.nav?.about)}</a> ·
      <a href="${home}#contact" style="color:#fff">${esc(t.nav?.contact)}</a> ·
      <a href="${otherLangHref}" hreflang="${lang === 'en' ? 'ar' : 'en'}" style="color:#fff">${ui.langLink}</a>
    </nav>
    <h1>${esc(t.hero?.descriptionLine1)}</h1>
    <p>${esc(t.hero?.descriptionLine2)}</p>
  </header>
  <section id="services-static">
    <h2>${esc(t.services?.heading)}</h2>
    <p>${esc(t.services?.subheading)}</p>
    <ul>${services.map((s) => `<li><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></li>`).join('')}</ul>
  </section>
  <section id="uiframework-static">
    <h2>${ui.heading}</h2>
    <p>${ui.text}</p>
    <p><a href="${base}uiframework/" style="color:#fff">${ui.docs}</a> · <a href="https://github.com/dawaniyah-games/UiFramework" style="color:#fff">${ui.github}</a></p>
  </section>
  <section id="portfolio-static">
    ${PROJECT_GROUPS.map(({ key, projects }) => `<h2>${esc(t.portfolio?.[key]?.heading)}</h2>
    <p>${esc(t.portfolio?.[key]?.subheading)}</p>
    <ul>${projects.map(({ id, website, playPage, wiki, stores }) => {
      const p = t.portfolio?.projects?.[id];
      return `<li><h3>${esc(p?.title)}</h3><p>${esc(p?.category)} · ${esc(p?.status)}</p><p>${esc(p?.description)}</p>${playPage ? `<p><a href="${sitePageHref(playPage, lang, base)}" style="color:#fff">${esc(p?.title)}: ${esc(t.portfolio?.actions?.playNow)}</a></p>` : ''}${wiki ? `<p><a href="${sitePageHref(wiki, lang, base)}" style="color:#fff">${esc(p?.title)}: ${esc(t.portfolio?.actions?.openWiki)}</a></p>` : ''}${website ? `<p><a href="${website}" style="color:#fff">${new URL(website).host}</a></p>` : ''}${stores?.appStore ? `<p><a href="${stores.appStore}" style="color:#fff">${esc(p?.title)}: App Store</a></p>` : ''}</li>`;
    }).join('')}</ul>`).join('\n    ')}
  </section>
  <section id="about-static">
    <h2>${esc(t.why?.heading)}</h2>
    <ul>${reasons.map((r) => `<li><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></li>`).join('')}</ul>
  </section>
  <section id="faq-static">
    <h2>${esc(t.faq?.heading)}</h2>
    <p>${esc(t.faq?.subheading)}</p>
    ${faqs.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('\n    ')}
  </section>
  <footer>
    <ul>${sitePageLinks(lang, base).map((p) => `<li><a href="${p.href}" style="color:#fff">${esc(p.label)}</a></li>`).join('')}</ul>
    <p>${esc(t.map?.locationsLine)} · <a href="mailto:info@dawaniyahgames.com" style="color:#fff">info@dawaniyahgames.com</a> · ${esc(t.contact?.phone)}</p>
    <p>${SOCIAL_LINKS.map(({ name, url }) => `<a href="${url}" style="color:#fff">${name}</a>`).join(' · ')}</p>
  </footer>
</div>`;
}
