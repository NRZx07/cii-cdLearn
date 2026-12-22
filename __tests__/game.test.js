/**
 * Unit tests for the Snake game core logic.
 *
 * These run in Node (via Jest) and do not need a browser or canvas.
 */

import {
  createInitialState,
  placeFood,
  moveSnake,
  changeDirection,
} from '../game.js';

describe('createInitialState', () => {
  test('starts with a score of 0', () => {
    const state = createInitialState();
    expect(state.score).toBe(0);
  });

  test('starts with a 3-segment snake', () => {
    const state = createInitialState();
    expect(state.snake).toHaveLength(3);
  });

  test('is not game over by default', () => {
    const state = createInitialState();
    expect(state.gameOver).toBe(false);
  });

  test('has food placed after placeFood', () => {
    const state = placeFood(createInitialState());
    expect(state.food).not.toBeNull();
    expect(state.food.x).toBeGreaterThanOrEqual(0);
    expect(state.food.y).toBeGreaterThanOrEqual(0);
  });
});

describe('moveSnake', () => {
  test('moves the snake head in the current direction', () => {
    const state = createInitialState(); // dx = 20, dy = 0 (moving right)
    const next = moveSnake(state);
    expect(next.snake[0].x).toBe(state.snake[0].x + 20);
    expect(next.snake[0].y).toBe(state.snake[0].y);
  });

  test('grows the snake and increases score when eating food', () => {
    const initialState = createInitialState();
    const state = {
      ...initialState,
      food: { x: initialState.snake[0].x + 20, y: initialState.snake[0].y },
      dx: 20,
      dy: 0,
    };
    const next = moveSnake(state);
    expect(next.score).toBe(10); // Starts at 0
    expect(next.snake).toHaveLength(initialState.snake.length + 1);
  });

  test('does not grow when not eating food', () => {
    const state = createInitialState();
    const next = moveSnake(state);
    expect(next.snake).toHaveLength(state.snake.length);
  });

  test('sets gameOver true on wall collision', () => {
    const state = {
      ...createInitialState(),
      snake: [{ x: 0, y: 100 }, { x: 20, y: 100 }],
      dx: -20,
      dy: 0,
    };
    const next = moveSnake(state);
    expect(next.gameOver).toBe(true);
  });

  test('sets gameOver true on self collision', () => {
    const state = {
      ...createInitialState(),
      snake: [
        { x: 100, y: 100 },
        { x: 80, y: 100 },
        { x: 80, y: 80 },
        { x: 100, y: 80 },
      ],
      dx: -20,
      dy: 0,
    };
    const next = moveSnake(state);
    expect(next.gameOver).toBe(true);
  });

  test('does not move when paused', () => {
    const state = { ...createInitialState(), paused: true };
    const next = moveSnake(state);
    expect(next).toBe(state);
  });
});

describe('changeDirection', () => {
  test('changes direction to right', () => {
    const state = createInitialState(); // moving right already
    const next = changeDirection(state, 1, 0);
    expect(next.dx).toBe(20);
    expect(next.dy).toBe(0);
  });

  test('prevents 180-degree turn (right -> left)', () => {
    const state = { ...createInitialState(), dx: 20, dy: 0 };
    const next = changeDirection(state, -1, 0);
    expect(next.dx).toBe(20); // unchanged
    expect(next.dy).toBe(0);
  });

  test('prevents 180-degree turn (up -> down)', () => {
    const state = { ...createInitialState(), dx: 0, dy: -20 };
    const next = changeDirection(state, 0, 1);
    expect(next.dy).toBe(-20); // unchanged
  });
});
