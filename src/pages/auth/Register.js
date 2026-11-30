// step7_3
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { register } from '../../actions/authActions';

const emptyForm = { lastName: '', firstName: '', username: '', email: '', password: '', confirmPassword: '' };

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = dispatch(register(form));
    if (result === true) navigate('/login');
    else setError(result);
  };

  return (
    <form className="form auth-box" onSubmit={handleSubmit}>
      <h2>Register</h2>
      {error && <p className="error">{error}</p>}
      <label>
        Last name
        <input
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        First name
        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Username
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Confirm password
        <input
          name="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
      </label>
      <button className="btn" type="submit">Register</button>
    </form>
  );
};

export default Register;
