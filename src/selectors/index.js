export const getLeagueById = (leagues, id) => leagues.find((l) => l.id === id);
export const getClubById = (clubs, id) => clubs.find((c) => c.id === id);
export const getPlayersOfClub = (players, clubId) => players.filter((p) => p.clubId === clubId);

// step4_3_a
// export const getWonMatchs = (matchs, clubId) => {
//   return matchs.filter((m) => m.status === 'Finished' && (m.homeClubId === clubId

// step5_3_a
