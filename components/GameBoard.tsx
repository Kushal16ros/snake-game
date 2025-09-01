
import React from 'react';
import { Coordinates } from '../types';
import { BOARD_SIZE } from '../constants';

interface GameBoardProps {
  snake: Coordinates[];
  food: Coordinates;
}

const GameBoard: React.FC<GameBoardProps> = ({ snake, food }) => {
  return (
    <div
      className="relative bg-gray-800 border-4 border-gray-600 rounded-lg shadow-lg"
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
        gridTemplateRows: `repeat(${BOARD_SIZE}, 1fr)`,
        width: 'clamp(300px, 80vmin, 600px)',
        height: 'clamp(300px, 80vmin, 600px)',
      }}
    >
      {snake.map((segment, index) => (
        <div
          key={index}
          className={`absolute ${index === 0 ? 'bg-green-400' : 'bg-green-600'} rounded-sm transition-all duration-100`}
          style={{
            gridColumn: segment.x + 1,
            gridRow: segment.y + 1,
            width: `${100 / BOARD_SIZE}%`,
            height: `${100 / BOARD_SIZE}%`,
            transform: `translate(${(segment.x) * 100}%, ${(segment.y) * 100}%)`,
          }}
        />
      ))}
      <div
        className="absolute bg-red-500 rounded-full animate-pulse"
        style={{
          gridColumn: food.x + 1,
          gridRow: food.y + 1,
          width: `${100 / BOARD_SIZE}%`,
          height: `${100 / BOARD_SIZE}%`,
          transform: `translate(${(food.x) * 100}%, ${(food.y) * 100}%)`,
        }}
      />
    </div>
  );
};

export default GameBoard;
