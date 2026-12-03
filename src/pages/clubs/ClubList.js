import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ClubCard from '../../components/ClubCard';
import { filterAndSortClubs, selectClubs, selectLeagues, selectPlayers } from '../../selectors';

const defaultFilters = { search: '', leagueId: '', minPlayers: '0', order: 'name-asc' };

const ClubList = () => {
  const clubs = useSelector(selectClubs);
  const leagues = useSelector(selectLeagues);
  const players = useSelector(selectPlayers);
  const [filters, setFilters] = useState(defaultFilters);

  const visible = useMemo(() => filterAndSortClubs(clubs, players, filters), [clubs, players, filters]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  return (
    <div>
      <div className="page-header">
        <h1>Clubs <span className="count-pill">{clubs.length}</span></h1>
        <Link className="btn" to="/addclub">Ajouter un club</Link>
      </div>

      <div className="filter-bar">
        <label>Recherche
          <input name="search" placeholder="Nom du club" value={filters.search} onChange={handleChange} />
        </label>
        <label>Championnat
          <select name="leagueId" value={filters.leagueId} onChange={handleChange}>
            <option value="">Tous</option>
            {leagues.map((league) => <option key={league.id} value={league.id}>{league.name}</option>)}
          </select>
        </label>
        <label>Nombre de joueurs minimum
          <input name="minPlayers" type="number" min="0" value={filters.minPlayers} onChange={handleChange} />
        </label>
        <label>Trier par
          <select name="order" value={filters.order} onChange={handleChange}>
            <option value="name-asc">Nom A-Z</option>
            <option value="name-desc">Nom Z-A</option>
            <option value="players-desc">Joueurs (plus nombreux d'abord)</option>
            <option value="players-asc">Joueurs (moins nombreux d'abord)</option>
          </select>
        </label>
        <button type="button" className="btn btn-light" onClick={() => setFilters(defaultFilters)}>Réinitialiser</button>
      </div>

      <p className="muted">{visible.length} résultat(s) sur {clubs.length}</p>
      {visible.length === 0 ? (
        <div className="empty-state">{clubs.length === 0 ? 'Aucun club' : 'Aucun résultat'}</div>
      ) : (
        <div className="card-grid">
          {visible.map((club) => <ClubCard key={club.id} club={club} />)}
        </div>
      )}
    </div>
  );
};

export default ClubList;
