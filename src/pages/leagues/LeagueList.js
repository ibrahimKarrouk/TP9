import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LeagueCard from '../../components/LeagueCard';
import { LEAGUE_STATUS } from '../../data/initialData';
import { filterAndSortLeagues, selectLeagues, selectLeaguesError, selectLeaguesLoading } from '../../selectors';

const defaultFilters = { search: '', status: '', order: 'name-asc' };

const LeagueList = () => {
  const leagues = useSelector(selectLeagues);
  const loading = useSelector(selectLeaguesLoading);
  const error = useSelector(selectLeaguesError);
  const [filters, setFilters] = useState(defaultFilters);

  const visible = useMemo(() => filterAndSortLeagues(leagues, filters), [leagues, filters]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  return (
    <div>
      <div className="page-header">
        <h1>Championnats <span className="count-pill">{leagues.length}</span></h1>
        <Link className="btn" to="/addLeague">Ajouter un championnat</Link>
      </div>

      {loading && <p className="loading">Chargement des championnats depuis l'API...</p>}
      {error && (
        <div className="alert alert-error">
          Impossible de charger les championnats depuis l'API ({error}). Les données locales sont utilisées.
        </div>
      )}

      <div className="filter-bar">
        <label>Recherche
          <input name="search" placeholder="Nom ou pays" value={filters.search} onChange={handleChange} />
        </label>
        <label>Statut
          <select name="status" value={filters.status} onChange={handleChange}>
            <option value="">Tous</option>
            <option value={LEAGUE_STATUS.ACTIVE}>{LEAGUE_STATUS.ACTIVE}</option>
            <option value={LEAGUE_STATUS.SUSPENDED}>{LEAGUE_STATUS.SUSPENDED}</option>
          </select>
        </label>
        <label>Trier par
          <select name="order" value={filters.order} onChange={handleChange}>
            <option value="name-asc">Nom A-Z</option>
            <option value="name-desc">Nom Z-A</option>
            <option value="year-desc">Année (récente d'abord)</option>
            <option value="year-asc">Année (ancienne d'abord)</option>
          </select>
        </label>
        <button type="button" className="btn btn-light" onClick={() => setFilters(defaultFilters)}>Réinitialiser</button>
      </div>

      <p className="muted">{visible.length} résultat(s) sur {leagues.length}</p>
      {visible.length === 0 ? (
        <div className="empty-state">{leagues.length === 0 ? 'Aucun championnat' : 'Aucun résultat'}</div>
      ) : (
        <div className="card-grid">
          {visible.map((league) => <LeagueCard key={league.id} league={league} />)}
        </div>
      )}
    </div>
  );
};

export default LeagueList;
