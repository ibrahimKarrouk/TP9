import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { POSITIONS } from '../data/initialData';
import { selectClubs } from '../selectors';

const emptyValues = { name: '', age: '', position: '', number: '', country: '', photo: '', clubId: '' };

const toFormValues = (player) => ({
  name: player.name,
  age: String(player.age),
  position: player.position,
  number: String(player.number),
  country: player.country || '',
  photo: player.photo || '',
  clubId: String(player.clubId),
});

const Field = ({ id, label, error, children }) => (
  <div className="form-group">
    <label htmlFor={id}>{label}</label>
    {children}
    {error && <span className="error-text">{error}</span>}
  </div>
);

// Used by AddPlayer (no initialValues) and EditPlayer (initialValues = the player).
const PlayerForm = ({ initialValues, onSubmit, submitLabel }) => {
  const clubs = useSelector(selectClubs);
  const [values, setValues] = useState(initialValues ? toFormValues(initialValues) : emptyValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const found = {};
    const age = Number(values.age);
    const number = Number(values.number);
    if (!values.name.trim()) found.name = 'Le nom est obligatoire';
    if (!/^\d+$/.test(values.age.trim()) || age < 15 || age > 45) found.age = "L'âge doit être compris entre 15 et 45";
    if (!values.position) found.position = 'Choisissez un poste';
    if (!/^\d+$/.test(values.number.trim()) || number < 1 || number > 99) found.number = 'Le numéro doit être compris entre 1 et 99';
    if (!values.clubId) found.clubId = 'Choisissez un club';
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    onSubmit({
      name: values.name.trim(),
      age: Number(values.age),
      position: values.position,
      number: Number(values.number),
      country: values.country.trim(),
      photo: values.photo.trim(),
      clubId: Number(values.clubId),
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <Field id="name" label="Nom du joueur" error={errors.name}>
        <input id="name" name="name" value={values.name} onChange={handleChange} />
      </Field>
      <div className="form-row">
        <Field id="age" label="Âge" error={errors.age}>
          <input id="age" name="age" type="number" value={values.age} onChange={handleChange} />
        </Field>
        <Field id="number" label="Numéro de maillot" error={errors.number}>
          <input id="number" name="number" type="number" value={values.number} onChange={handleChange} />
        </Field>
      </div>
      <div className="form-row">
        <Field id="position" label="Poste" error={errors.position}>
          <select id="position" name="position" value={values.position} onChange={handleChange}>
            <option value="">-- Choisir --</option>
            {POSITIONS.map((position) => (
              <option key={position} value={position}>{position}</option>
            ))}
          </select>
        </Field>
        <Field id="clubId" label="Club" error={errors.clubId}>
          <select id="clubId" name="clubId" value={values.clubId} onChange={handleChange}>
            <option value="">-- Choisir --</option>
            {clubs.map((club) => (
              <option key={club.id} value={club.id}>{club.name}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="country" label="Pays d'origine">
        <input id="country" name="country" value={values.country} onChange={handleChange} />
      </Field>
      <Field id="photo" label="Photo (URL, facultatif)">
        <input id="photo" name="photo" value={values.photo} onChange={handleChange} />
      </Field>
      <div className="form-actions">
        <button type="submit" className="btn">{submitLabel}</button>
      </div>
    </form>
  );
};

export default PlayerForm;
