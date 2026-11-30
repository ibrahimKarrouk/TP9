// step6_3
import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { getClubById, getLeagueById, getPlayerById } from '../../selectors';

const MatchDetail = () => {
  const { id } = useParams();
  const matchs = useSelector((state) => state.match.matchs);
  const clubs = useSelector((state) => state.club.clubs);
  const leagues = useSelector((state) => state.league.leagues);
  const players = useSelector((state) => state.player.players);

  const match = matchs.find((m) => Number(m.id) === Number(id));
  if (!match) return <p>Match not found</p>;

  const home = getClubById(clubs, match.homeClubId);
  const away = getClubById(clubs, match.awayClubId);

  // step6_3_a
  let winner = '-';
  if (match.status === 'Finished') {
    winner =
      match.homeScore > match.awayScore
        ? home?.name
        : match.awayScore > match.homeScore
        ? away?.name
        : 'Draw';
  }

  // step6_3_b
  const league = getLeagueById(leagues, match.leagueId);

  // step6_3_c / step6_3_d
  const scorers = match.scorers || [];

  return (
    <div>
      <h1>{home?.name} vs {away?.name}</h1>
      <p>League: {league?.name || 'Unknown'}</p>
      <p>Date: {match.date}</p>
      <p>Winner: {winner}</p>
      <p>Status: {match.status}</p>
      <p>Score: {match.homeScore} - {match.awayScore}</p>
      {/* step6_3_e */}
      <p>Duration: {match.duration ? `${match.duration} min` : '-'}</p>

      {/* step6_3_g / step6_3_h */}
      <h2>Scorers</h2>
      {scorers.length === 0 ? (
        <p>No scorers recorded</p>
      ) : (
        <ul>
          {scorers.map((scorer, index) => (
            <li key={index}>
              {getPlayerById(players, scorer.playerId)?.name || 'Unknown'} - {scorer.goals} goal
              {scorer.goals > 1 ? 's' : ''}
            </li>
          ))}
        </ul>
      )}
      <Link className="btn secondary" to="/matchs">
        Back
      </Link>
    </div>
  );
};

export default MatchDetail;
