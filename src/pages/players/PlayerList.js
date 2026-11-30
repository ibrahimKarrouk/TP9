// step5_4
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import PlayerCard from '../../components/PlayerCard';

const PlayerList = () => {
  const players = useSelector((state) => state.player.players);

  // step9

  return (
    <div>
      <h1>Players ({players.length})</h1>
      <div className="toolbar">
        <Link className="btn" to="/addplayer">
          Add player
        </Link>
      </div>
      <div className="grid">
        {players.map((p) => (
          <PlayerCard key={p.id} player={p} />
        ))}
      </div>
    </div>
  );
};

export default PlayerList;
