/**
 * Snake game core logic.
 *
 * Pure functions — no DOM, no canvas. Easy to unit test.
 * The browser glue lives in script.js.
 */

const GRID = 20;
const TILE_COUNT = 20;
const CANVAS_SIZE = 400;

export function createInitialState() {
  const startX = Math.floor(TILE_COUNT / 2) * GRID;
  const startY = Math.floor(TILE_COUNT / 2) * GRID;

  return {
    score: 0,
    dx: GRID,
    dy: 0,
    snake: [
      { x: startX, y: startY },
      { x: startX - GRID, y: startY },
      { x: startX - 2 * GRID, y: startY },
    ],
    food: null,
    gameOver: false,
    paused: false,
  };
}

export function placeFood(state) {
  const food = {
    x: Math.floor(Math.random() * TILE_COUNT) * GRID,
    y: Math.floor(Math.random() * TILE_COUNT) * GRID,
  };

  // Make sure food doesn't spawn on the snake
  for (const part of state.snake) {
    if (part.x === food.x && part.y === food.y) {
      return placeFood(state);
    }
  }

  return { ...state, food };
}

export function moveSnake(state) {
  if (state.gameOver || state.paused) return state;

  const head = {
    x: state.snake[0].x + state.dx,
    y: state.snake[0].y + state.dy,
  };

  // Wall collision
  if (head.x < 0 || head.x >= CANVAS_SIZE || head.y < 0 || head.y >= CANVAS_SIZE) {
    return { ...state, gameOver: true };
  }

  // Self collision
  for (const part of state.snake) {
    if (head.x === part.x && head.y === part.y) {
      return { ...state, gameOver: true };
    }
  }

  const newSnake = [head, ...state.snake];

  // Eat food (null-safe)
  if (state.food && head.x === state.food.x && head.y === state.food.y) {
    return {
      ...state,
      snake: newSnake,
      score: state.score + 10,
      food: null // trigger logic to place new food in the loop
    };
  }

  newSnake.pop();
  return { ...state, snake: newSnake };
}

export function changeDirection(state, nextDxMultiplier, nextDyMultiplier) {
  const nextDx = nextDxMultiplier * GRID;
  const nextDy = nextDyMultiplier * GRID;

  // Prevent 180-degree turns
  const isOppositeX = nextDx !== 0 && state.dx === -nextDx;
  const isOppositeY = nextDy !== 0 && state.dy === -nextDy;

  if (isOppositeX || isOppositeY) {
    return state;
  }

  return { ...state, dx: nextDx, dy: nextDy };
}
