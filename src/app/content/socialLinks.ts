/**
 * The studio's public accounts. Used by the footer, the contact card, the plain HTML pages and the
 * `sameAs` list in index.html, which tells search engines the accounts belong to the studio.
 * An account with an empty `url` is not shown anywhere. Also list new accounts in public/llms.txt.
 */
export type SocialId = 'linkedin' | 'youtube' | 'tiktok' | 'github';
/** `personal` marks the founder's own account: it is linked, but left out of `sameAs`. */
export type SocialAccount = { id: SocialId; name: string; url: string; personal?: boolean };

const ACCOUNTS: SocialAccount[] = [
  { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/company/110097301/' },
  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@m.moghazi', personal: true },
  { id: 'tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@dawaniyahgames' },
  { id: 'github', name: 'GitHub', url: 'https://github.com/dawaniyah-games/' },
];

export const SOCIAL_LINKS = ACCOUNTS.filter((account) => account.url);

export function socialUrl(id: SocialId): string {
  return ACCOUNTS.find((account) => account.id === id)?.url ?? '';
}
