// step4_1_a / step4_2_a
import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const emptyClub = { name: '', abbreviation: '', country: '', city: '', logo: '', leagueId: '' };

const ClubForm = ({ initialValues = emptyClub, onSubmit, submitLabel }) => {
  const leagues = useSelector((state) => state.league.leagues);
  const [form, setForm] = useState(initialValues);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Abbreviation
        <input
          name="abbreviation"
          value={form.abbreviation || ''}
          onChange={handleChange}
        />
      </label>
      <label>
        Country
        <input
          name="country"
          value={form.country}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        City
        <input
          name="city"
          value={form.city || ''}
          onChange={handleChange}
        />
      </label>
      <label>
        Logo (url)
        <input
          name="logo"
          value={form.logo || ''}
          onChange={handleChange}
        />
      </label>
      {/* step4_1_a_i */}
      <label>
        League
        <select
          name="leagueId"
          value={form.leagueId}
          onChange={handleChange}
          required
        >
          <option value="">-- choose --</option>
          {leagues.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </label>
      <button className="btn" type="submit">{submitLabel}</button>
    </form>
  );
};

export default ClubForm;
