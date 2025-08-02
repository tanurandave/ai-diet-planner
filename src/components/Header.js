import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  return (
    <nav className="header">
      <div className="logo">AI Diet Planner</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
       <Link to="/plan">Plan</Link>
        <Link to="/help">Contact</Link>
        <Link to="/signin">Sign In</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
};

export default Header;
