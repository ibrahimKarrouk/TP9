// step3_4 / step9
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import LeagueCard from '../../components/LeagueCard';

const LeagueList = () => {
  const leagues = useSelector((state) => state.league.leagues);
  const [search, setSearch] = useState('');
  const [order, setOrder] = useState('asc');

  const filtered = leagues
    .filter((l) => l.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (order === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  return (
    <div>
      <h1>Leagues ({leagues.length})</h1>
      <div className="toolbar">
        <Link className="btn" to="/addLeague">
          Add league
        </Link>
        <input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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
        {filtered.map((l) => (
          <LeagueCard key={l.id} league={l} />
        ))}
      </div>
    </div>
  );
};

export default LeagueList;
