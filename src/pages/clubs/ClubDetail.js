import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PlayerCard from '../../components/PlayerCard';
import {
  filterAndSortPlayers,
  findById,
  getClubStats,
  getInitials,
  getPlayersOfClub,
  selectClubById,
  selectLeagues,
  selectMatchs,
  selectPlayers,
} from '../../selectors';

const ClubDetail = () => {
  const { id } = useParams();
  const clubId = Number(id);
  const club = useSelector((state) => selectClubById(state, clubId));
  const leagues = useSelector(selectLeagues);
  const players = useSelector(selectPlayers);
  const matchs = useSelector(selectMatchs);
  const [search, setSearch] = useState('');
  const [order, setOrder] = useState('number-asc');

  const stats = useMemo(() => getClubStats(players, matchs, clubId), [players, matchs, clubId]);
  const clubPlayers = useMemo(() => getPlayersOfClub(players, clubId), [players, clubId]);
  const visiblePlayers = useMemo(
    () => filterAndSortPlayers(clubPlayers, { search, order }),
    [clubPlayers, search, order]
  );

  if (!club) {
    return (
      <div>
        <div className="empty-state">Club introuvable</div>
        <p><Link className="btn btn-light" to="/clubs">Retour</Link></p>
      </div>
    );
  }

  const league = findById(leagues, club.leagueId);

  return (
    <div>
      <div className="page-header">
        <h1>{club.name}</h1>
        <Link className="btn btn-light" to="/clubs">Retour aux clubs</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><div className="value">{stats.players}</div><div className="label">Joueurs</div></div>
        <div className="stat-card"><div className="value">{stats.played}</div><div className="label">Matchs joués</div></div>
        <div className="stat-card"><div className="value">{stats.won}</div><div className="label">Matchs gagnés</div></div>
      </div>

      <div className="detail-card">
        <div className="detail-top">
          <div className="avatar">
            {club.logo ? <img src={club.logo} alt={club.name} /> : getInitials(club.name)}
          </div>
          <div>
            <h2>{club.name}{club.abbreviation ? ` (${club.abbreviation})` : ''}</h2>
            <p className="muted">Pays : {club.country}</p>
            <p className="muted">Ville : {club.city || '-'}</p>
            <p className="muted">
              Championnat : {league ? <Link to={`/leagues/${league.id}`}>{league.name}</Link> : '-'}
            </p>
          </div>
        </div>
      </div>

      <h2>Joueurs du club</h2>
      {clubPlayers.length > 0 && (
        <div className="filter-bar">
          <label>Recherche
            <input placeholder="Nom du joueur" value={search} onChange={(e) => setSearch(e.target.value)} />
          </label>
          <label>Trier par
            <select value={order} onChange={(e) => setOrder(e.target.value)}>
              <option value="number-asc">Numéro</option>
              <option value="name-asc">Nom A-Z</option>
            </select>
          </label>
        </div>
      )}
      {visiblePlayers.length === 0 ? (
        <div className="empty-state">{clubPlayers.length === 0 ? 'Ce club n\'a aucun joueur' : 'Aucun résultat'}</div>
      ) : (
        <div className="card-grid">
          {visiblePlayers.map((player) => <PlayerCard key={player.id} player={player} />)}
        </div>
      )}
    </div>
  );
};

export default ClubDetail;
