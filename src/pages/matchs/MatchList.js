// step6_4 / step9
import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import MatchCard from '../../components/MatchCard';

const MatchList = () => {
  const matchs = useSelector((state) => state.match.matchs);

  return (
    <div>
      <h1>Matchs ({matchs.length})</h1>
      <div className="toolbar">
        <Link className="btn" to="/addMatch">
          Add match
        </Link>
      </div>
      <div className="grid">
        {matchs.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
    </div>
  );
};

export default MatchList;
