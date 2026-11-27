export interface OpeningHours {
  readonly weekdays: readonly number[];
  readonly open: string;
  readonly close: string;
}

/** A date that differs from the normal week. Omit open and close for closed all day. */
export interface HoursOverride {
  date: string; // YYYY-MM-DD, London date
  open?: string;
  close?: string;
}

export interface OpenStatus {
  isOpen: boolean;
  text: string;
}

const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const londonParts = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function londonNow(now: Date) {
  const p = Object.fromEntries(
    londonParts.formatToParts(now).map((x) => [x.type, x.value]),
  );
  return {
    date: `${p.year}-${p.month}-${p.day}`,
    minutes: Number(p.hour) * 60 + Number(p.minute),
  };
}

const toMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

const addDays = (date: string, n: number) => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

function hoursFor(
  date: string,
  hours: readonly OpeningHours[],
  overrides: readonly HoursOverride[],
) {
  const o = overrides.find((x) => x.date === date);
  if (o) return o.open && o.close ? { open: o.open, close: o.close } : null;
  const h = hours.find((x) => x.weekdays.includes(weekday(date)));
  return h ? { open: h.open, close: h.close } : null;
}

/** Whether the shop is open at `now`, judged in London time, with a plain-English line. */
export function getOpenStatus(
  now: Date,
  hours: readonly OpeningHours[],
  overrides: readonly HoursOverride[] = [],
): OpenStatus {
  const { date, minutes } = londonNow(now);
  const today = hoursFor(date, hours, overrides);

  if (
    today &&
    minutes >= toMinutes(today.open) &&
    minutes < toMinutes(today.close)
  ) {
    return { isOpen: true, text: `Open now, until ${today.close}` };
  }
  if (today && minutes < toMinutes(today.open)) {
    return { isOpen: false, text: `Closed, opens at ${today.open} today` };
  }
  for (let i = 1; i <= 7; i++) {
    const day = addDays(date, i);
    const h = hoursFor(day, hours, overrides);
    if (h) {
      const when = i === 1 ? 'tomorrow' : DAY_NAMES[weekday(day)];
      return {
        isOpen: false,
        text:
          i === 1
            ? `Closed, opens at ${h.open} tomorrow`
            : `Closed, opens ${when} at ${h.open}`,
      };
    }
  }
  return { isOpen: false, text: 'Closed' };
}
