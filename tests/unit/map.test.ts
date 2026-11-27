import { describe, expect, it } from 'vitest';
import { statSync } from 'node:fs';
import map from '../../src/data/map.json';

describe('shop map data', () => {
  it('credits OpenStreetMap and links its licence', () => {
    expect(map.attribution).toContain('OpenStreetMap');
    expect(map.licence).toBe('https://www.openstreetmap.org/copyright');
  });

  it('puts the shop at the centre', () => {
    const shop = map.places.find((p) => p.kind === 'shop');
    expect(shop?.at).toEqual([0, 0]);
  });

  it('marks the places the contact page mentions, inside the view', () => {
    const names = map.places.map((p) => p.name);
    expect(names).toContain('Regent Arcade car park');
    expect(names).toContain('Rodney Road car park');
    expect(names).toContain('Royal Well bus station');
    for (const place of map.places) {
      expect(Math.abs(place.at[0])).toBeLessThanOrEqual(map.view);
      expect(Math.abs(place.at[1])).toBeLessThanOrEqual(map.view);
    }
  });

  it('draws roads and buildings and labels the Promenade', () => {
    expect(map.roads.major.length).toBeGreaterThan(0);
    expect(map.roads.minor.length).toBeGreaterThan(0);
    expect(map.buildings.length).toBeGreaterThan(0);
    expect(map.labels.map((l) => l.text)).toContain('The Promenade');
  });

  it('stays small enough to inline in the page', () => {
    const kb = statSync('src/data/map.json').size / 1024;
    expect(kb).toBeLessThan(100);
  });
});
