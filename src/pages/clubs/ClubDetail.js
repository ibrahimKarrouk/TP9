// step4_3
import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import PlayerCard from '../../components/PlayerCard';
import { getLeagueById, getPlayersOfClub, getWonMatchs } from '../../selectors';

const ClubDetail = () => {
  const { id } = useParams();
  const clubs = useSelector((state) => state.club.clubs);
  const leagues = useSelector((state) => state.league.leagues);
  const players = useSelector((state) => state.player.players);
  const matchs = useSelector((state) => state.match.matchs);

  const club = clubs.find((c) => Number(c.id) === Number(id));
  if (!club) return <p>Club not found</p>;

  const clubPlayers = getPlayersOfClub(players, club.id);
  const league = getLeagueById(leagues, club.leagueId);
  const played = matchs.filter(
    (m) =>
      m.status === 'Finished' &&
      (Number(m.homeClubId) === Number(club.id) || Number(m.awayClubId) === Number(club.id))
  );

  // step4_3_a
  const won = getWonMatchs(matchs, club.id);

  return (
    <div>
      <h1>
        {club.name} {club.abbreviation && `(${club.abbreviation})`}
      </h1>
      {club.logo && (
        <img src={club.logo} alt={club.name} width="80" />
      )}
      <div className="stats">
        <div className="stat">
          <strong>{clubPlayers.length}</strong>Players
        </div>
        <div className="stat">
          <strong>{played.length}</strong>Matchs played
        </div>
        <div className="stat">
          <strong>{won.length}</strong>Matchs won
        </div>
      </div>
      <p>
        Country: {club.country} {club.city && `- ${club.city}`}
      </p>
      <p>League: {league?.name || 'Unknown'}</p>
      <h2>Players</h2>
      <div className="grid">
        {clubPlayers.map((p) => (
          <PlayerCard key={p.id} player={p} />
        ))}
      </div>
      <Link className="btn secondary" to="/clubs">
        Back
      </Link>
    </div>
  );
};

export default ClubDetail;
