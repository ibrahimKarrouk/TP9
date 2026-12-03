import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PlayerCard from '../../components/PlayerCard';
import { POSITIONS } from '../../data/initialData';
import { filterAndSortPlayers, selectClubs, selectPlayers } from '../../selectors';

const defaultFilters = { search: '', position: '', clubId: '', order: 'name-asc' };

const PlayerList = () => {
  const players = useSelector(selectPlayers);
  const clubs = useSelector(selectClubs);
  const [filters, setFilters] = useState(defaultFilters);

  const visible = useMemo(() => filterAndSortPlayers(players, filters), [players, filters]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  return (
    <div>
      <div className="page-header">
        <h1>Joueurs <span className="count-pill">{players.length}</span></h1>
        <Link className="btn" to="/addplayer">Ajouter un joueur</Link>
      </div>

      <div className="filter-bar">
        <label>Recherche
          <input name="search" placeholder="Nom du joueur" value={filters.search} onChange={handleChange} />
        </label>
        <label>Poste
          <select name="position" value={filters.position} onChange={handleChange}>
            <option value="">Tous</option>
            {POSITIONS.map((position) => <option key={position} value={position}>{position}</option>)}
          </select>
        </label>
        <label>Club
          <select name="clubId" value={filters.clubId} onChange={handleChange}>
            <option value="">Tous</option>
            {clubs.map((club) => <option key={club.id} value={club.id}>{club.name}</option>)}
          </select>
        </label>
        <label>Trier par
          <select name="order" value={filters.order} onChange={handleChange}>
            <option value="name-asc">Nom A-Z</option>
            <option value="name-desc">Nom Z-A</option>
            <option value="age-asc">Âge (croissant)</option>
            <option value="age-desc">Âge (décroissant)</option>
            <option value="number-asc">Numéro de maillot</option>
          </select>
        </label>
        <button type="button" className="btn btn-light" onClick={() => setFilters(defaultFilters)}>Réinitialiser</button>
      </div>

      <p className="muted">{visible.length} résultat(s) sur {players.length}</p>
      {visible.length === 0 ? (
        <div className="empty-state">{players.length === 0 ? 'Aucun joueur' : 'Aucun résultat'}</div>
      ) : (
        <div className="card-grid">
          {visible.map((player) => <PlayerCard key={player.id} player={player} />)}
        </div>
      )}
    </div>
  );
};

export default PlayerList;
