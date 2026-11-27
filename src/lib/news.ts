// Pure helpers for the news page: what is still live, and the "coming up" diary.
// Kept free of Astro imports so they can be tested. Dates are calendar days.
import type { RacingFixture } from '../data/racing';

export const kindLabels = {
  news: 'News',
  guide: 'Guide',
  offer: 'Offer',
  event: 'Event',
} as const;

export type NewsKind = keyof typeof kindLabels;

export interface PostLike {
  id: string;
  data: {
    title: string;
    date: Date;
    kind: NewsKind;
    summary?: string;
    draft: boolean;
    starts?: Date;
    ends?: Date;
    terms?: string;
  };
}

/** Today's calendar day in London as YYYY-MM-DD, whatever the server's own zone. */
export function londonToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Front-matter dates arrive as UTC midnight, so the calendar day is the ISO date. */
export const day = (d: Date): string => d.toISOString().slice(0, 10);

/** The last day an item matters: an offer's end, an event's end or start. */
function lastDay(post: PostLike): string | undefined {
  const { ends, starts } = post.data;
  return ends ? day(ends) : starts ? day(starts) : undefined;
}

/** Published, and not an offer or event that has finished. */
export function isLive(post: PostLike, today: string): boolean {
  if (post.data.draft) return false;
  const last = lastDay(post);
  if ((post.data.kind === 'offer' || post.data.kind === 'event') && last) {
    return last >= today;
  }
  return true;
}

