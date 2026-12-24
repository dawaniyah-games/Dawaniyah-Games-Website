import React from 'react';
import { useTranslation } from 'react-i18next';
import { TbBrandGithub, TbBrandLinkedin, TbBrandTiktok, TbBrandYoutube } from 'react-icons/tb';
import { PixelTwinkle } from '../brand/PixelTwinkle';
import { EmblemLockup } from '../brand/EmblemLockup';
import { sitePageLinks } from '../../content/sitePages';
import { SOCIAL_LINKS } from '../../content/socialLinks';

const SOCIAL_ICONS = {
  linkedin: TbBrandLinkedin,
  youtube: TbBrandYoutube,
  tiktok: TbBrandTiktok,
  github: TbBrandGithub,
};

const LINKS = [
  { key: 'nav.home', href: '#hero' },
  { key: 'nav.about', href: '#about' },
  { key: 'nav.services', href: '#services' },
  { key: 'nav.contact', href: '#contact' },
];

export function Footer() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith('ar');
  const base = import.meta.env.BASE_URL;
  // Real links: search engines find the other pages and the other language through them.
  const pages = [
    ...sitePageLinks(isArabic ? 'ar' : 'en', base),
    { slug: 'other-language', label: isArabic ? 'English' : 'العربية', href: isArabic ? base : `${base}ar/` },
  ];

  return (
    <footer className="relative overflow-hidden bg-night text-white">
      <PixelTwinkle cell={44} size={36} rgb="138, 92, 240" peak={0.16} density={0.09} />

      <div className="page-gutter relative pt-[72px] pb-[88px]">
        <EmblemLockup className="w-[min(100%,630px)] mx-auto" />

        <ul className="border-t border-[rgb(255_248_239_/_0.15)] mt-16 lg:mt-24 pt-7 pb-7 flex flex-wrap gap-x-7 gap-y-1">
          {pages.map(({ slug, label, href }) => (
            <li key={slug}>
              <a href={href} className="t-nav inline-block py-2 hover:text-saffron transition-colors">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="border-t border-[rgb(255_248_239_/_0.15)] pt-9 flex flex-col md:flex-row md:justify-between gap-8">
          <div>
            <p className="t-body opacity-75">{t('footer.tagline')}</p>
            <p className="t-eyebrow t-upper text-saffron mt-4">{t('map.locationsLine')}</p>
            <ul className="flex flex-wrap gap-3 mt-6">
              {SOCIAL_LINKS.map(({ id, name, url }) => {
                const Icon = SOCIAL_ICONS[id];
                return (
                  <li key={id}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      title={name}
                      className="grid place-items-center size-12 rounded-[14px] bg-white/7 hover:bg-saffron hover:text-night transition-colors"
                    >
                      <Icon size={24} aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:text-end">
            <nav className="flex flex-wrap md:justify-end gap-7">
              {LINKS.map(({ key, href }) => (
                <a key={key} href={href} className="t-nav hover:text-saffron transition-colors">
                  {t(key)}
                </a>
              ))}
            </nav>
            <p className="t-body opacity-60 mt-[22px]">{t('footer.rights')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
