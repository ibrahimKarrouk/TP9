import React from 'react';
import { Link } from 'react-router-dom';
import { getInitials } from '../selectors';

const ClubCard = ({ club }) => (
  <div className="card">
    <div className="avatar">
      {club.logo ? <img src={club.logo} alt={club.name} /> : getInitials(club.name)}
    </div>
    <h3>{club.name}</h3>
    <div className="card-actions">
      <Link className="btn btn-outline" to={`/clubs/${club.id}/edit`}>Modifier</Link>
      <Link className="btn" to={`/clubs/${club.id}`}>Détail</Link>
    </div>
  </div>
);

export default ClubCard;
