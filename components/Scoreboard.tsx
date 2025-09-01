
import React from 'react';

interface ScoreboardProps {
  score: number;
  highScore: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ score, highScore }) => {
  return (
    <div className="flex justify-between items-center w-full max-w-lg p-4 bg-gray-800 rounded-lg shadow-md mb-6 border-2 border-gray-700">
      <div className="text-center">
        <span className="text-lg text-gray-400 font-semibold">SCORE</span>
        <p className="text-3xl font-bold text-green-400">{score}</p>
      </div>
      <div className="text-center">
        <span className="text-lg text-gray-400 font-semibold">HIGH SCORE</span>
        <p className="text-3xl font-bold text-yellow-400">{highScore}</p>
      </div>
    </div>
  );
};

export default Scoreboard;
