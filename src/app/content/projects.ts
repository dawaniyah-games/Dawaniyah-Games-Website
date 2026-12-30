import type { ProjectCardId } from '../components/sections/cards/projectCards';
import { DREAM_HOME_WIKI } from './sitePages';

/**
 * The games and apps on the home page, in page order. This is the one place for their links; the words
 * are in the locale files under portfolio.projects.
 * The order must match PROJECT_CARDS, because the flying card visits the sections in that order.
 */

export type ProjectId = Exclude<ProjectCardId, 'ui'>;
export type StoreId = 'appStore' | 'googlePlay';

export interface Project {
  id: ProjectId;
  /** Files in public/games: <name>.mp4 with <name>.webp as its poster. */
  video: { en: string; ar: string };
  /** Folder of the game's own page on this site, with its Arabic under /ar/. It gets the big play button. */
  playPage?: string;
  website?: string;
  /** Folder of the game's wiki on this site, like playPage. */
  wiki?: string;
  /** The game's own account. The studio's accounts are in the footer. */
  tiktok?: string;
  /** A null link shows the store as "soon" and is not clickable. Fill it in once the listing is public. */
  stores?: Record<StoreId, string | null>;
}

const OWN: Project[] = [
  {
    id: 'rescudoku',
    video: { en: 'rescudoku-en', ar: 'rescudoku-ar' },
    playPage: 'rescudoku',
    // Google Play is not public yet. When it is: https://play.google.com/store/apps/details?id=com.dawaniyahgames.rescudoku
    stores: { appStore: 'https://apps.apple.com/app/id6851853723', googlePlay: null },
  },
  { id: 'dreamhome', video: { en: 'dreamhome-en', ar: 'dreamhome-ar' }, wiki: DREAM_HOME_WIKI.slug },
  {
    id: 'murelle',
    video: { en: 'murelle', ar: 'murelle' },
    website: 'https://murelle.app/',
    tiktok: 'https://www.tiktok.com/@murelle.app',
    // Google Play is not public yet. When it is: https://play.google.com/store/apps/details?id=com.dawaniyahgames.murelle
    stores: { appStore: 'https://apps.apple.com/app/id6848308315', googlePlay: null },
  },
];

const CLIENTS: Project[] = [
  { id: 'dendon', video: { en: 'dendon-en', ar: 'dendon-ar' } },
  { id: 'khuzama', video: { en: 'khuzama', ar: 'khuzama' } },
];

export const PROJECT_GROUPS: { key: 'own' | 'clients'; projects: Project[] }[] = [
  { key: 'own', projects: OWN },
  { key: 'clients', projects: CLIENTS },
];
