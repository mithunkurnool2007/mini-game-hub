import React, { useState } from 'react';
import '../styles/Game.css';

const NumberGuess = ({ onWin }) => {
  const [targetNumber, setTargetNumber] = useState(Math.floor(Math.random() * 100) + 1);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('Guess a number between 1 and 100');
  const [isWon, setIsWon] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleGuess = (e) => {
    e.preventDefault();
    const num = parseInt(guess);
    if (isNaN(num)) return;
    setAttempts(attempts + 1);
    if (num === targetNumber) {
      setMessage(`Correct! You got it in ${attempts + 1} attempts!`);
      setIsWon(true);
      onWin();
    } else if (num < targetNumber) {
      setMessage('Too low! Try again.');
    } else {
      setMessage('Too high! Try again.');
    }
  };

  const resetGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setGuess('');
    setMessage('Guess a number between 1 and 100');
    setIsWon(false);
    setAttempts(0);
  };

  return (
    <div className="game-view">
      <h2 className="game-title">Number Guessing Game</h2>
      <div className="game-instructions">{message}</div>
      {!isWon ? (
        <form onSubmit={handleGuess} className="ng-input-group">
          <input
            type="number"
            className="ng-input"
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="??"
            min="1"
            max="100"
          />
          <button type="submit" className="btn-neon">Guess</button>
        </form>
      ) : (
        <div className="rps-result">
          <h3 className="neon-text" style={{ fontSize: '3rem' }}>You found it!</h3>
          <button className="btn-purple" onClick={resetGame} style={{ marginTop: '2rem' }}>Play Again</button>
        </div>
      )}
    </div>
  );
};

export default NumberGuess;
