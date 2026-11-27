import { describe, expect, it } from 'vitest';
import { storeJsonLd } from '../../src/lib/seo';

describe('storeJsonLd', () => {
  it('describes the shop as a ClothingStore in Cheltenham', () => {
    const ld = storeJsonLd();
    expect(ld['@type']).toBe('ClothingStore');
    expect(ld.address.postalCode).toBe('GL50 1LN');
  });

  it('gives the shop coordinates in Cheltenham', () => {
    const { latitude, longitude } = storeJsonLd().geo;
    expect(latitude).toBeGreaterThan(51.89);
    expect(latitude).toBeLessThan(51.91);
    expect(longitude).toBeGreaterThan(-2.09);
    expect(longitude).toBeLessThan(-2.06);
  });
});
