import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { LEAGUE_STATUS } from '../../data/initialData';
import { getLeagueStats, selectClubs, selectLeagueById, selectMatchs } from '../../selectors';

const LeagueDetail = () => {
  const { id } = useParams();
  const leagueId = Number(id);
  const league = useSelector((state) => selectLeagueById(state, leagueId));
  const clubs = useSelector(selectClubs);
  const matchs = useSelector(selectMatchs);

  const stats = useMemo(() => getLeagueStats(clubs, matchs, leagueId), [clubs, matchs, leagueId]);

  if (!league) {
    return (
      <div>
        <div className="empty-state">Championnat introuvable</div>
        <p><Link className="btn btn-light" to="/leagues">Retour</Link></p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>{league.name}</h1>
        <Link className="btn btn-light" to="/leagues">Retour aux championnats</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><div className="value">{stats.matchs}</div><div className="label">Matchs</div></div>
        <div className="stat-card"><div className="value">{stats.clubs}</div><div className="label">Clubs</div></div>
      </div>

      <div className="detail-card">
        <table className="info-table">
          <tbody>
            <tr><td>Nom du championnat</td><td>{league.name}</td></tr>
            <tr><td>Pays</td><td>{league.country}</td></tr>
            <tr><td>Saison</td><td>{league.season} ({league.year})</td></tr>
            <tr>
              <td>Statut</td>
              <td><span className={`badge ${league.status === LEAGUE_STATUS.ACTIVE ? 'badge-green' : 'badge-red'}`}>{league.status}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeagueDetail;
