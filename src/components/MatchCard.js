import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { MATCH_STATUS } from '../data/initialData';
import { findById, getStatusBadgeClass, selectClubs } from '../selectors';

const MatchCard = ({ match }) => {
  const clubs = useSelector(selectClubs);
  const home = findById(clubs, match.homeClubId);
  const away = findById(clubs, match.awayClubId);
  const homeName = home ? home.name : '?';
  const awayName = away ? away.name : '?';

  return (
    <div className="card">
      <span className={`badge ${getStatusBadgeClass(match.status)}`}>{match.status}</span>
      <h3>{homeName} vs {awayName}</h3>
      <p>À domicile : {homeName}</p>
      <p>{match.date} à {match.time}</p>
      {match.status === MATCH_STATUS.FINISHED && (
        <p><strong>Résultat : {match.homeScore} - {match.awayScore}</strong></p>
      )}
      <div className="card-actions">
        <Link className="btn btn-outline" to={`/matchs/${match.id}/edit`}>Modifier</Link>
        <Link className="btn" to={`/matchs/${match.id}`}>Détail</Link>
      </div>
    </div>
  );
};

export default MatchCard;
