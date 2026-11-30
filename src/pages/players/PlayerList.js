// step5_4
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import PlayerCard from '../../components/PlayerCard';

const PlayerList = () => {
  const players = useSelector((state) => state.player.players);
  // step9
  const [search, setSearch] = useState('');
  const [order, setOrder] = useState('asc');

  const list = [...players]
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (order === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  return (
    <div>
      <h1>Players ({players.length})</h1>
      <div className="toolbar">
        <Link className="btn" to="/addplayer">
          Add player
        </Link>
        <input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="asc">Name A-Z</option>
          <option value="desc">Name Z-A</option>
        </select>
      </div>
      <div className="grid">
        {list.map((p) => (
          <PlayerCard key={p.id} player={p} />
        ))}
      </div>
    </div>
  );
};

export default PlayerList;
