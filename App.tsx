
import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard';
import Scoreboard from './components/Scoreboard';
import GameOverModal from './components/GameOverModal';
import { Coordinates, Direction } from './types';
import {
  BOARD_SIZE,
  INITIAL_DIRECTION,
  INITIAL_SPEED_MS,
  MIN_SPEED_MS,
  SNAKE_INITIAL_POSITION,
  SPEED_INCREMENT,
  LOCAL_STORAGE_HIGH_SCORE_KEY,
} from './constants';
import { useInterval } from './hooks/useInterval';

const App: React.FC = () => {
  const getInitialHighScore = (): number => {
    const storedHighScore = localStorage.getItem(LOCAL_STORAGE_HIGH_SCORE_KEY);
    return storedHighScore ? parseInt(storedHighScore, 10) : 0;
  };

  const getInitialState = useCallback(() => ({
    snake: SNAKE_INITIAL_POSITION,
    food: generateFood(SNAKE_INITIAL_POSITION),
    direction: INITIAL_DIRECTION,
    speed: INITIAL_SPEED_MS,
    score: 0,
    isGameOver: false,
    isRunning: true,
  }), []);

  const [snake, setSnake] = useState<Coordinates[]>(getInitialState().snake);
  const [food, setFood] = useState<Coordinates>(getInitialState().food);
  const [direction, setDirection] = useState<Direction>(getInitialState().direction);
  const [speed, setSpeed] = useState<number>(getInitialState().speed);
  const [score, setScore] = useState<number>(getInitialState().score);
  const [highScore, setHighScore] = useState<number>(getInitialHighScore());
  const [isGameOver, setIsGameOver] = useState<boolean>(getInitialState().isGameOver);
  const [isRunning, setIsRunning] = useState<boolean>(getInitialState().isRunning);

  function generateFood(snakeBody: Coordinates[]): Coordinates {
    while (true) {
      const newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      };
      if (!snakeBody.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        return newFood;
      }
    }
  }

  const resetGame = useCallback(() => {
    const initialState = getInitialState();
    setSnake(initialState.snake);
    setFood(generateFood(initialState.snake));
    setDirection(initialState.direction);
    setSpeed(initialState.speed);
    setScore(initialState.score);
    setIsGameOver(initialState.isGameOver);
    setIsRunning(initialState.isRunning);
  }, [getInitialState]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isRunning && e.key === ' ') {
        setIsRunning(true);
        return;
      }
      if (!isRunning) return;

      let newDirection: Direction | null = null;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (direction !== Direction.DOWN) newDirection = Direction.UP;
          break;
        case 'ArrowDown':
        case 's':
          if (direction !== Direction.UP) newDirection = Direction.DOWN;
          break;
        case 'ArrowLeft':
        case 'a':
          if (direction !== Direction.RIGHT) newDirection = Direction.LEFT;
          break;
        case 'ArrowRight':
        case 'd':
          if (direction !== Direction.LEFT) newDirection = Direction.RIGHT;
          break;
        case ' ':
          setIsRunning(false);
          break;
      }
      if (newDirection !== null) {
        setDirection(newDirection);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isRunning]);

  const gameLoop = () => {
    if (isGameOver || !isRunning) return;

    const newSnake = [...snake];
    const head = { ...newSnake[0] };

    switch (direction) {
      case Direction.UP:
        head.y -= 1;
        break;
      case Direction.DOWN:
        head.y += 1;
        break;
      case Direction.LEFT:
        head.x -= 1;
        break;
      case Direction.RIGHT:
        head.x += 1;
        break;
    }

    // Wall collision
    if (head.x < 0 || head.x >= BOARD_SIZE || head.y < 0 || head.y >= BOARD_SIZE) {
      endGame();
      return;
    }

    // Self collision
    for (let i = 1; i < newSnake.length; i++) {
      if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
        endGame();
        return;
      }
    }

    newSnake.unshift(head);

    // Food collision
    if (head.x === food.x && head.y === food.y) {
      setScore(prev => prev + 1);
      setFood(generateFood(newSnake));
      setSpeed(prev => Math.max(MIN_SPEED_MS, prev - SPEED_INCREMENT));
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  };

  const endGame = () => {
    setIsGameOver(true);
    setIsRunning(false);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem(LOCAL_STORAGE_HIGH_SCORE_KEY, score.toString());
    }
  };

  useInterval(gameLoop, isRunning ? speed : null);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 font-mono">
      <h1 className="text-5xl font-bold mb-4 text-green-400 tracking-wider">SNAKE</h1>
      <Scoreboard score={score} highScore={highScore} />
      <div className="relative">
        <GameBoard snake={snake} food={food} />
        {isGameOver && <GameOverModal score={score} onRestart={resetGame} />}
        {!isRunning && !isGameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col justify-center items-center backdrop-blur-sm rounded-lg">
            <h2 className="text-4xl font-bold text-yellow-300 animate-pulse">PAUSED</h2>
            <p className="text-xl mt-2 text-gray-200">Press SPACE to resume</p>
          </div>
        )}
      </div>
      <div className="mt-6 text-center text-gray-400 text-sm max-w-lg">
        <p>Use <span className="font-bold text-green-300">Arrow Keys</span> or <span className="font-bold text-green-300">W, A, S, D</span> to move.</p>
        <p>Press <span className="font-bold text-green-300">SPACE</span> to pause/resume the game.</p>
      </div>
    </div>
  );
};

export default App;
