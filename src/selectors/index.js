import { MATCH_STATUS } from '../data/initialData';

/* ------------------------------------------------------------------ */
/* Slice selectors: they return a piece of the state as it is stored, */
/* so they are safe to pass to useSelector.                            */
/* ------------------------------------------------------------------ */
export const selectLeagues = (state) => state.league.leagues;
export const selectLeaguesLoading = (state) => state.league.loading;
export const selectLeaguesError = (state) => state.league.error;
export const selectClubs = (state) => state.club.clubs;
export const selectPlayers = (state) => state.player.players;
export const selectMatchs = (state) => state.match.matchs;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthError = (state) => state.auth.error;

export const selectLeagueById = (state, id) => state.league.leagues.find((l) => l.id === id);
export const selectClubById = (state, id) => state.club.clubs.find((c) => c.id === id);
export const selectPlayerById = (state, id) => state.player.players.find((p) => p.id === id);
export const selectMatchById = (state, id) => state.match.matchs.find((m) => m.id === id);

/* ------------------------------------------------------------------ */
/* Pure helpers: they take lists and return computed values.           */
/* Components call them inside useMemo.                                */
/* ------------------------------------------------------------------ */
export const getNextId = (items) => items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

export const findById = (items, id) => items.find((item) => item.id === id);

export const getClubsOfLeague = (clubs, leagueId) => clubs.filter((c) => c.leagueId === leagueId);

export const getMatchsOfLeague = (matchs, leagueId) => matchs.filter((m) => m.leagueId === leagueId);

export const getPlayersOfClub = (players, clubId) => players.filter((p) => p.clubId === clubId);

export const involvesClub = (match, clubId) => match.homeClubId === clubId || match.awayClubId === clubId;

export const getInitials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');

