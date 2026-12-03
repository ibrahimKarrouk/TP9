// Seed data and shared constants. This is the only place with hand-written data.

export const MATCH_STATUS = {
  UPCOMING: 'À venir',
  IN_PROGRESS: 'En cours',
  FINISHED: 'Terminé',
};

export const LEAGUE_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspendu',
};

export const POSITIONS = ['Gardien', 'Défenseur', 'Milieu', 'Attaquant'];

export const demoUser = {
  nom: 'Doe',
  prenom: 'John',
  username: 'johndoe',
  email: 'john.doe@example.com',
  password: 'securepassword123',
};

export const initialLeagues = [
  { id: 1, name: 'Premier League', country: 'Angleterre', season: '2026-27 English Premier League', year: 2026, status: LEAGUE_STATUS.ACTIVE },
  { id: 2, name: 'La Liga', country: 'Espagne', season: '2026-27 Spanish LALIGA', year: 2026, status: LEAGUE_STATUS.ACTIVE },
  { id: 3, name: 'Botola Pro', country: 'Maroc', season: '2026-27 Botola', year: 2026, status: LEAGUE_STATUS.ACTIVE },
  { id: 4, name: 'Serie A', country: 'Italie', season: '2026-27 Italian Serie A', year: 2026, status: LEAGUE_STATUS.SUSPENDED },
];

export const initialClubs = [
  { id: 1, name: 'Manchester City', abbreviation: 'MCI', country: 'Angleterre', city: 'Manchester', logo: '', leagueId: 1 },
  { id: 2, name: 'Arsenal', abbreviation: 'ARS', country: 'Angleterre', city: 'Londres', logo: '', leagueId: 1 },
  { id: 3, name: 'Real Madrid', abbreviation: 'RMA', country: 'Espagne', city: 'Madrid', logo: '', leagueId: 2 },
  { id: 4, name: 'FC Barcelona', abbreviation: 'FCB', country: 'Espagne', city: 'Barcelone', logo: '', leagueId: 2 },
  { id: 5, name: 'Wydad AC', abbreviation: 'WAC', country: 'Maroc', city: 'Casablanca', logo: '', leagueId: 3 },
  { id: 6, name: 'Raja CA', abbreviation: 'RCA', country: 'Maroc', city: 'Casablanca', logo: '', leagueId: 3 },
  { id: 7, name: 'AC Milan', abbreviation: 'ACM', country: 'Italie', city: 'Milan', logo: '', leagueId: 4 },
  { id: 8, name: 'Liverpool', abbreviation: 'LIV', country: 'Angleterre', city: 'Liverpool', logo: '', leagueId: 1 },
  { id: 9, name: 'Atletico Madrid', abbreviation: 'ATM', country: 'Espagne', city: 'Madrid', logo: '', leagueId: 2 },
  { id: 10, name: 'Juventus', abbreviation: 'JUV', country: 'Italie', city: 'Turin', logo: '', leagueId: 4 },
];

