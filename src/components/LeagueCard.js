import React from 'react';
import { Link } from 'react-router-dom';
import { LEAGUE_STATUS } from '../data/initialData';

const LeagueCard = ({ league }) => (
  <div className="card">
    <span className={`badge ${league.status === LEAGUE_STATUS.ACTIVE ? 'badge-green' : 'badge-red'}`}>
      {league.status}
    </span>
    <h3>{league.name}</h3>
    <p>Pays : {league.country}</p>
    <p>Saison : {league.season}</p>
    <div className="card-actions">
      <Link className="btn btn-outline" to={`/leagues/${league.id}/edit`}>Modifier</Link>
      <Link className="btn" to={`/leagues/${league.id}`}>Détails</Link>
    </div>
  </div>
);

export default LeagueCard;
