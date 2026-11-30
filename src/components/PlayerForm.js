// step5_1_a / step5_2_a
import React, { useState } from 'react';
import { useSelector } from 'react-redux';

const emptyPlayer = { name: '', age: '', position: '', number: '', country: '', photo: '', clubId: '' };

const PlayerForm = ({ initialValues = emptyPlayer, onSubmit, submitLabel }) => {
  const clubs = useSelector((state) => state.club.clubs);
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
        Age
        <input
          type="number"
          value={form.age}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Position
        <input
          name="position"
          value={form.position}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Jersey number
        <input
          name="number"
          type="number"
          value={form.number || ''}
          onChange={handleChange}
        />
      </label>
      <label>
        Country
        <input
          name="country"
          value={form.country || ''}
          onChange={handleChange}
        />
      </label>
      <label>
        Photo (url)
        <input
          name="photo"
          value={form.photo || ''}
          onChange={handleChange}
        />
      </label>
      {/* step5_1_a_i */}
      <label>
        Club
        <select
          name="clubId"
          value={form.clubId}
          onChange={handleChange}
          required
        >
          <option value="">-- choose --</option>
          {clubs.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <button className="btn" type="submit">{submitLabel}</button>
    </form>
  );
};

export default PlayerForm;
