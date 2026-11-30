// step6_1
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addMatch } from '../../actions/matchActions';

const emptyMatch = { leagueId: '', homeClubId: '', awayClubId: '', date: '', status: 'Upcoming' };

const AddMatch = () => {
  // step6_1_a_i
  const leagues = useSelector((state) => state.league.leagues);
  const clubs = useSelector((state) => state.club.clubs);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyMatch);
  const [error, setError] = useState('');

  // step6_1_a_ii
  const leagueClubs = clubs.filter((c) => Number(c.leagueId) === Number(form.leagueId));
  const selectableClubs = leagueClubs.length > 0 ? leagueClubs : clubs;

  // step6_1_a_iii
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(
      name === 'leagueId'
        ? { ...form, leagueId: value, homeClubId: '', awayClubId: '' }
        : { ...form, [name]: value }
    );
  };

  // step6_1_a_iv
  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.homeClubId === form.awayClubId) {
      setError('Home and away clubs must be different');
      return;
    }
    const finished = form.status === 'Finished';
    dispatch(
      addMatch({
        ...form,
        leagueId: Number(form.leagueId),
        homeClubId: Number(form.homeClubId),
        awayClubId: Number(form.awayClubId),
        homeScore: finished ? 0 : null,
        awayScore: finished ? 0 : null,
        duration: finished ? 90 : null,
        scorers: [],
      })
    );
    navigate('/matchs');
  };

  return (
    <div>
      <h1>Add match</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          League
          <select name="leagueId" value={form.leagueId} onChange={handleChange} required>
            <option value="">-- choose --</option>
            {leagues.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Home club
          <select
            name="homeClubId"
            value={form.homeClubId}
            onChange={handleChange}
            disabled={!form.leagueId}
            required
          >
            <option value="">-- choose --</option>
            {selectableClubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Away club
          <select
            name="awayClubId"
            value={form.awayClubId}
            onChange={handleChange}
            disabled={!form.leagueId}
            required
          >
            <option value="">-- choose --</option>
            {selectableClubs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Upcoming">Upcoming</option>
            <option value="Finished">Finished</option>
          </select>
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" type="submit">Add</button>
      </form>
      <Link className="btn secondary" to="/matchs">
        Back
      </Link>
    </div>
  );
};

export default AddMatch;
