// Cheltenham Racecourse dates that matter to people dressing for the races.
// Source: The Jockey Club, https://www.thejockeyclub.co.uk/cheltenham/events-tickets/
// and https://www.thejockeyclub.co.uk/cheltenham-festival/ (checked 2026-11-25).
//
// Re-check each season. Left out on purpose until the year is confirmed on the
// source page: the April Meeting and the November Meeting 2027.
// Dates are calendar days (YYYY-MM-DD); `ends` is the last day.

export interface RacingFixture {
  id: string;
  name: string;
  starts: string;
  ends?: string;
  url: string;
  /** The Festival is the one the shop cares about most. */
  festival?: boolean;
  days?: { date: string; name: string }[];
}

const listing = 'https://www.thejockeyclub.co.uk/cheltenham/events-tickets/';

export const racing: RacingFixture[] = [
  {
    id: 'christmas-meeting-2026',
    name: 'The Christmas Meeting',
    starts: '2026-12-11',
    ends: '2026-12-12',
    url: listing,
  },
  {
    id: 'new-years-day-racing-2027',
    name: "New Year's Day Racing",
    starts: '2027-01-01',
    url: listing,
  },
  {
    id: 'festival-trials-day-2027',
    name: 'Festival Trials Day',
    starts: '2027-01-30',
    url: listing,
  },
  {
    id: 'cheltenham-festival-2027',
    name: 'The Cheltenham Festival',
    starts: '2027-03-16',
    ends: '2027-03-19',
    url: 'https://www.thejockeyclub.co.uk/cheltenham-festival/',
    festival: true,
    days: [
      { date: '2027-03-16', name: 'Champion Day' },
      { date: '2027-03-17', name: 'Ladies Day' },
      { date: '2027-03-18', name: "St Patrick's Thursday" },
      { date: '2027-03-19', name: 'Gold Cup Day' },
    ],
  },
];
