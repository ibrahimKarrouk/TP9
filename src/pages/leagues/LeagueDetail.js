// step3_3
import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';

const LeagueDetail = () => {
  const { id } = useParams();
  const leagues = useSelector((state) => state.league.leagues);
  const league = leagues.find((l) => l.id === Number(id));

  if (!league) return <p>League not found</p>;

  return (
    <div>
      <h1>{league.name}</h1>
      <div className="stats">
        <div className="stat">
          <strong>{league.statistics.matchs}</strong>Matchs
        </div>
        <div className="stat">
          <strong>{league.statistics.clubs}</strong>Clubs
        </div>
      </div>
      <p>Country: {league.country}</p>
      <p>Season: {league.season} ({league.year})</p>
      <Link className="btn secondary" to="/leagues">
        Back
      </Link>
    </div>
  );
};

export default LeagueDetail;
