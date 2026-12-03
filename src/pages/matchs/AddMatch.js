import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addMatch } from '../../actions/matchActions';
import { MATCH_STATUS } from '../../data/initialData';
import { getClubsOfLeague, selectClubs, selectLeagues } from '../../selectors';

const emptyValues = { leagueId: '', homeClubId: '', awayClubId: '', date: '', time: '18:00' };

const AddMatch = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const leagues = useSelector(selectLeagues);
  const clubs = useSelector(selectClubs);
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});

  // the options of the club selects are computed while rendering, never copied into the state
  const leagueClubs = useMemo(
    () => (values.leagueId ? getClubsOfLeague(clubs, Number(values.leagueId)) : []),
    [clubs, values.leagueId]
  );
  const homeOptions = leagueClubs.filter((club) => String(club.id) !== values.awayClubId);
  const awayOptions = leagueClubs.filter((club) => String(club.id) !== values.homeClubId);
  const notEnoughClubs = values.leagueId !== '' && leagueClubs.length < 2;

  const handleLeagueChange = (e) => {
    // the old clubs may not belong to the new league
    setValues((current) => ({ ...current, leagueId: e.target.value, homeClubId: '', awayClubId: '' }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const found = {};
    if (!values.leagueId) found.leagueId = 'Choisissez un championnat';
    if (!values.homeClubId) found.homeClubId = 'Choisissez le club à domicile';
    if (!values.awayClubId) found.awayClubId = 'Choisissez le club extérieur';
    if (values.homeClubId && values.homeClubId === values.awayClubId) {
      found.awayClubId = 'Les deux clubs doivent être différents';
    }
    if (!values.date) found.date = 'La date est obligatoire';
    if (!values.time) found.time = "L'heure est obligatoire";
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0 || notEnoughClubs) return;

    dispatch(
      addMatch({
        leagueId: Number(values.leagueId),
        homeClubId: Number(values.homeClubId),
        awayClubId: Number(values.awayClubId),
        date: values.date,
        time: values.time,
        status: MATCH_STATUS.UPCOMING,
        homeScore: null,
        awayScore: null,
        duration: 0,
        homeScorers: [],
        awayScorers: [],
      })
    );
    navigate('/matchs');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Ajouter un match</h1>
        <Link className="btn btn-light" to="/matchs">Retour aux matchs</Link>
      </div>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="leagueId">1. Championnat</label>
          <select id="leagueId" name="leagueId" value={values.leagueId} onChange={handleLeagueChange}>
            <option value="">-- Choisir --</option>
            {leagues.map((league) => <option key={league.id} value={league.id}>{league.name}</option>)}
          </select>
          {errors.leagueId && <span className="error-text">{errors.leagueId}</span>}
        </div>

        {notEnoughClubs && (
          <div className="alert">Ce championnat a moins de 2 clubs : ajoutez un club avant de programmer un match.</div>
        )}

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="homeClubId">2. Club à domicile</label>
            <select id="homeClubId" name="homeClubId" value={values.homeClubId} onChange={handleChange} disabled={!values.leagueId}>
              <option value="">-- Choisir --</option>
              {homeOptions.map((club) => <option key={club.id} value={club.id}>{club.name}</option>)}
            </select>
            {errors.homeClubId && <span className="error-text">{errors.homeClubId}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="awayClubId">3. Club extérieur</label>
            <select id="awayClubId" name="awayClubId" value={values.awayClubId} onChange={handleChange} disabled={!values.leagueId}>
              <option value="">-- Choisir --</option>
              {awayOptions.map((club) => <option key={club.id} value={club.id}>{club.name}</option>)}
            </select>
            {errors.awayClubId && <span className="error-text">{errors.awayClubId}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">4. Date</label>
            <input id="date" name="date" type="date" value={values.date} onChange={handleChange} />
            {errors.date && <span className="error-text">{errors.date}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="time">Heure</label>
            <input id="time" name="time" type="time" value={values.time} onChange={handleChange} />
            {errors.time && <span className="error-text">{errors.time}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="status">5. Statut (fixe)</label>
          <input id="status" value={MATCH_STATUS.UPCOMING} disabled readOnly />
          <span className="muted">Score vide, durée 0 et aucun buteur tant que le match n'a pas eu lieu.</span>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn" disabled={notEnoughClubs}>Enregistrer</button>
          <Link className="btn btn-light" to="/matchs">Retour</Link>
        </div>
      </form>
    </div>
  );
};

export default AddMatch;
