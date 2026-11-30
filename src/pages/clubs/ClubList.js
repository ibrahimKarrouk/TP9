// step4_4 / step9
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import ClubCard from '../../components/ClubCard';
import { getPlayersOfClub } from '../../selectors';

const ClubList = () => {
  const clubs = useSelector((state) => state.club.clubs);
  const leagues = useSelector((state) => state.league.leagues);
  // step4_filter_b
  const players = useSelector((state) => state.player.players);
  const [minPlayers, setMinPlayers] = useState(0);
  const [leagueFilter, setLeagueFilter] = useState('');
  const [order, setOrder] = useState('asc');

  let list = [...clubs];
  if (leagueFilter) {
    list = list.filter((c) => Number(c.leagueId) === Number(leagueFilter));
  }
  list = list.filter((c) => getPlayersOfClub(players, c.id).length >= minPlayers);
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
        <input
          type="number"
          min="0"
          placeholder="Min players"
          value={minPlayers}
          onChange={(e) => setMinPlayers(Number(e.target.value) || 0)}
        />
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
