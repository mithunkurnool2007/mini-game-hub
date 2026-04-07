import React from 'react';
import '../styles/App.css';

const Navbar = ({ score }) => {
  return (
    <nav className="navbar">
      <div className="logo">MINI GAME HUB</div>
      <div className="score-display">Total Wins: {score}</div>
    </nav>
  );
};

export default Navbar;