export const initialPlayers = [
  { id: 1, name: 'Erling Haaland', age: 25, position: 'Attaquant', number: 9, country: 'Norvège', photo: '', clubId: 1 },
  { id: 2, name: 'Phil Foden', age: 25, position: 'Milieu', number: 47, country: 'Angleterre', photo: '', clubId: 1 },
  { id: 3, name: 'Rúben Dias', age: 29, position: 'Défenseur', number: 3, country: 'Portugal', photo: '', clubId: 1 },
  { id: 4, name: 'Bukayo Saka', age: 24, position: 'Attaquant', number: 7, country: 'Angleterre', photo: '', clubId: 2 },
  { id: 5, name: 'Martin Ødegaard', age: 27, position: 'Milieu', number: 8, country: 'Norvège', photo: '', clubId: 2 },
  { id: 6, name: 'William Saliba', age: 25, position: 'Défenseur', number: 2, country: 'France', photo: '', clubId: 2 },
  { id: 7, name: 'Jude Bellingham', age: 22, position: 'Milieu', number: 5, country: 'Angleterre', photo: '', clubId: 3 },
  { id: 8, name: 'Vinícius Júnior', age: 26, position: 'Attaquant', number: 7, country: 'Brésil', photo: '', clubId: 3 },
  { id: 9, name: 'Thibaut Courtois', age: 33, position: 'Gardien', number: 1, country: 'Belgique', photo: '', clubId: 3 },
  { id: 10, name: 'Lamine Yamal', age: 18, position: 'Attaquant', number: 19, country: 'Espagne', photo: '', clubId: 4 },
  { id: 11, name: 'Pedri', age: 23, position: 'Milieu', number: 8, country: 'Espagne', photo: '', clubId: 4 },
  { id: 12, name: 'Yahia Attiyat Allah', age: 31, position: 'Défenseur', number: 3, country: 'Maroc', photo: '', clubId: 5 },
  { id: 13, name: 'Mohsine Moutouali', age: 29, position: 'Milieu', number: 10, country: 'Maroc', photo: '', clubId: 6 },
  { id: 14, name: 'Mohamed Salah', age: 33, position: 'Attaquant', number: 11, country: 'Égypte', photo: '', clubId: 8 },
  { id: 15, name: 'Virgil van Dijk', age: 35, position: 'Défenseur', number: 4, country: 'Pays-Bas', photo: '', clubId: 8 },
  { id: 16, name: 'Alisson Becker', age: 33, position: 'Gardien', number: 1, country: 'Brésil', photo: '', clubId: 8 },
  { id: 17, name: 'Antoine Griezmann', age: 35, position: 'Attaquant', number: 7, country: 'France', photo: '', clubId: 9 },
  { id: 18, name: 'Jan Oblak', age: 33, position: 'Gardien', number: 13, country: 'Slovénie', photo: '', clubId: 9 },
  { id: 19, name: 'Rafael Leão', age: 26, position: 'Attaquant', number: 10, country: 'Portugal', photo: '', clubId: 7 },
  { id: 20, name: 'Mike Maignan', age: 30, position: 'Gardien', number: 16, country: 'France', photo: '', clubId: 7 },
];

// Scorer lists contain player ids and their length always equals the score.
export const initialMatchs = [
  { id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2, date: '2026-09-14', time: '20:00', status: MATCH_STATUS.FINISHED, homeScore: 2, awayScore: 1, duration: 90, homeScorers: [1, 2], awayScorers: [4] },
  { id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4, date: '2026-10-05', time: '21:00', status: MATCH_STATUS.FINISHED, homeScore: 2, awayScore: 2, duration: 90, homeScorers: [8, 7], awayScorers: [10, 11] },
  { id: 3, leagueId: 1, homeClubId: 8, awayClubId: 1, date: '2026-11-23', time: '18:00', status: MATCH_STATUS.IN_PROGRESS, homeScore: 1, awayScore: 0, duration: 62, homeScorers: [14], awayScorers: [] },
  { id: 4, leagueId: 3, homeClubId: 5, awayClubId: 6, date: '2026-10-19', time: '19:00', status: MATCH_STATUS.FINISHED, homeScore: 1, awayScore: 0, duration: 90, homeScorers: [12], awayScorers: [] },
  { id: 5, leagueId: 2, homeClubId: 9, awayClubId: 3, date: '2026-11-26', time: '21:00', status: MATCH_STATUS.UPCOMING, homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
  { id: 6, leagueId: 1, homeClubId: 2, awayClubId: 8, date: '2026-11-28', time: '18:00', status: MATCH_STATUS.UPCOMING, homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
  { id: 7, leagueId: 3, homeClubId: 6, awayClubId: 5, date: '2026-12-02', time: '20:00', status: MATCH_STATUS.UPCOMING, homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
  { id: 8, leagueId: 4, homeClubId: 7, awayClubId: 10, date: '2026-12-05', time: '20:45', status: MATCH_STATUS.UPCOMING, homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
  { id: 9, leagueId: 2, homeClubId: 4, awayClubId: 9, date: '2026-12-08', time: '21:00', status: MATCH_STATUS.UPCOMING, homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
  { id: 10, leagueId: 1, homeClubId: 1, awayClubId: 2, date: '2026-12-12', time: '17:30', status: MATCH_STATUS.UPCOMING, homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] },
];
