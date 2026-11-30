// step6_3
import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { getClubById } from '../../selectors';

const MatchDetail = () => {
  const { id } = useParams();
  const matchs = useSelector((state) => state.match.matchs);
  const clubs = useSelector((state) => state.club.clubs);

  const match = matchs.find((m) => m.id === Number(id));
  if (!match) return <p>Match not found</p>;

  const home = getClubById(clubs, match.homeClubId);
  const away = getClubById(clubs, match.awayClubId);

  // step6_3_a
  let winner = '-';
  if (match.status === 'Finished') {
    winner = match.homeScore > match.awayScore ? home.name : away.name;
  }

  // step6_3_b
  // const league = getLeagueById(leagues, mat

  // step6_3_c

  // step6_3_d

  // step6_3_e

  // step6_3_g / step6_3_h

  return (
    <div>
      <h1>{home.name} vs {away.name}</h1>
      <p>Winner: {winner}</p>
      <p>Status: {match.status}</p>
      <p>Score: {match.homeScore} - {match.awayScore}</p>
      <Link className="btn secondary" to="/matchs">
        Back
      </Link>
    </div>
  );
};

export default MatchDetail;
