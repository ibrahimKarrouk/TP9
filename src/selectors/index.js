export const getLeagueById = (leagues, id) => leagues.find((l) => Number(l.id) === Number(id));
export const getClubById = (clubs, id) => clubs.find((c) => Number(c.id) === Number(id));
export const getPlayerById = (players, id) => players.find((p) => Number(p.id) === Number(id));
export const getPlayersOfClub = (players, clubId) =>
  players.filter((p) => Number(p.clubId) === Number(clubId));

export const getMatchsOfClub = (matchs, clubId) =>
  matchs.filter(
    (m) =>
      m.status === 'Finished' &&
      (Number(m.homeClubId) === Number(clubId) || Number(m.awayClubId) === Number(clubId))
  );

// step4_3_a
export const getWonMatchs = (matchs, clubId) =>
  getMatchsOfClub(matchs, clubId).filter((m) =>
    Number(m.homeClubId) === Number(clubId)
      ? m.homeScore > m.awayScore
      : m.awayScore > m.homeScore
  );

// step5_3_a
export const getGoalsOfPlayer = (matchs, playerId) =>
  matchs.reduce(
    (total, m) =>
      total +
      (m.scorers || [])
        .filter((s) => Number(s.playerId) === Number(playerId))
        .reduce((sum, s) => sum + Number(s.goals), 0),
    0
  );
