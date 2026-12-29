/**
 * Site-owner data that must stay language-invariant.
 * Email and profile URLs are contact data, not copy — they live outside the
 * i18n dictionaries so they can never drift between locales.
 */
export const site = {
  name: 'Miqueas Moreno',
  // Read at build time only — never ships as plaintext. Set SITE_EMAIL in
  // .env locally and as a GitHub secret for CI. Falls back to placeholder.
  email: import.meta.env.SITE_EMAIL || 'testing@example.com',
  githubUrl: 'https://github.com/mike-eki',
  linkedinUrl: 'https://www.linkedin.com/in/miqueas-moreno/',
} as const;

const PLACEHOLDER_TOKENS = [
  'your-username',
  'your-profile',
  'tu-usuario',
  'tu-perfil',
  'example.com',
  'ejemplo.com',
];

/** True when a URL is empty or still holds a template placeholder. */
export function isPlaceholderUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  return PLACEHOLDER_TOKENS.some((token) => url.includes(token));
}

/** base64(reversed(email)) — the obfuscated wire form embedded in data attributes. */
export function encodeEmail(email: string): string {
  return btoa(email.split('').reverse().join(''));
}

/** The site email, encoded once and shared by every component that needs it. */
export const encodedEmail = encodeEmail(site.email);
