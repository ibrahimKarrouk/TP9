// step4_4 / step9
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import ClubCard from '../../components/ClubCard';

const ClubList = () => {
  const clubs = useSelector((state) => state.club.clubs);
  const leagues = useSelector((state) => state.league.leagues);
  const [leagueFilter, setLeagueFilter] = useState('');
  const [order, setOrder] = useState('asc');

  // step4_filter_b
  // const [minPlayers, setMinPlayers] = useState(0);
  // const players = useSelector((state) => state.pla

  let list = clubs;
  if (leagueFilter) {
    list = list.filter((c) => c.leagueId === Number(leagueFilter));
  }
  list.sort((a, b) => (order === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  return (
    <div>
      <h1>Clubs ({clubs.length})</h1>
      <div className="toolbar">
        <Link className="btn" to="/addclub">
          Add club
        </Link>
        <select
          value={leagueFilter}
          onChange={(e) => setLeagueFilter(e.target.value)}
        >
          <option value="">All leagues</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
        <select
          value={order}
          onChange={(e) => setOrder(e.target.value)}
        >
          <option value="asc">Name A-Z</option>
          <option value="desc">Name Z-A</option>
        </select>
      </div>
      <div className="grid">
        {list.map((c) => (
          <ClubCard key={c.id} club={c} />
        ))}
      </div>
    </div>
  );
};

export default ClubList;
