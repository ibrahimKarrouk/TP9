import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { clearAuthError, registerUser } from '../../actions/authActions';
import { selectAuthError } from '../../selectors';

const emptyValues = { nom: '', prenom: '', username: '', email: '', password: '', confirmPassword: '' };

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const storeError = useSelector(selectAuthError);
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const found = {};
    if (!values.nom.trim()) found.nom = 'Le nom est obligatoire';
    if (!values.prenom.trim()) found.prenom = 'Le prénom est obligatoire';
    if (!values.username.trim()) found.username = "Le nom d'utilisateur est obligatoire";
    if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) found.email = 'Email invalide';
    if (values.password.length < 6) found.password = 'Le mot de passe doit avoir au moins 6 caractères';
    if (values.confirmPassword !== values.password) found.confirmPassword = 'Les mots de passe ne sont pas identiques';
    return found;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const ok = dispatch(
      registerUser({
        nom: values.nom.trim(),
        prenom: values.prenom.trim(),
        username: values.username.trim(),
        email: values.email.trim(),
        password: values.password,
      })
    );
    if (ok) {
      navigate('/login', { replace: true, state: { registered: true } });
    }
  };

  const field = (name, label, type = 'text') => (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={values[name]} onChange={handleChange} />
      {errors[name] && <span className="error-text">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <h1>Inscription</h1>
        {storeError && <div className="alert alert-error">{storeError}</div>}
        {field('nom', 'Nom')}
        {field('prenom', 'Prénom')}
        {field('username', 'Nom utilisateur')}
        {field('email', 'Email', 'email')}
        {field('password', 'Mot de passe', 'password')}
        {field('confirmPassword', 'Confirmation du mot de passe', 'password')}
        <button type="submit" className="btn">S'inscrire</button>
        <Link className="auth-link" to="/login">Déjà inscrit ? Connectez-vous</Link>
      </form>
    </div>
  );
};

export default Register;
