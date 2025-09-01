
import React from 'react';

interface GameOverModalProps {
  score: number;
  onRestart: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ score, onRestart }) => {
  return (
    <div className="absolute inset-0 bg-black bg-opacity-70 flex justify-center items-center backdrop-blur-sm">
      <div className="bg-gray-800 border-2 border-gray-600 p-8 rounded-xl shadow-2xl text-center animate-fade-in">
        <h2 className="text-5xl font-extrabold text-red-500 mb-4">Game Over</h2>
        <p className="text-2xl text-gray-300 mb-2">Your Score:</p>
        <p className="text-6xl font-bold text-green-400 mb-8">{score}</p>
        <button
          onClick={onRestart}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-xl transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
        >
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOverModal;
