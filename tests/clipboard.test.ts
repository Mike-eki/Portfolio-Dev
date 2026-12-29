import { describe, expect, it } from 'vitest';
import { encodeEmail } from '../src/config/site';
import { decodeEmail } from '../src/utils/clipboard';

// Wire format: base64(reversed(email)) — the obfuscated form embedded in
// data attributes at build time.
const wireForm = (email: string) => btoa(email.split('').reverse().join(''));

describe('email obfuscation', () => {
  it('decode(encode(email)) round-trips', () => {
    const email = 'a@b.com';
    expect(decodeEmail(encodeEmail(email))).toBe(email);
  });

  it('decodeEmail reads the documented wire form', () => {
    const email = 'someone@example.com';
    expect(decodeEmail(wireForm(email))).toBe(email);
  });

  it('encodeEmail produces the documented wire form', () => {
    const email = 'me@example.org';
    expect(encodeEmail(email)).toBe(wireForm(email));
  });
});
