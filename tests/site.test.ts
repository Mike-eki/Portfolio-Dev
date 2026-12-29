import { describe, expect, it } from 'vitest';
import { isPlaceholderUrl } from '../src/config/site';

describe('isPlaceholderUrl', () => {
  it('treats empty and missing values as placeholders', () => {
    expect(isPlaceholderUrl('')).toBe(true);
    expect(isPlaceholderUrl(undefined)).toBe(true);
    expect(isPlaceholderUrl(null)).toBe(true);
  });

  it('detects template placeholder tokens', () => {
    expect(isPlaceholderUrl('https://github.com/your-username/x')).toBe(true);
    expect(isPlaceholderUrl('testing@example.com')).toBe(true);
  });

  it('accepts real URLs', () => {
    expect(isPlaceholderUrl('https://github.com/mike-eki/x')).toBe(false);
    expect(isPlaceholderUrl('https://mike-eki.github.io')).toBe(false);
  });
});
