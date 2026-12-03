import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateMatch } from '../../actions/matchActions';
import { MATCH_STATUS } from '../../data/initialData';
import { findById, getPlayersOfClub, selectClubs, selectLeagues, selectMatchById, selectPlayers } from '../../selectors';

const MAX_GOALS = 30;
const MAX_DURATION = 150;

const toText = (value) => (value === null || value === undefined ? '' : String(value));

// number of goals written in a score input (0 when the text is not a valid number)
const goalsOf = (scoreText) => {
  if (!/^\d+$/.test(scoreText)) return 0;
  return Math.min(Number(scoreText), MAX_GOALS);
};

// makes a scorers list exactly `count` long: cut the extra entries or add empty ones
const resize = (list, count) => {
  const next = list.slice(0, count);
  while (next.length < count) next.push('');
  return next;
};

const EditMatchForm = ({ match }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const clubs = useSelector(selectClubs);
  const leagues = useSelector(selectLeagues);
  const players = useSelector(selectPlayers);

  // number of goals never comes from a separate value: it is derived from the scores
  const [values, setValues] = useState({
    date: match.date,
    time: match.time,
    status: match.status,
    homeScore: toText(match.homeScore),
    awayScore: toText(match.awayScore),
    duration: toText(match.duration),
    homeScorers: match.homeScorers.map(String),
    awayScorers: match.awayScorers.map(String),
  });
  const [errors, setErrors] = useState({});

  const home = findById(clubs, match.homeClubId);
  const away = findById(clubs, match.awayClubId);
  const league = findById(leagues, match.leagueId);
  const homePlayers = useMemo(() => getPlayersOfClub(players, match.homeClubId), [players, match.homeClubId]);
  const awayPlayers = useMemo(() => getPlayersOfClub(players, match.awayClubId), [players, match.awayClubId]);

  const isUpcoming = values.status === MATCH_STATUS.UPCOMING;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleStatusChange = (e) => {
    const status = e.target.value;
    setValues((current) => {
      if (status === MATCH_STATUS.UPCOMING) {
        return { ...current, status, homeScore: '', awayScore: '', duration: '0', homeScorers: [], awayScorers: [] };
      }
      if (current.status === MATCH_STATUS.UPCOMING) {
        return { ...current, status, homeScore: '0', awayScore: '0', duration: '0', homeScorers: [], awayScorers: [] };
      }
      return { ...current, status };
    });
  };

  const handleScoreChange = (side, value) => {
    const scoreKey = side === 'home' ? 'homeScore' : 'awayScore';
    const scorersKey = side === 'home' ? 'homeScorers' : 'awayScorers';
    setValues((current) => ({
      ...current,
      [scoreKey]: value,
      [scorersKey]: resize(current[scorersKey], goalsOf(value)),
    }));
  };

  const handleScorerChange = (side, index, value) => {
    const scorersKey = side === 'home' ? 'homeScorers' : 'awayScorers';
    setValues((current) => ({
      ...current,
      [scorersKey]: current[scorersKey].map((scorer, i) => (i === index ? value : scorer)),
    }));
  };

  const validate = () => {
    const found = {};
    if (!values.date) found.date = 'La date est obligatoire';
    if (!values.time) found.time = "L'heure est obligatoire";
    if (isUpcoming) return found;

    if (!/^\d+$/.test(values.homeScore)) found.homeScore = 'Score invalide (nombre entier, 0 ou plus)';
    if (!/^\d+$/.test(values.awayScore)) found.awayScore = 'Score invalide (nombre entier, 0 ou plus)';
    if (Number(values.homeScore) > MAX_GOALS) found.homeScore = `Maximum ${MAX_GOALS} buts`;
    if (Number(values.awayScore) > MAX_GOALS) found.awayScore = `Maximum ${MAX_GOALS} buts`;

    const duration = Number(values.duration);
    if (!/^\d+$/.test(values.duration) || duration > MAX_DURATION) {
      found.duration = `La durée doit être un nombre de minutes entre 0 et ${MAX_DURATION}`;
    } else if (values.status === MATCH_STATUS.FINISHED && duration < 1) {
      found.duration = 'Un match terminé a une durée supérieure à 0';
    }

    if (!found.homeScore) {
      if (goalsOf(values.homeScore) > 0 && homePlayers.length === 0) {
        found.homeScorers = `${home ? home.name : 'Le club à domicile'} n'a aucun joueur : impossible d'enregistrer des buteurs`;
      } else if (values.homeScorers.some((scorer) => scorer === '')) {
        found.homeScorers = 'Choisissez un buteur pour chaque but';
      }
    }
    if (!found.awayScore) {
      if (goalsOf(values.awayScore) > 0 && awayPlayers.length === 0) {
        found.awayScorers = `${away ? away.name : 'Le club extérieur'} n'a aucun joueur : impossible d'enregistrer des buteurs`;
      } else if (values.awayScorers.some((scorer) => scorer === '')) {
        found.awayScorers = 'Choisissez un buteur pour chaque but';
      }
    }
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    dispatch(
      updateMatch({
        ...match,
        date: values.date,
        time: values.time,
        status: values.status,
        homeScore: isUpcoming ? null : Number(values.homeScore),
        awayScore: isUpcoming ? null : Number(values.awayScore),
        duration: isUpcoming ? 0 : Number(values.duration),
        homeScorers: isUpcoming ? [] : values.homeScorers.map(Number),
        awayScorers: isUpcoming ? [] : values.awayScorers.map(Number),
      })
    );
    navigate('/matchs');
  };

  const renderScorers = (side, scorers, options, error) => (
    <>
      {scorers.map((scorer, index) => (
        <div className="form-group" key={`${side}-${index}`}>
          <label htmlFor={`${side}-scorer-${index}`}>But {index + 1}</label>
          <select
            id={`${side}-scorer-${index}`}
            value={scorer}
            onChange={(e) => handleScorerChange(side, index, e.target.value)}
          >
            <option value="">-- Buteur --</option>
            {options.map((player) => <option key={player.id} value={player.id}>{player.name}</option>)}
          </select>
        </div>
      ))}
      {error && <span className="error-text">{error}</span>}
    </>
  );

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <p>
        <strong>{home ? home.name : '?'}</strong> (domicile) vs <strong>{away ? away.name : '?'}</strong>
        {league ? <span className="muted"> - {league.name}</span> : null}
      </p>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input id="date" name="date" type="date" value={values.date} onChange={handleChange} />
          {errors.date && <span className="error-text">{errors.date}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="time">Heure</label>
          <input id="time" name="time" type="time" value={values.time} onChange={handleChange} />
          {errors.time && <span className="error-text">{errors.time}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="status">Statut</label>
          <select id="status" name="status" value={values.status} onChange={handleStatusChange}>
            {Object.values(MATCH_STATUS).map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="duration">Durée jouée (minutes)</label>
          <input
            id="duration"
            name="duration"
            type="number"
            min="0"
            value={isUpcoming ? '0' : values.duration}
            onChange={handleChange}
            disabled={isUpcoming}
          />
          {errors.duration && <span className="error-text">{errors.duration}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="homeScore">Score {home ? home.name : 'domicile'}</label>
          <input
            id="homeScore"
            type="number"
            min="0"
            value={values.homeScore}
            onChange={(e) => handleScoreChange('home', e.target.value)}
            disabled={isUpcoming}
          />
          {errors.homeScore && <span className="error-text">{errors.homeScore}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="awayScore">Score {away ? away.name : 'extérieur'}</label>
          <input
            id="awayScore"
            type="number"
            min="0"
            value={values.awayScore}
            onChange={(e) => handleScoreChange('away', e.target.value)}
            disabled={isUpcoming}
          />
          {errors.awayScore && <span className="error-text">{errors.awayScore}</span>}
        </div>
      </div>

      {!isUpcoming && (
        <div className="form-row">
          <div>
            <h3>Buteurs {home ? home.name : 'domicile'}</h3>
            {values.homeScorers.length === 0 && <p className="muted">Aucun but</p>}
            {renderScorers('home', values.homeScorers, homePlayers, errors.homeScorers)}
          </div>
          <div>
            <h3>Buteurs {away ? away.name : 'extérieur'}</h3>
            {values.awayScorers.length === 0 && <p className="muted">Aucun but</p>}
            {renderScorers('away', values.awayScorers, awayPlayers, errors.awayScorers)}
          </div>
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="btn">Enregistrer les modifications</button>
        <Link className="btn btn-light" to="/matchs">Retour</Link>
      </div>
    </form>
  );
};

const EditMatch = () => {
  const { id } = useParams();
  const match = useSelector((state) => selectMatchById(state, Number(id)));

  if (!match) {
    return (
      <div>
        <div className="empty-state">Match introuvable</div>
        <p><Link className="btn btn-light" to="/matchs">Retour</Link></p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Modifier le match</h1>
        <Link className="btn btn-light" to="/matchs">Retour aux matchs</Link>
      </div>
      {/* the form reads its initial values once: render it after the match was found, and give it a key so that another match id starts a fresh form */}
      <EditMatchForm key={match.id} match={match} />
    </div>
  );
};

export default EditMatch;
