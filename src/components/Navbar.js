import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaFutbol, FaSignOutAlt } from 'react-icons/fa';

const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

const Navbar = () => (
  <nav className="navbar">
    <div className="nav-left">
      <Link to="/" className="nav-brand">
        <FaFutbol /> FIFA Manager
      </Link>
      <NavLink to="/about" className={linkClass}>À propos</NavLink>
      <NavLink to="/leagues" className={linkClass}>Championnats</NavLink>
      <NavLink to="/clubs" className={linkClass}>Clubs</NavLink>
      <NavLink to="/matchs" className={linkClass}>Matchs</NavLink>
      <NavLink to="/players" className={linkClass}>Joueurs</NavLink>
    </div>
    <div className="nav-right">
      <Link to="/logout" className="btn-logout">
        <FaSignOutAlt /> Déconnexion
      </Link>
    </div>
  </nav>
);

export default Navbar;
