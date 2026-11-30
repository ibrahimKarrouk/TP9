// step3_4_c
import React from 'react';
import { Link } from 'react-router-dom';

const LeagueCard = ({ league }) => (
  <div className="card">
    <h3>{league.name}</h3>
    <p>Country: {league.country}</p>
    <p>Season: {league.season}</p>
    <Link className="btn" to={`/leagues/${league.id}/edit`}>
      Edit
    </Link>
    <Link className="btn secondary" to={`/leagues/${league.id}`}>
      Details
    </Link>
  </div>
);

export default LeagueCard;
