// step6_4_c
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getClubById } from '../selectors';

const MatchCard = ({ match }) => {
  const clubs = useSelector((state) => state.club.clubs);
  const home = getClubById(clubs, match.homeClubId);
  const away = getClubById(clubs, match.awayClubId);

  return (
    <div className="card">
      <h3>{home?.name} vs {away?.name}</h3>
      <p>Status: {match.status}</p>
      {match.status === 'Finished' && (
        <p>
          Result: {match.homeScore} - {match.awayScore}
        </p>
      )}
      <Link className="btn" to={`/matchs/${match.id}/edit`}>
        Edit
      </Link>
      <Link className="btn secondary" to={`/matchs/${match.id}`}>
        Details
      </Link>
    </div>
  );
};

export default MatchCard;
