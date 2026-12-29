/**
 * Shared clipboard/email utilities.
 * Email is stored obfuscated in the DOM as base64(reversed(email)).
 */

export function decodeEmail(encoded: string): string {
  return atob(encoded).split('').reverse().join('');
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export async function copyEncodedEmail(encoded: string): Promise<boolean> {
  return copyToClipboard(decodeEmail(encoded));
}
