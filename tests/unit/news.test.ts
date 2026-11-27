import { describe, expect, it } from 'vitest';
import { z } from 'astro/zod';
import { newsSchema } from '../../src/lib/news-schema';
import {
  buildDiary,
  daysUntil,
  formatRange,
  isLive,
  livePosts,
  londonToday,
  monthBlocks,
  monthGrid,
  type PostLike,
} from '../../src/lib/news';
import { racing } from '../../src/data/racing';

const post = (id: string, data: Partial<PostLike['data']> = {}): PostLike => ({
  id,
  data: {
    title: id,
    date: new Date('2026-11-01'),
    kind: 'news',
    draft: false,
    ...data,
  },
});

describe('londonToday', () => {
  it('uses the London calendar day, not the server day', () => {
    // 23:30 UTC on 30 June is already 1 July in London (BST).
    expect(londonToday(new Date('2026-06-30T23:30:00Z'))).toBe('2026-07-01');
    expect(londonToday(new Date('2026-12-01T12:00:00Z'))).toBe('2026-12-01');
  });
});

describe('isLive', () => {
  it('hides drafts', () => {
    expect(isLive(post('a', { draft: true }), '2026-11-25')).toBe(false);
  });
  it('keeps news and guides whatever their age', () => {
    expect(
      isLive(
        post('a', { kind: 'guide', date: new Date('2020-01-01') }),
        '2026-11-25',
      ),
    ).toBe(true);
  });
  it('drops an offer the day after it ends, and not before', () => {
    const offer = post('o', {
      kind: 'offer',
      ends: new Date('2026-12-31'),
      terms: 'x',
    });
    expect(isLive(offer, '2026-12-31')).toBe(true);
    expect(isLive(offer, '2027-01-01')).toBe(false);
  });
});

describe('livePosts', () => {
  it('sorts newest first and drops expired offers', () => {
    const posts = [
      post('old', { date: new Date('2026-01-01') }),
      post('new', { date: new Date('2026-11-01') }),
      post('gone', { kind: 'offer', ends: new Date('2026-06-01'), terms: 'x' }),
    ];
    expect(livePosts(posts, '2026-11-25').map((p) => p.id)).toEqual([
      'new',
      'old',
    ]);
  });
});

describe('buildDiary', () => {
  it('never shows a fixture that has finished', () => {
    const ids = buildDiary([], racing, '2027-01-02').map((i) => i.id);
    expect(ids).not.toContain('christmas-meeting-2026');
    expect(ids).not.toContain('new-years-day-racing-2027');
    expect(ids).toContain('festival-trials-day-2027');
  });
  it('keeps a multi-day meeting until its last day', () => {
    expect(buildDiary([], racing, '2026-12-12').map((i) => i.id)).toContain(
      'christmas-meeting-2026',
    );
    expect(buildDiary([], racing, '2026-12-13').map((i) => i.id)).not.toContain(
      'christmas-meeting-2026',
    );
  });
  it('is in date order, with a shop offer sitting on the day it ends', () => {
    const offer = post('sale', {
      kind: 'offer',
      ends: new Date('2027-02-14'),
      terms: 'x',
    });
    const diary = buildDiary([offer], racing, '2026-11-25');
    const dates = diary.map((i) => i.starts);
    expect(dates).toEqual([...dates].sort());
    const entry = diary.find((i) => i.id === 'sale');
    expect(entry?.until).toBe(true);
    expect(entry?.starts).toBe('2027-02-14');
    expect(diary.findIndex((i) => i.id === 'sale')).toBeGreaterThan(
      diary.findIndex((i) => i.id === 'festival-trials-day-2027'),
    );
  });
  it('leaves out drafts and plain news', () => {
    const items = buildDiary(
      [
        post('d', {
          kind: 'offer',
          ends: new Date('2027-02-14'),
          terms: 'x',
          draft: true,
        }),
        post('n', { kind: 'news' }),
      ],
      [],
      '2026-11-25',
    );
    expect(items).toEqual([]);
  });
});

