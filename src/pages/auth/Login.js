import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { clearAuthError, loginUser } from '../../actions/authActions';
import { selectAuthError } from '../../selectors';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const error = useSelector(selectAuthError);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // forget an old error message when the page opens
  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = dispatch(loginUser(username, password));
    if (ok) {
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Connexion</h1>
        {location.state && location.state.registered && (
          <div className="alert">Inscription réussie : vous pouvez vous connecter.</div>
        )}
        {error && <div className="alert alert-error">{error}</div>}
        <div className="form-group">
          <label htmlFor="username">Nom utilisateur</label>
          <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
        </div>
        <div className="form-group">
          <label htmlFor="password">Mot de passe</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        </div>
        <button type="submit" className="btn">se connecter</button>
        <Link className="auth-link" to="/register">Si vous n'êtes pas inscrit, inscrivez-vous maintenant !!!</Link>
      </form>
    </div>
  );
};

export default Login;
