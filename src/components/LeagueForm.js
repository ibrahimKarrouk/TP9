// step3_1_a / step3_2_a
import React, { useState } from 'react';

const emptyLeague = { name: '', country: '', season: '', year: '', status: 'active' };

const LeagueForm = ({ initialValues = emptyLeague, onSubmit, submitLabel }) => {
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
        Country
        <input
          name="country"
          value={form.country}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Season
        <input
          name="season"
          value={form.season}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Year
        <input
          name="year"
          type="number"
          value={form.year}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Status
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="active">active</option>
          <option value="suspended">suspended</option>
        </select>
      </label>
      <button className="btn" type="submit">{submitLabel}</button>
    </form>
  );
};

export default LeagueForm;
