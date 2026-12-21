/**
 * Simple Snake Game
 * Plain JavaScript + HTML5 Canvas
 */

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const resetBtn = document.getElementById('reset-btn');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayMsg = document.getElementById('overlay-msg');
const overlayFinal = document.getElementById('final-score');
const overlayBtn = document.getElementById('overlay-btn');

// Grid size in pixels
const GRID = 20;
const TILE_COUNT = canvas.width / GRID; // 20x20 tiles

let score = 0;
let dx = 0;   // horizontal velocity
let dy = 0;   // vertical velocity
let snake = []; // array of {x, y} cells
let food = { x: 0, y: 0 };
let gameOver = false;
let paused = false;
let animationId = null;
let lastRenderTime = 0;

// Speed: lower = faster (ms per frame)
const MOVE_INTERVAL = 150;
let lastMoveTime = 0;

function initGame() {
  score = 0;
  dx = GRID;
  dy = 0;
  gameOver = false;
  paused = false;
  scoreEl.textContent = '0';

  // Start snake in the middle, 3 cells long
  const startX = Math.floor(TILE_COUNT / 2) * GRID;
  const startY = Math.floor(TILE_COUNT / 2) * GRID;
  snake = [
    { x: startX, y: startY },
    { x: startX - GRID, y: startY },
    { x: startX - 2 * GRID, y: startY },
  ];

  placeFood();
  overlay.classList.add('hidden');

  if (animationId) {
    cancelAnimationFrame(animationId);
  }
  lastMoveTime = performance.now();
  requestAnimationFrame(gameLoop);
}

function placeFood() {
  food = {
    x: Math.floor(Math.random() * TILE_COUNT) * GRID,
    y: Math.floor(Math.random() * TILE_COUNT) * GRID,
  };
  // Make sure food doesn't spawn on the snake
  for (const part of snake) {
    if (part.x === food.x && part.y === food.y) {
      placeFood();
      return;
    }
  }
}

function gameLoop(currentTime) {
  if (gameOver) {
    showOverlay();
    return;
  }

  animationId = requestAnimationFrame(gameLoop);

  const secondsSinceLastMove = (currentTime - lastMoveTime) / 1000;
  if (secondsSinceLastMove < MOVE_INTERVAL / 1000) {
    return;
  }

  if (!paused) {
    moveSnake();
  }
  draw();
  lastMoveTime = currentTime;
}

function moveSnake() {
  const head = { x: snake[0].x + dx, y: snake[0].y + dy };

  // Wall collision
  if (
    head.x < 0 ||
    head.x >= canvas.width ||
    head.y < 0 ||
    head.y >= canvas.height
  ) {
    gameOver = true;
    return;
  }

  // Self collision
  for (const part of snake) {
    if (head.x === part.x && head.y === part.y) {
      gameOver = true;
      return;
    }
  }

  snake.unshift(head);

  // Eat food
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreEl.textContent = String(score);
    placeFood();
  } else {
    snake.pop();
  }
}

function draw() {
  // Clear canvas
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw food
  ctx.fillStyle = '#f87171';
  ctx.fillRect(food.x, food.y, GRID - 2, GRID - 2);

  // Draw snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? '#38bdf8' : '#22d3ee';
    ctx.fillRect(part.x, part.y, GRID - 2, GRID - 2);
  });
}

function showOverlay() {
  overlayTitle.textContent = 'Game Over';
  overlayMsg.textContent = 'Final score:';
  overlayFinal.textContent = String(score);
  overlayBtn.textContent = 'Play Again';
  overlay.classList.remove('hidden');
}

function changeDirection(nextDx, nextDy) {
  // Prevent 180-degree turns
  const goingLeft = dx === -GRID;
  const goingRight = dx === GRID;
  const goingUp = dy === -GRID;
  const goingDown = dy === GRID;

  if (nextDx > 0 && !goingRight) {
    dx = GRID; dy = 0;
  } else if (nextDx < 0 && !goingLeft) {
    dx = -GRID; dy = 0;
  } else if (nextDy > 0 && !goingDown) {
    dx = 0; dy = GRID;
  } else if (nextDy < 0 && !goingUp) {
    dx = 0; dy = -GRID;
  }
}

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
    e.preventDefault();
  }

  switch (e.key) {
    case 'ArrowUp':    changeDirection(0, -1); break;
    case 'ArrowDown':  changeDirection(0, 1); break;
    case 'ArrowLeft':  changeDirection(-1, 0); break;
    case 'ArrowRight': changeDirection(1, 0); break;
    case ' ': paused = !paused; break;
  }
});

resetBtn.addEventListener('click', initGame);
overlayBtn.addEventListener('click', initGame);

// Start the game on load
initGame();