export const normalizeText = (text = '') =>
  String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const compareText = (a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' });

export const getMatchDateTime = (match) => `${match.date} ${match.time || '00:00'}`;

export const getStatusBadgeClass = (status) => {
  if (status === MATCH_STATUS.FINISHED) return 'badge-green';
  if (status === MATCH_STATUS.IN_PROGRESS) return 'badge-blue';
  if (status === MATCH_STATUS.UPCOMING) return 'badge-gold';
  return '';
};

/* ----------------------------- statistics ----------------------------- */
// Rules: "played" counts only finished matches, "won" needs a strictly higher score,
// goals are counted from the scorer lists. Nothing is stored in the reducers.
export const getFinishedMatchsOfClub = (matchs, clubId) =>
  matchs.filter((m) => m.status === MATCH_STATUS.FINISHED && involvesClub(m, clubId));

export const getLeagueStats = (clubs, matchs, leagueId) => ({
  matchs: getMatchsOfLeague(matchs, leagueId).length,
  clubs: getClubsOfLeague(clubs, leagueId).length,
});

export const getClubStats = (players, matchs, clubId) => {
  const finished = getFinishedMatchsOfClub(matchs, clubId);
  const won = finished.filter((m) => {
    const own = m.homeClubId === clubId ? m.homeScore : m.awayScore;
    const other = m.homeClubId === clubId ? m.awayScore : m.homeScore;
    return own > other;
  });
  return {
    players: getPlayersOfClub(players, clubId).length,
    played: finished.length,
    won: won.length,
  };
};

export const getPlayerStats = (player, matchs) => {
  const goals = matchs.reduce(
    (total, m) =>
      total +
      m.homeScorers.filter((id) => id === player.id).length +
      m.awayScorers.filter((id) => id === player.id).length,
    0
  );
  return { played: getFinishedMatchsOfClub(matchs, player.clubId).length, goals };
};

// Returns { type: 'home' | 'away' | 'draw' | 'none', club }
export const getMatchWinner = (match, clubs) => {
  if (match.status !== MATCH_STATUS.FINISHED) return { type: 'none', club: null };
  if (match.homeScore > match.awayScore) return { type: 'home', club: findById(clubs, match.homeClubId) || null };
  if (match.awayScore > match.homeScore) return { type: 'away', club: findById(clubs, match.awayClubId) || null };
  return { type: 'draw', club: null };
};

// Groups a list of scorer ids into [{ player, goals }] (a player can score twice).
export const getScorerSummary = (scorerIds, players) => {
  const summary = [];
  scorerIds.forEach((id) => {
    const existing = summary.find((s) => s.player.id === id);
    if (existing) {
      existing.goals += 1;
      return;
    }
    const player = findById(players, id);
    if (player) summary.push({ player, goals: 1 });
  });
  return summary;
};

/* ------------------------------ upcoming ------------------------------ */
export const sortMatchsByDate = (matchs, direction = 'asc') => {
  const sorted = [...matchs].sort((a, b) => getMatchDateTime(a).localeCompare(getMatchDateTime(b)));
  return direction === 'desc' ? sorted.reverse() : sorted;
};

export const getUpcomingMatchs = (matchs) =>
  sortMatchsByDate(matchs.filter((m) => m.status === MATCH_STATUS.UPCOMING), 'asc');

/* --------------------------- filters and order --------------------------- */
// Each function filters first, then sorts the new array (the store is never modified).

export const filterAndSortLeagues = (leagues, { search = '', status = '', order = 'name-asc' } = {}) => {
  const text = normalizeText(search);
  const result = leagues.filter(
    (l) =>
      (!text || normalizeText(l.name).includes(text) || normalizeText(l.country).includes(text)) &&
      (!status || l.status === status)
  );
  result.sort((a, b) => {
    if (order === 'name-desc') return compareText(b.name, a.name);
    if (order === 'year-desc') return b.year - a.year || compareText(a.name, b.name);
    if (order === 'year-asc') return a.year - b.year || compareText(a.name, b.name);
    return compareText(a.name, b.name);
  });
  return result;
};

export const filterAndSortClubs = (
  clubs,
  players,
  { search = '', leagueId = '', minPlayers = '0', order = 'name-asc' } = {}
) => {
  const text = normalizeText(search);
  const league = leagueId === '' ? null : Number(leagueId);
  const min = Math.max(0, parseInt(minPlayers, 10) || 0);

  // count the players of every club once, before filtering and sorting
  const counts = {};
  players.forEach((p) => {
    counts[p.clubId] = (counts[p.clubId] || 0) + 1;
  });
  const countOf = (club) => counts[club.id] || 0;

  const result = clubs.filter(
    (c) =>
      (!text || normalizeText(c.name).includes(text) || normalizeText(c.abbreviation).includes(text)) &&
      (league === null || c.leagueId === league) &&
      countOf(c) >= min
  );
  result.sort((a, b) => {
    if (order === 'name-desc') return compareText(b.name, a.name);
    if (order === 'players-desc') return countOf(b) - countOf(a) || compareText(a.name, b.name);
    if (order === 'players-asc') return countOf(a) - countOf(b) || compareText(a.name, b.name);
    return compareText(a.name, b.name);
  });
  return result;
};

export const filterAndSortPlayers = (
  players,
  { search = '', position = '', clubId = '', order = 'name-asc' } = {}
) => {
  const text = normalizeText(search);
  const club = clubId === '' ? null : Number(clubId);

  const result = players.filter(
    (p) =>
      (!text || normalizeText(p.name).includes(text)) &&
      (!position || p.position === position) &&
      (club === null || p.clubId === club)
  );
  result.sort((a, b) => {
    if (order === 'name-desc') return compareText(b.name, a.name);
    if (order === 'age-asc') return a.age - b.age || compareText(a.name, b.name);
    if (order === 'age-desc') return b.age - a.age || compareText(a.name, b.name);
    if (order === 'number-asc') return a.number - b.number || compareText(a.name, b.name);
    return compareText(a.name, b.name);
  });
  return result;
};

export const filterAndSortMatchs = (matchs, { status = '', leagueId = '', order = 'date-asc' } = {}) => {
  const league = leagueId === '' ? null : Number(leagueId);
  const result = matchs.filter((m) => (!status || m.status === status) && (league === null || m.leagueId === league));
  return sortMatchsByDate(result, order === 'date-desc' ? 'desc' : 'asc');
};
