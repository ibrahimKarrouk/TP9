import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectLeagues } from '../selectors';

const emptyValues = { name: '', abbreviation: '', country: '', city: '', logo: '', leagueId: '' };

const toFormValues = (club) => ({
  name: club.name,
  abbreviation: club.abbreviation || '',
  country: club.country,
  city: club.city || '',
  logo: club.logo || '',
  leagueId: String(club.leagueId),
});

const Field = ({ id, label, error, children }) => (
  <div className="form-group">
    <label htmlFor={id}>{label}</label>
    {children}
    {error && <span className="error-text">{error}</span>}
  </div>
);

// Used by AddClub (no initialValues) and EditClub (initialValues = the club).
const ClubForm = ({ initialValues, onSubmit, submitLabel }) => {
  const leagues = useSelector(selectLeagues);
  const [values, setValues] = useState(initialValues ? toFormValues(initialValues) : emptyValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const found = {};
    if (!values.name.trim()) found.name = 'Le nom est obligatoire';
    if (!/^[A-Za-z]{2,4}$/.test(values.abbreviation.trim())) found.abbreviation = "L'abréviation doit avoir 2 à 4 lettres";
    if (!values.country.trim()) found.country = 'Le pays est obligatoire';
    if (!values.city.trim()) found.city = 'La ville est obligatoire';
    if (!values.leagueId) found.leagueId = 'Choisissez un championnat';
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({
      name: values.name.trim(),
      abbreviation: values.abbreviation.trim().toUpperCase(),
      country: values.country.trim(),
      city: values.city.trim(),
      logo: values.logo.trim(),
      leagueId: Number(values.leagueId),
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <Field id="name" label="Nom du club" error={errors.name}>
        <input id="name" name="name" value={values.name} onChange={handleChange} />
      </Field>
      <div className="form-row">
        <Field id="abbreviation" label="Abréviation (2 à 4 lettres)" error={errors.abbreviation}>
          <input id="abbreviation" name="abbreviation" value={values.abbreviation} onChange={handleChange} maxLength={4} />
        </Field>
        <Field id="leagueId" label="Championnat" error={errors.leagueId}>
          <select id="leagueId" name="leagueId" value={values.leagueId} onChange={handleChange} disabled={leagues.length === 0}>
            <option value="">-- Choisir --</option>
            {leagues.map((league) => (
              <option key={league.id} value={league.id}>{league.name}</option>
            ))}
          </select>
          {leagues.length === 0 && <span className="muted">Aucun championnat disponible : créez-en un d'abord.</span>}
        </Field>
      </div>
      <div className="form-row">
        <Field id="country" label="Pays" error={errors.country}>
          <input id="country" name="country" value={values.country} onChange={handleChange} />
        </Field>
        <Field id="city" label="Ville" error={errors.city}>
          <input id="city" name="city" value={values.city} onChange={handleChange} />
        </Field>
      </div>
      <Field id="logo" label="Logo (URL, facultatif)">
        <input id="logo" name="logo" value={values.logo} onChange={handleChange} />
      </Field>
      <div className="form-actions">
        <button type="submit" className="btn" disabled={leagues.length === 0}>{submitLabel}</button>
      </div>
    </form>
  );
};

export default ClubForm;
