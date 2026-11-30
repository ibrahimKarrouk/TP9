// step5_3
import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';

const PlayerDetail = () => {
  const { id } = useParams();
  const players = useSelector((state) => state.player.players);
  const player = players.find((p) => p.id === id);

  if (!player) return <p>Player not found</p>;

  // step5_3_a

  // step5_3_b

  // step5_3_d

  // step5_3_e
  // const club = getClubById(clubs, play

  return (
    <div>
      <h1>{player.name}</h1>
      <p>Position: {player.position}</p>
      <p>Number: {player.number}</p>
      {/* <p>Club: {cl */}
      <Link className="btn secondary" to="/players">
        Back
      </Link>
    </div>
  );
};

export default PlayerDetail;
