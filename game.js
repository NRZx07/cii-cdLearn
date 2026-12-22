/**
 * Snake game core logic.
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
    food: { x: startX + (GRID * 2), y: startY }, // Start with food already placed
    gameOver: false,
    paused: false,
  };
}

export function placeFood(state) {
  let newFood;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * TILE_COUNT) * GRID,
      y: Math.floor(Math.random() * TILE_COUNT) * GRID,
    };

    // Make sure food doesn't spawn on the snake
    const onSnake = state.snake.some(part => part.x === newFood.x && part.y === newFood.y);
    if (!onSnake) break;
  }
  return { ...state, food: newFood };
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

  const eatsFood = state.food && head.x === state.food.x && head.y === state.food.y;
  const newSnake = [head, ...state.snake];

  if (eatsFood) {
    // Return with updated score, but keep food null for the loop to place a new one
    return {
      ...state,
      snake: newSnake,
      score: state.score + 10,
      food: null
    };
  }

  newSnake.pop();
  return { ...state, snake: newSnake };
}

export function changeDirection(state, nextDxMultiplier, nextDyMultiplier) {
  const nextDx = nextDxMultiplier * GRID;
  const nextDy = nextDyMultiplier * GRID;

  const isOppositeX = nextDx !== 0 && state.dx === -nextDx;
  const isOppositeY = nextDy !== 0 && state.dy === -nextDy;

  if (isOppositeX || isOppositeY) return state;

  return { ...state, dx: nextDx, dy: nextDy };
}
