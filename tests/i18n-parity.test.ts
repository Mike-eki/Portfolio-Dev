import { describe, expect, it } from 'vitest';
import { en } from '../src/i18n/en';
import { es } from '../src/i18n/es';

/**
 * Structural parity between the EN and ES dictionaries: identical key sets at
 * every level, arrays of equal length, and matching leaf types. Values are
 * intentionally not compared — translations differ on purpose.
 */
function checkParity(enNode: unknown, esNode: unknown, path: string, errors: string[]): void {
  const label = path || '(root)';

  if (Array.isArray(enNode) || Array.isArray(esNode)) {
    if (!Array.isArray(enNode) || !Array.isArray(esNode)) {
      errors.push(`${label}: one side is an array, the other is not`);
      return;
    }
    if (enNode.length !== esNode.length) {
      errors.push(`${label}: array length ${enNode.length} !== ${esNode.length}`);
    }
    const len = Math.min(enNode.length, esNode.length);
    for (let i = 0; i < len; i++) {
      checkParity(enNode[i], esNode[i], `${label}[${i}]`, errors);
    }
    return;
  }

  const enIsObj = typeof enNode === 'object' && enNode !== null;
  const esIsObj = typeof esNode === 'object' && esNode !== null;
  if (enIsObj || esIsObj) {
    if (!enIsObj || !esIsObj) {
      errors.push(`${label}: one side is an object, the other is ${typeof (enIsObj ? esNode : enNode)}`);
      return;
    }
    const enKeys = Object.keys(enNode).sort();
    const esKeys = Object.keys(esNode).sort();
    const missingInEs = enKeys.filter((k) => !esKeys.includes(k));
    const missingInEn = esKeys.filter((k) => !enKeys.includes(k));
    if (missingInEs.length) errors.push(`${label}: keys missing in es: ${missingInEs.join(', ')}`);
    if (missingInEn.length) errors.push(`${label}: keys missing in en: ${missingInEn.join(', ')}`);
    for (const key of enKeys) {
      if (!(key in (esNode as Record<string, unknown>))) continue;
      checkParity(
        (enNode as Record<string, unknown>)[key],
        (esNode as Record<string, unknown>)[key],
        `${label}.${key}`,
        errors
      );
    }
    return;
  }

  if (typeof enNode !== typeof esNode) {
    errors.push(`${label}: leaf type ${typeof enNode} !== ${typeof esNode}`);
  }
}

describe('i18n dictionaries', () => {
  it('en and es are structurally identical', () => {
    const errors: string[] = [];
    checkParity(en, es, '', errors);
    expect(errors).toEqual([]);
  });
});