/** Live posts, newest first. */
export function livePosts<T extends PostLike>(posts: T[], today: string): T[] {
  return posts
    .filter((p) => isLive(p, today))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export interface DiaryItem {
  id: string;
  source: 'racecourse' | 'shop';
  title: string;
  starts: string;
  ends?: string;
  /** Plain line under the title: what it is. */
  meta?: string;
  href: string;
  external: boolean;
  festival?: boolean;
  days?: { date: string; name: string }[];
  terms?: string;
  /** An offer: the date shown is the last day, read as "Until". */
  until?: boolean;
}

/** What is coming up, soonest first: racecourse fixtures and the shop's own offers and events. */
export function buildDiary(
  posts: PostLike[],
  racing: RacingFixture[],
  today: string,
): DiaryItem[] {
  const fixtures: DiaryItem[] = racing.map((r) => ({
    id: r.id,
    source: 'racecourse',
    title: r.name,
    starts: r.starts,
    ends: r.ends,
    href: r.url,
    external: true,
    festival: r.festival,
    days: r.days,
  }));

  const shop: DiaryItem[] = posts
    .filter(
      (p) =>
        !p.data.draft && (p.data.kind === 'offer' || p.data.kind === 'event'),
    )
    .map((p) => ({
      id: p.id,
      source: 'shop' as const,
      title: p.data.title,
      // An offer sits in the diary on the day it ends ("Until ..."); an event on its start day.
      starts: p.data.kind === 'offer' ? lastDay(p)! : day(p.data.starts!),
      ends:
        p.data.kind === 'event' && p.data.ends ? day(p.data.ends) : undefined,
      until: p.data.kind === 'offer',
      meta: p.data.summary,
      href: `/news/${p.id}`,
      external: false,
      terms: p.data.terms,
    }));

  return [...fixtures, ...shop]
    .filter((item) => (item.ends ?? item.starts) >= today)
    .sort(
      (a, b) =>
        a.starts.localeCompare(b.starts) || a.title.localeCompare(b.title),
    );
}

const utc = { timeZone: 'UTC' } as const;
const part = (d: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { ...utc, ...opts }).format(
    new Date(`${d}T00:00:00Z`),
  );

export const dayNumber = (d: string) => part(d, { day: 'numeric' });
export const monthShort = (d: string) => part(d, { month: 'short' });

/** "Friday 11 to Saturday 12 December 2026", or one day on its own. No comma after the weekday. */
export function formatRange(starts: string, ends?: string): string {
  const weekday = (d: string) => part(d, { weekday: 'long' });
  const dayMonth = (d: string) => part(d, { day: 'numeric', month: 'long' });
  const full = (d: string) =>
    `${weekday(d)} ${dayMonth(d)} ${part(d, { year: 'numeric' })}`;
  if (!ends || ends === starts) return full(starts);
  const sameMonth = starts.slice(0, 7) === ends.slice(0, 7);
  const first = sameMonth
    ? `${weekday(starts)} ${dayNumber(starts)}`
    : `${weekday(starts)} ${dayMonth(starts)}`;
  return `${first} to ${full(ends)}`;
}

/** "31 January 2027" for a post or offer date. */
export const longDate = (d: Date | string): string =>
  part(typeof d === 'string' ? d : day(d), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

// ---- Month calendars for the diary -------------------------------------------------

export interface Mark {
  /** Which entry this day belongs to, so the cell can link to it. */
  id: string;
  kind: 'racing' | 'offer';
  label: string;
}

export interface MonthBlock {
  /** YYYY-MM */
  key: string;
  year: number;
  /** 1 to 12 */
  month: number;
  name: string;
  items: DiaryItem[];
  /** Day of the month -> what is on that day. Racing wins if two things share a day. */
  marks: Record<number, Mark>;
  /** The last day anything in this month matters, for hiding it once it has passed. */
  last: string;
}

/** Calendar days from `from` to `to`, inclusive. */
function eachDay(from: string, to: string): string[] {
  const out: string[] = [];
  for (
    let t = Date.parse(`${from}T00:00:00Z`);
    t <= Date.parse(`${to}T00:00:00Z`);
    t += 86_400_000
  ) {
    out.push(new Date(t).toISOString().slice(0, 10));
  }
  return out;
}

/** The diary grouped by the month each entry starts in, with the days to mark on each month's grid. */
export function monthBlocks(diary: DiaryItem[]): MonthBlock[] {
  const blocks = new Map<string, MonthBlock>();
  for (const item of diary) {
    const key = item.starts.slice(0, 7);
    let block = blocks.get(key);
    if (!block) {
      const [year, month] = key.split('-').map(Number);
      block = {
        key,
        year,
        month,
        name: part(`${key}-01`, { month: 'long', year: 'numeric' }),
        items: [],
        marks: {},
        last: item.starts,
      };
      blocks.set(key, block);
    }
    block.items.push(item);
    const end = item.ends ?? item.starts;
    if (end > block.last) block.last = end;

    const kind = item.source === 'racecourse' ? 'racing' : 'offer';
    for (const d of eachDay(item.starts, end)) {
      if (!d.startsWith(key)) continue;
      const n = Number(d.slice(8));
      const named = item.days?.find((x) => x.date === d)?.name;
      if (
        !block.marks[n] ||
        (kind === 'racing' && block.marks[n].kind === 'offer')
      ) {
        block.marks[n] = {
          id: item.id,
          kind,
          label: `${named ?? item.title}${item.until ? ' ends' : ''}`,
        };
      }
    }
  }
  return [...blocks.values()].sort((a, b) => a.key.localeCompare(b.key));
}

/** Weeks of a month, Monday first. Each cell is a day number or null for padding. */
export function monthGrid(year: number, month: number): (number | null)[][] {
  const offset = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (number | null)[] = [
    ...Array(offset).fill(null),
    ...Array.from({ length: total }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) =>
    cells.slice(w * 7, w * 7 + 7),
  );
}

/** Whole days from one calendar day to another (negative if it has gone). */
export function daysUntil(from: string, to: string): number {
  return Math.round(
    (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) /
      86_400_000,
  );
}

/** Full weekday and date for a day of a month, for the cell's accessible label. */
export const spokenDay = (key: string, n: number) =>
  part(`${key}-${String(n).padStart(2, '0')}`, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
