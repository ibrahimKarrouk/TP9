// step5_4_c
import React from 'react';
import { Link } from 'react-router-dom';

const PlayerCard = ({ player }) => (
  <div className="card">
    {player.photo ? (
      <img src={player.photo} alt={player.name} width="60" />
    ) : (
      <div className="avatar">{player.name[0]}</div>
    )}
    <h3>{player.name}</h3>
    <p>Number: {player.number}</p>
    <Link className="btn" to={`/players/${player.id}/edit`}>
      Edit
    </Link>
    <Link className="btn secondary" to={`/players/${player.id}`}>
      Details
    </Link>
  </div>
);

export default PlayerCard;
