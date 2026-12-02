// step1_8
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLeagues } from '../actions/leagueActions';
import MatchCard from '../components/MatchCard';

const Home = () => {
  const dispatch = useDispatch();
  const { leagues, clubs, players, matchs } = useSelector((state) => ({
    leagues: state.league.leagues,
    clubs: state.club.clubs,
    players: state.player.players,
    matchs: state.match.matchs,
  }));

  // step2_b
  useEffect(() => {
    dispatch(fetchLeagues());
  }, []);

  const upcoming = matchs.filter((m) => m.status === 'Upcoming');

  const nextFive = upcoming
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
    .slice(0, 5);

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="stats">
        <div className="stat">
          <strong>{leagues.length}</strong>Leagues
        </div>
        <div className="stat">
          <strong>{clubs.length}</strong>Clubs
        </div>
        <div className="stat">
          <strong>{upcoming.length}</strong>Upcoming matchs
        </div>
        <div className="stat">
          <strong>{players.length}</strong>Players
        </div>
      </div>
      <h2>Next 5 matchs</h2>
      <div className="grid">
        {nextFive.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
    </div>
  );
};

export default Home;
