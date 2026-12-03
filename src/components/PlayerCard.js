import React from 'react';
import { Link } from 'react-router-dom';
import { getInitials } from '../selectors';

const PlayerCard = ({ player }) => (
  <div className="card">
    <div className="avatar">
      {player.photo ? <img src={player.photo} alt={player.name} /> : getInitials(player.name)}
    </div>
    <h3>{player.name}</h3>
    <p>Numéro : #{player.number}</p>
    <div className="card-actions">
      <Link className="btn btn-outline" to={`/players/${player.id}/edit`}>Modifier</Link>
      <Link className="btn" to={`/players/${player.id}`}>Détail</Link>
    </div>
  </div>
);

export default PlayerCard;
