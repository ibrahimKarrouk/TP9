// step4_4_c
import React from 'react';
import { Link } from 'react-router-dom';

const ClubCard = ({ club }) => (
  <div className="card">
    {club.logo ? (
      <img src={club.logo} alt={club.name} width="60" />
    ) : (
      <div className="avatar">{club.name[0]}</div>
    )}
    <h3>{club.name}</h3>
    <Link className="btn" to={`/clubs/${club.id}/edit`}>
      Edit
    </Link>
    <Link className="btn secondary" to={`/clubs/${club.id}`}>
      Details
    </Link>
  </div>
);

export default ClubCard;
