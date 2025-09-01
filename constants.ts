
import { Direction } from './types';

export const BOARD_SIZE = 20;
export const INITIAL_SPEED_MS = 200;
export const SPEED_INCREMENT = 5;
export const MIN_SPEED_MS = 50;
export const SNAKE_INITIAL_POSITION = [{ x: 10, y: 10 }, { x: 9, y: 10 }];
export const INITIAL_DIRECTION = Direction.RIGHT;
export const LOCAL_STORAGE_HIGH_SCORE_KEY = 'snake-high-score';
