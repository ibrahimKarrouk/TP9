// step1_6
import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaFutbol } from 'react-icons/fa';

const Navbar = () => (
  <nav className="navbar">
    <div>
      <NavLink to="/">
        <FaFutbol /> FIFA App
      </NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/leagues">Leagues</NavLink>
      <NavLink to="/clubs">Clubs</NavLink>
      <NavLink to="/matchs">Matchs</NavLink>
      <NavLink to="/players">Players</NavLink>
    </div>

    <div>
      <NavLink to="/logout">Logout</NavLink>
    </div>
  </nav>
);

export default Navbar;
