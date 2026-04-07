import React, { useState } from 'react';
import '../styles/Game.css';

const RockPaperScissors = ({ onWin }) => {
  const choices = ['rock', 'paper', 'scissors'];
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState(null);

  const handleChoice = (choice) => {
    const compChoice = choices[Math.floor(Math.random() * 3)];
    setPlayerChoice(choice);
    setComputerChoice(compChoice);
    const winResult = getWinner(choice, compChoice);
    setResult(winResult);
    if (winResult === 'You Win!') onWin();
  };

  const getWinner = (player, computer) => {
    if (player === computer) return "It's a Tie!";
    if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      return "You Win!";
    }
    return "You Lose!";
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
  };

  return (
    <div className="game-view">
      <h2 className="game-title">Rock Paper Scissors</h2>
      <div className="game-instructions">Choose your weapon!</div>
      {!result ? (
        <div className="rps-options">
          <button className="rps-btn" onClick={() => handleChoice('rock')}>✊</button>
          <button className="rps-btn" onClick={() => handleChoice('paper')}>✋</button>
          <button className="rps-btn" onClick={() => handleChoice('scissors')}>✌️</button>
        </div>
      ) : (
        <div className="rps-result">
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>
            You chose: {playerChoice === 'rock' ? '✊' : playerChoice === 'paper' ? '✋' : '✌️'}<br />
            Computer chose: {computerChoice === 'rock' ? '✊' : computerChoice === 'paper' ? '✋' : '✌️'}
          </div>
          <h3 className="neon-text" style={{ fontSize: '3rem' }}>{result}</h3>
          <button className="btn-purple" onClick={resetGame} style={{ marginTop: '2rem' }}>Play Again</button>
        </div>
      )}
    </div>
  );
};

export default RockPaperScissors;
