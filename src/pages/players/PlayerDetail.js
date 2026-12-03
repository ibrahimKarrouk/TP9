import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { findById, getInitials, getPlayerStats, selectClubs, selectMatchs, selectPlayerById } from '../../selectors';

const PlayerDetail = () => {
  const { id } = useParams();
  const player = useSelector((state) => selectPlayerById(state, Number(id)));
  const clubs = useSelector(selectClubs);
  const matchs = useSelector(selectMatchs);

  const stats = useMemo(() => (player ? getPlayerStats(player, matchs) : { played: 0, goals: 0 }), [player, matchs]);

  if (!player) {
    return (
      <div>
        <div className="empty-state">Joueur introuvable</div>
        <p><Link className="btn btn-light" to="/players">Retour</Link></p>
      </div>
    );
  }

  const club = findById(clubs, player.clubId);

  return (
    <div>
      <div className="page-header">
        <h1>{player.name}</h1>
        <Link className="btn btn-light" to="/players">Retour aux joueurs</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><div className="value">{stats.played}</div><div className="label">Matchs joués</div></div>
        <div className="stat-card"><div className="value">{stats.goals}</div><div className="label">Buts</div></div>
      </div>

      <div className="detail-card">
        <div className="detail-top">
          <div className="avatar">
            {player.photo ? <img src={player.photo} alt={player.name} /> : getInitials(player.name)}
          </div>
          <table className="info-table" style={{ flex: 1 }}>
            <tbody>
              <tr><td>Nom</td><td>{player.name}</td></tr>
              <tr><td>Pays d'origine</td><td>{player.country || '-'}</td></tr>
              <tr><td>Club</td><td>{club ? <Link to={`/clubs/${club.id}`}>{club.name}</Link> : '-'}</td></tr>
              <tr><td>Poste</td><td>{player.position}</td></tr>
              <tr><td>Numéro</td><td>#{player.number}</td></tr>
              <tr><td>Âge</td><td>{player.age} ans</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PlayerDetail;