describe('formatRange', () => {
  it('writes a short run within a month', () => {
    expect(formatRange('2026-12-11', '2026-12-12')).toBe(
      'Friday 11 to Saturday 12 December 2026',
    );
  });
  it('writes a single day on its own', () => {
    expect(formatRange('2027-01-01')).toBe('Friday 1 January 2027');
  });
});

describe('news schema', () => {
  const schema = newsSchema(() => z.string());
  const base = { title: 'T', date: '2026-11-25' };

  it('accepts an ordinary post', () => {
    expect(schema.safeParse(base).success).toBe(true);
  });
  it('rejects an offer without an end date or terms', () => {
    const r = schema.safeParse({ ...base, kind: 'offer' });
    expect(r.success).toBe(false);
    const paths = r.success ? [] : r.error.issues.map((i) => i.path[0]);
    expect(paths).toContain('ends');
    expect(paths).toContain('terms');
  });
  it('accepts a complete offer', () => {
    expect(
      schema.safeParse({
        ...base,
        kind: 'offer',
        ends: '2027-01-31',
        terms: 'One per customer.',
      }).success,
    ).toBe(true);
  });
  it('rejects an image with no description', () => {
    expect(schema.safeParse({ ...base, image: 'x.jpg' }).success).toBe(false);
    expect(
      schema.safeParse({ ...base, image: 'x.jpg', imageAlt: 'A jacket' })
        .success,
    ).toBe(true);
  });
  it('rejects an event with no start and an end before its start', () => {
    expect(schema.safeParse({ ...base, kind: 'event' }).success).toBe(false);
    expect(
      schema.safeParse({
        ...base,
        kind: 'event',
        starts: '2027-02-02',
        ends: '2027-02-01',
      }).success,
    ).toBe(false);
  });
});

describe('monthGrid', () => {
  it('starts weeks on Monday and pads the edges', () => {
    // March 2027 starts on a Monday and has 31 days: five weeks, four padding cells.
    const weeks = monthGrid(2027, 3);
    expect(weeks[0][0]).toBe(1);
    expect(weeks).toHaveLength(5);
    expect(weeks.flat().filter((c) => c === null)).toHaveLength(4);
    expect(weeks[2][1]).toBe(16); // Tuesday 16 March
  });
  it('puts the first of a month on the right weekday', () => {
    // December 2026 starts on a Tuesday.
    const weeks = monthGrid(2026, 12);
    expect(weeks[0]).toEqual([null, 1, 2, 3, 4, 5, 6]);
  });
});

describe('monthBlocks', () => {
  const diary = buildDiary([], racing, '2026-11-25');
  const blocks = monthBlocks(diary);

  it('groups the diary by month, in order, skipping empty months', () => {
    expect(blocks.map((b) => b.key)).toEqual(['2026-12', '2027-01', '2027-03']);
  });
  it('marks every Festival day with its name', () => {
    const march = blocks.find((b) => b.key === '2027-03')!;
    expect(Object.keys(march.marks).map(Number)).toEqual([16, 17, 18, 19]);
    expect(march.marks[19].label).toBe('Gold Cup Day');
    expect(march.marks[16].kind).toBe('racing');
  });
  it('marks both days of a two-day meeting', () => {
    const december = blocks.find((b) => b.key === '2026-12')!;
    expect(Object.keys(december.marks).map(Number)).toEqual([11, 12]);
  });
  it('marks an offer on the day it ends', () => {
    const offer = {
      id: 'sale',
      data: {
        title: 'Sale',
        date: new Date('2026-11-20'),
        kind: 'offer' as const,
        draft: false,
        ends: new Date('2027-02-14'),
        terms: 'x',
      },
    };
    const february = monthBlocks(
      buildDiary([offer], racing, '2026-11-25'),
    ).find((b) => b.key === '2027-02')!;
    expect(february.marks[14]).toMatchObject({ kind: 'offer', id: 'sale' });
  });
});

describe('daysUntil', () => {
  it('counts whole calendar days', () => {
    expect(daysUntil('2026-11-25', '2027-03-16')).toBe(111);
    expect(daysUntil('2027-03-16', '2027-03-16')).toBe(0);
    expect(daysUntil('2027-03-17', '2027-03-16')).toBe(-1);
  });
});
