import React, { useState, useEffect } from 'react';
import '../styles/Game.css';

const TicTacToe = ({ onWin }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);

  useEffect(() => {
    const calculatedWinner = calculateWinner(board);
    if (calculatedWinner) {
      setWinner(calculatedWinner);
      if (calculatedWinner === 'X') onWin();
    }
  }, [board, onWin]);

  const handleClick = (i) => {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return squares.every(sq => sq !== null) ? 'Draw' : null;
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  return (
    <div className="game-view">
      <h2 className="game-title">Tic Tac Toe</h2>
      <div className="game-instructions">
        {winner ? (winner === 'Draw' ? "It's a Draw!" : `Winner: ${winner}`) : `Next Player: ${isXNext ? 'X' : 'O'}`}
      </div>
      <div className="ttt-board">
        {board.map((cell, i) => (
          <div key={i} className={`ttt-cell ${cell ? cell.toLowerCase() : ''} ${cell ? 'occupied' : ''}`} onClick={() => handleClick(i)}>
            {cell}
          </div>
        ))}
      </div>
      <button className="btn-purple" onClick={resetGame} style={{ marginTop: '2rem' }}>Reset Game</button>
    </div>
  );
};

export default TicTacToe;
