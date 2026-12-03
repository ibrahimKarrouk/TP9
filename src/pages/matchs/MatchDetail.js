import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { MATCH_STATUS } from '../../data/initialData';
import {
  findById,
  getMatchWinner,
  getScorerSummary,
  getStatusBadgeClass,
  selectClubs,
  selectLeagues,
  selectMatchById,
  selectPlayers,
} from '../../selectors';

const Scorers = ({ summary }) => (
  <div className="scorers">
    {summary.length === 0
      ? 'Aucun buteur'
      : summary.map((s) => (
          <div key={s.player.id}>{s.player.name}{s.goals > 1 ? ` ×${s.goals}` : ''}</div>
        ))}
  </div>
);

const MatchDetail = () => {
  const { id } = useParams();
  const match = useSelector((state) => selectMatchById(state, Number(id)));
  const clubs = useSelector(selectClubs);
  const leagues = useSelector(selectLeagues);
  const players = useSelector(selectPlayers);

  const winner = useMemo(() => (match ? getMatchWinner(match, clubs) : null), [match, clubs]);
  const homeScorers = useMemo(() => (match ? getScorerSummary(match.homeScorers, players) : []), [match, players]);
  const awayScorers = useMemo(() => (match ? getScorerSummary(match.awayScorers, players) : []), [match, players]);

  if (!match) {
    return (
      <div>
        <div className="empty-state">Match introuvable</div>
        <p><Link className="btn btn-light" to="/matchs">Retour</Link></p>
      </div>
    );
  }

  const home = findById(clubs, match.homeClubId);
  const away = findById(clubs, match.awayClubId);
  const league = findById(leagues, match.leagueId);
  const upcoming = match.status === MATCH_STATUS.UPCOMING;

  // an upcoming match shows duration 0, score 0 and no scorers
  const duration = upcoming ? 0 : match.duration;
  const homeScore = upcoming || match.homeScore === null ? 0 : match.homeScore;
  const awayScore = upcoming || match.awayScore === null ? 0 : match.awayScore;

  let banner = 'Match pas encore terminé';
  if (winner.type === 'draw') banner = 'Match nul';
  if (winner.type === 'home' || winner.type === 'away') banner = `Club gagnant : ${winner.club ? winner.club.name : '?'}`;

  return (
    <div>
      <div className="page-header">
        <h1>{home ? home.name : '?'} vs {away ? away.name : '?'}</h1>
        <Link className="btn btn-light" to="/matchs">Retour aux matchs</Link>
      </div>

      <div className="winner-banner">{banner}</div>

      <div className="detail-card">
        <div className="score-board">
          <div>
            <div className="team">{home ? home.name : '?'}</div>
            <div className="muted">À domicile</div>
            <Scorers summary={upcoming ? [] : homeScorers} />
          </div>
          <div className="score">{homeScore} - {awayScore}</div>
          <div>
            <div className="team">{away ? away.name : '?'}</div>
            <div className="muted">À l'extérieur</div>
            <Scorers summary={upcoming ? [] : awayScorers} />
          </div>
        </div>
      </div>

      <div className="detail-card">
        <table className="info-table">
          <tbody>
            <tr><td>Championnat</td><td>{league ? <Link to={`/leagues/${league.id}`}>{league.name}</Link> : '-'}</td></tr>
            <tr><td>Pays</td><td>{league ? league.country : '-'}</td></tr>
            <tr><td>Date</td><td>{match.date} à {match.time}</td></tr>
            <tr><td>Durée jouée</td><td>{duration} min</td></tr>
            <tr><td>Statut</td><td><span className={`badge ${getStatusBadgeClass(match.status)}`}>{match.status}</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MatchDetail;
