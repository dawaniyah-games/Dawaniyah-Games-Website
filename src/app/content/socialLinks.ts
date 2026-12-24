/**
 * The studio's public accounts. Used by the footer, the contact card, the plain HTML pages and the
 * `sameAs` list in index.html, which tells search engines the accounts belong to the studio.
 * An account with an empty `url` is not shown anywhere. Also list new accounts in public/llms.txt.
 */
export type SocialId = 'linkedin' | 'youtube' | 'tiktok' | 'github';
export type SocialAccount = { id: SocialId; name: string; url: string };

const ACCOUNTS: SocialAccount[] = [
  { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/company/110097301/' },
  { id: 'youtube', name: 'YouTube', url: '' },
  { id: 'tiktok', name: 'TikTok', url: '' },
  { id: 'github', name: 'GitHub', url: 'https://github.com/dawaniyah-games/' },
];

export const SOCIAL_LINKS = ACCOUNTS.filter((account) => account.url);

export function socialUrl(id: SocialId): string {
  return ACCOUNTS.find((account) => account.id === id)?.url ?? '';
}
