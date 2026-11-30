// step5_3
import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { getClubById, getGoalsOfPlayer, getMatchsOfClub } from '../../selectors';

const PlayerDetail = () => {
  const { id } = useParams();
  const players = useSelector((state) => state.player.players);
  const clubs = useSelector((state) => state.club.clubs);
  const matchs = useSelector((state) => state.match.matchs);
  const player = players.find((p) => Number(p.id) === Number(id));

  if (!player) return <p>Player not found</p>;

  // step5_3_a
  const played = getMatchsOfClub(matchs, player.clubId);
  const goals = getGoalsOfPlayer(matchs, player.id);

  // step5_3_b / step5_3_d
  const club = getClubById(clubs, player.clubId);

  return (
    <div>
      <h1>{player.name}</h1>
      <p>Position: {player.position}</p>
      <p>Number: {player.number}</p>
      {/* step5_3_e */}
      <p>Club: {club?.name || 'Unknown'}</p>
      <div className="stats">
        <div className="stat">
          <strong>{played.length}</strong>Matchs played
        </div>
        <div className="stat">
          <strong>{goals}</strong>Goals
        </div>
      </div>
      <Link className="btn secondary" to="/players">
        Back
      </Link>
    </div>
  );
};

export default PlayerDetail;
