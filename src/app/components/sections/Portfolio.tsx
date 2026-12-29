import React from 'react';
import { Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { playPageHref, PROJECT_GROUPS, type Project, type StoreId } from '../../content/projects';
import { PixelDissolve } from '../brand/PixelDissolve';
import { CardSlot, type ProjectLink } from './cards/CardSlot';
import { GameVideo } from './cards/GameVideo';

const STORE_NAMES: Record<StoreId, string> = { appStore: 'App Store', googlePlay: 'Google Play' };

const SECTIONS = PROJECT_GROUPS.flatMap(({ key, projects }) =>
  projects.map((project, i) => ({ project, heading: i === 0 ? key : null })),
);

type Lang = 'en' | 'ar';

/** The wiki's address, or nothing while its pages are not part of this build. */
const wikiHref = ({ wiki }: Project, lang: Lang) =>
  wiki && __WIKI_PAGES__.includes(wiki) ? playPageHref(wiki, lang, import.meta.env.BASE_URL) : undefined;

function ProjectLinks({ project, lang }: { project: Project; lang: Lang }) {
  const { t } = useTranslation();
  const stores = Object.entries(project.stores ?? {}) as [StoreId, string | null][];
  const wiki = wikiHref(project, lang);
  if (!project.website && !wiki && !project.tiktok && !stores.length) return null;

  // A store that is open is the main button, so it comes first and the website steps back.
  const open = stores.filter(([, url]) => url);
  const soon = stores.filter(([, url]) => !url);

  return (
    <div className="flex flex-wrap items-center gap-3 mt-7">
      {open.map(([store, url]) => (
        <a key={store} href={url!} target="_blank" rel="noopener" className="btn btn-night t-button">
          <span>{t('portfolio.actions.getOn')} <bdi>{STORE_NAMES[store]}</bdi></span>
        </a>
      ))}
      {project.website && (
        <a href={project.website} target="_blank" rel="noopener" className={`btn t-button ${open.length ? 'btn-outline' : 'btn-night'}`}>
          {t('portfolio.actions.visitWebsite')}
        </a>
      )}
      {wiki && (
        <a href={wiki} className="btn btn-night t-button">
          {t('portfolio.actions.openWiki')}
        </a>
      )}
      {project.tiktok && (
        <a href={project.tiktok} target="_blank" rel="noopener" className="btn btn-outline t-button">
          <bdi>TikTok</bdi>
        </a>
      )}
      {soon.map(([store]) => (
        <span key={store} className="store-soon t-body">
          <bdi>{STORE_NAMES[store]}</bdi> · {t('portfolio.soon')}
        </span>
      ))}
    </div>
  );
}

/** One section per project, our own first and then client work. The sky runs on from each to the next. */
export function Portfolio() {
  const { t, i18n } = useTranslation();
  const lang = i18n.dir() === 'rtl' ? 'ar' : 'en';

  return (
    <>
      {SECTIONS.map(({ project, heading }, index) => {
        const text = `portfolio.projects.${project.id}`;
        const title = t(`${text}.title`);
        const tags = t(`${text}.tags`, { returnObjects: true }) as string[];
        const playHref = project.playPage && playPageHref(project.playPage, lang, import.meta.env.BASE_URL);
        const wiki = wikiHref(project, lang);
        // Where the card and the clip go.
        const link: ProjectLink | undefined = playHref
          ? { href: playHref, label: t('portfolio.actions.tapToPlay') }
          : wiki
            ? { href: wiki, label: t('portfolio.actions.openWiki') }
            : project.website
              ? { href: project.website, label: t('portfolio.actions.openProject', { title }), external: true }
              : undefined;
        const flipped = index % 2 === 0;
        return (
          <section key={project.id} className={`project-section text-night ${flipped ? 'bg-dusk-sky' : 'bg-dusk-sky-reverse'}`}>
            {index === 0 && <PixelDissolve color="#2B1B4D" />}
            <div className="page-gutter project-pad">
              {heading && (
                <div className="mb-11">
                  <h2 className="t-h2 t-upper">{t(`portfolio.${heading}.heading`)}</h2>
                  <p className="t-body-l opacity-75 mt-3.5 max-w-[900px]">{t(`portfolio.${heading}.subheading`)}</p>
                </div>
              )}
              <article className={`game-panel ${flipped ? 'is-flipped' : ''}`}>
                <div className="project-spot">
                  <CardSlot
                    id={project.id}
                    alt={title}
                    sizes="(max-width: 420px) 90vw, 375px"
                    radius={27}
                    className="size-full"
                    link={link}
                  />
                </div>
                <div className="game-panel-text">
                  <span className="t-eyebrow t-upper inline-block rounded-full bg-saffron px-3.5 py-1.5">{t(`${text}.status`)}</span>
                  <h3 className="t-h2 mt-5">{title}</h3>
                  <p className="t-h3 text-majlis mt-2">{t(`${text}.category`)}</p>
                  <p className="t-body opacity-80 mt-4">{t(`${text}.description`)}</p>
                  {playHref && (
                    <div className="mt-6">
                      <a href={playHref} className="btn btn-play">
                        <Play size={22} fill="currentColor" aria-hidden="true" className="rtl:-scale-x-100" />
                        {t('portfolio.actions.playNow')}
                      </a>
                      <p className="t-body mt-4">{t('portfolio.playNote')}</p>
                    </div>
                  )}
                  <ul className="flex flex-wrap gap-2 mt-5">
                    {tags.map((tag) => (
                      <li key={tag} className="game-tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <ProjectLinks project={project} lang={lang} />
                </div>
                <GameVideo name={project.video[lang]} label={t('portfolio.videoLabel', { title })} link={link} />
              </article>
            </div>
          </section>
        );
      })}
    </>
  );
}
