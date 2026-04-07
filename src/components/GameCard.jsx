import React from 'react';
import '../styles/App.css';

const GameCard = ({ title, icon, onPlay }) => {
  return (
    <div className="game-card" onClick={onPlay}>
      <span className="game-icon">{icon}</span>
      <h3>{title}</h3>
      <button className="btn-neon" style={{ marginTop: '1rem' }}>Play Now</button>
    </div>
  );
};

export default GameCard;
