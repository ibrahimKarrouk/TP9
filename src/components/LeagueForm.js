import React, { useState } from 'react';
import { LEAGUE_STATUS } from '../data/initialData';

const emptyValues = {
  name: '',
  country: '',
  season: '',
  year: String(new Date().getFullYear()),
  status: LEAGUE_STATUS.ACTIVE,
};

const toFormValues = (league) => ({
  name: league.name,
  country: league.country,
  season: league.season,
  year: String(league.year),
  status: league.status,
});

const Field = ({ id, label, error, children }) => (
  <div className="form-group">
    <label htmlFor={id}>{label}</label>
    {children}
    {error && <span className="error-text">{error}</span>}
  </div>
);

// Used by AddLeague (no initialValues) and EditLeague (initialValues = the league).
const LeagueForm = ({ initialValues, onSubmit, submitLabel }) => {
  const [values, setValues] = useState(initialValues ? toFormValues(initialValues) : emptyValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const found = {};
    if (!values.name.trim()) found.name = 'Le nom est obligatoire';
    if (!values.country.trim()) found.country = 'Le pays est obligatoire';
    if (!values.season.trim()) found.season = 'La saison est obligatoire';
    const year = Number(values.year);
    if (!/^\d{4}$/.test(values.year.trim()) || year < 1900 || year > 2100) {
      found.year = "L'année doit avoir 4 chiffres (1900 à 2100)";
    }
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({
      name: values.name.trim(),
      country: values.country.trim(),
      season: values.season.trim(),
      year: Number(values.year),
      status: values.status,
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <Field id="name" label="Nom du championnat" error={errors.name}>
        <input id="name" name="name" value={values.name} onChange={handleChange} />
      </Field>
      <Field id="country" label="Pays" error={errors.country}>
        <input id="country" name="country" value={values.country} onChange={handleChange} />
      </Field>
      <Field id="season" label="Saison" error={errors.season}>
        <input id="season" name="season" value={values.season} onChange={handleChange} />
      </Field>
      <div className="form-row">
        <Field id="year" label="Année" error={errors.year}>
          <input id="year" name="year" type="number" value={values.year} onChange={handleChange} />
        </Field>
        <Field id="status" label="Statut">
          <select id="status" name="status" value={values.status} onChange={handleChange}>
            <option value={LEAGUE_STATUS.ACTIVE}>{LEAGUE_STATUS.ACTIVE}</option>
            <option value={LEAGUE_STATUS.SUSPENDED}>{LEAGUE_STATUS.SUSPENDED}</option>
          </select>
        </Field>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn">{submitLabel}</button>
      </div>
    </form>
  );
};

export default LeagueForm;
