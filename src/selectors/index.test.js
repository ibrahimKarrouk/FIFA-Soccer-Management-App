import { getClubStats, getPlayerStats, getUpcomingMatchs } from './index';
import { MATCH_STATUS } from '../data/initialData';

const finished = {
  status: MATCH_STATUS.FINISHED, homeClubId: 1, awayClubId: 2,
  homeScore: 2, awayScore: 1, homeScorers: [1, 1], awayScorers: [3],
};
const matches = [
  finished,
  { ...finished, homeClubId: 2, awayClubId: 1, homeScore: 0, awayScore: 3, homeScorers: [], awayScorers: [1, 2, 2] },
  { ...finished, status: MATCH_STATUS.UPCOMING, homeScorers: [], awayScorers: [] },
];

test('only completed matches count towards appearances and home or away wins', () => {
  expect(getClubStats([], matches, 1)).toMatchObject({ played: 2, won: 2 });
  expect(getClubStats([], matches, 2).won).toBe(0);
  expect(getClubStats([], matches, 3).played).toBe(0);
});

test('goals include repeated scorers on either side', () => {
  expect(getPlayerStats({ id: 1, clubId: 1 }, matches)).toEqual({ played: 2, goals: 3 });
  expect(getPlayerStats({ id: 2, clubId: 1 }, matches).goals).toBe(2);
});

test('upcoming fixtures use kickoff time on the same date', () => {
  const fixture = { ...matches[2], date: '2026-12-01' };
  expect(getUpcomingMatchs([finished, { ...fixture, time: '20:00' }, { ...fixture, time: '16:00' }])
    .map(m => m.time)).toEqual(['16:00', '20:00']);
});
