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

  // Eat food
  if (head.x === state.food.x && head.y === state.food.y) {
    return {
      ...state,
      snake: newSnake,
      score: state.score + 10,
    };
  }

  newSnake.pop();
  return { ...state, snake: newSnake };
}

export function changeDirection(state, nextDx, nextDy) {
  const goingLeft = state.dx === -GRID;
  const goingRight = state.dx === GRID;
  const goingUp = state.dy === -GRID;
  const goingDown = state.dy === GRID;

  if (nextDx > 0 && !goingRight) return { ...state, dx: GRID, dy: 0 };
  if (nextDx < 0 && !goingLeft) return { ...state, dx: -GRID, dy: 0 };
  if (nextDy > 0 && !goingDown) return { ...state, dx: 0, dy: GRID };
  if (nextDy < 0 && !goingUp) return { ...state, dx: 0, dy: -GRID };
  return state;
}
