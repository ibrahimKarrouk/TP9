import { getGoalsOfPlayer, getMatchsOfClub, getWonMatchs } from './index';

const matchs = [
  {
    id: 1,
    status: 'Finished',
    homeClubId: 1,
    awayClubId: 2,
    homeScore: 2,
    awayScore: 1,
    scorers: [{ playerId: 1, goals: 2 }],
  },
  {
    id: 2,
    status: 'Finished',
    homeClubId: 2,
    awayClubId: 1,
    homeScore: 0,
    awayScore: 3,
    scorers: [
      { playerId: 1, goals: 1 },
      { playerId: 2, goals: 2 },
    ],
  },
  {
    id: 3,
    status: 'Upcoming',
    homeClubId: 1,
    awayClubId: 2,
    homeScore: null,
    awayScore: null,
  },
];

test('getMatchsOfClub only counts finished matches of that club', () => {
  expect(getMatchsOfClub(matchs, 1).map((m) => m.id)).toEqual([1, 2]);
  expect(getMatchsOfClub(matchs, 2).map((m) => m.id)).toEqual([1, 2]);
  expect(getMatchsOfClub(matchs, 3)).toEqual([]);
});

test('getWonMatchs keeps only the matches the club won', () => {
  expect(getWonMatchs(matchs, 1).map((m) => m.id)).toEqual([1, 2]);
  expect(getWonMatchs(matchs, 2)).toEqual([]);
});

test('getGoalsOfPlayer sums the scorers entries of that player', () => {
  expect(getGoalsOfPlayer(matchs, 1)).toBe(3);
  expect(getGoalsOfPlayer(matchs, 2)).toBe(2);
  expect(getGoalsOfPlayer(matchs, 99)).toBe(0);
});
