import { describe, expect, it } from 'vitest';
import { racing } from '../../src/data/racing';

describe('racing dates', () => {
  it('are in date order and every fixture has a source link', () => {
    const starts = racing.map((r) => r.starts);
    expect(starts).toEqual([...starts].sort());
    for (const r of racing) {
      expect(r.url).toMatch(/^https:\/\/www\.thejockeyclub\.co\.uk\//);
      if (r.ends) expect(r.ends >= r.starts).toBe(true);
    }
  });

  it('has the Festival on 16 to 19 March 2027 with its four named days', () => {
    const festival = racing.find((r) => r.festival);
    expect(festival?.starts).toBe('2027-03-16');
    expect(festival?.ends).toBe('2027-03-19');
    expect(festival?.days?.map((d) => d.name)).toEqual([
      'Champion Day',
      'Ladies Day',
      "St Patrick's Thursday",
      'Gold Cup Day',
    ]);
    expect(festival?.days?.map((d) => d.date)).toEqual([
      '2027-03-16',
      '2027-03-17',
      '2027-03-18',
      '2027-03-19',
    ]);
  });
});
