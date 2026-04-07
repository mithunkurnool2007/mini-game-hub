import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import GameCard from '../components/GameCard';
import GameModal from '../components/GameModal';
import TicTacToe from '../games/TicTacToe';
import RockPaperScissors from '../games/RockPaperScissors';
import NumberGuess from '../games/NumberGuess';
import '../styles/App.css';

const Home = () => {
  const [wins, setWins] = useState(0);
  const [activeGame, setActiveGame] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const savedWins = localStorage.getItem('gameWins');
    if (savedWins) setWins(parseInt(savedWins));
  }, []);

  const handleWin = () => {
    const newWins = wins + 1;
    setWins(newWins);
    localStorage.setItem('gameWins', newWins);
  };

  const openGame = (gameId) => {
    setActiveGame(gameId);
    setIsModalOpen(true);
  };

  const closeGame = () => {
    setIsModalOpen(false);
    setActiveGame(null);
  };

  const games = [
    { id: 'ttt', title: 'Tic Tac Toe', icon: '❌⭕', component: <TicTacToe onWin={handleWin} /> },
    { id: 'rps', title: 'Rock Paper Scissors', icon: '✊✋✌️', component: <RockPaperScissors onWin={handleWin} /> },
    { id: 'ng', title: 'Number Guess', icon: '🔢', component: <NumberGuess onWin={handleWin} /> },
  ];

  return (
    <div className="app-container">
      <Navbar score={wins} />
      <main className="main-content">
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }} className="neon-text">Mini Game Hub</h1>
          <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>Play fun games instantly!</p>
        </div>

        <div className="grid">
          {games.map((game) => (
            <GameCard key={game.id} title={game.title} icon={game.icon} onPlay={() => openGame(game.id)} />
          ))}
        </div>
      </main>

      <GameModal isOpen={isModalOpen} onClose={closeGame}>
        {activeGame && games.find(g => g.id === activeGame).component}
      </GameModal>
    </div>
  );
};

export default Home;
