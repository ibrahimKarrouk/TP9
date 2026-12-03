import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  findById,
  getStatusBadgeClass,
  getUpcomingMatchs,
  selectClubs,
  selectLeagues,
  selectMatchs,
  selectPlayers,
} from '../selectors';

const Home = () => {
  const leagues = useSelector(selectLeagues);
  const clubs = useSelector(selectClubs);
  const players = useSelector(selectPlayers);
  const matchs = useSelector(selectMatchs);

  const upcoming = useMemo(() => getUpcomingMatchs(matchs), [matchs]);
  const nextFive = upcoming.slice(0, 5);

  const clubName = (id) => {
    const club = findById(clubs, id);
    return club ? club.name : '?';
  };

  return (
    <div>
      <div className="page-header">
        <h1>Tableau de bord</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><div className="value">{leagues.length}</div><div className="label">Championnats</div></div>
        <div className="stat-card"><div className="value">{clubs.length}</div><div className="label">Clubs</div></div>
        <div className="stat-card"><div className="value">{upcoming.length}</div><div className="label">Matchs à venir</div></div>
        <div className="stat-card"><div className="value">{players.length}</div><div className="label">Joueurs</div></div>
      </div>

      <h2>5 prochains matchs</h2>
      {nextFive.length === 0 ? (
        <div className="empty-state">Aucun match à venir</div>
      ) : (
        nextFive.map((match) => (
          <Link key={match.id} className="match-row" to={`/matchs/${match.id}`}>
            <span><strong>{clubName(match.homeClubId)}</strong> vs <strong>{clubName(match.awayClubId)}</strong></span>
            <span className="muted">{match.date} à {match.time}</span>
            <span className={`badge ${getStatusBadgeClass(match.status)}`}>{match.status}</span>
          </Link>
        ))
      )}
    </div>
  );
};

export default Home;
