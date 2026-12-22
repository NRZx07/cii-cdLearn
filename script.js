/**
 * Snake game — browser glue.
 *
 * Imports pure logic from game.js and handles the DOM, canvas rendering,
 * animation loop, and keyboard input.
 */

import {
  createInitialState,
  placeFood,
  moveSnake,
  changeDirection,
} from './game.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const resetBtn = document.getElementById('reset-btn');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayMsg = document.getElementById('overlay-msg');
const overlayFinal = document.getElementById('final-score');
const overlayBtn = document.getElementById('overlay-btn');

const GRID = 20;
const MOVE_INTERVAL = 150; // ms per frame

let state = createInitialState();
let animationId = null;
let lastMoveTime = 0;

function initGame() {
  state = createInitialState();
  // Ensure food is placed immediately
  state = placeFood(state);
  scoreEl.textContent = '0';
  overlay.classList.add('hidden');

  if (animationId) {
    cancelAnimationFrame(animationId);
  }

  lastMoveTime = performance.now();
  requestAnimationFrame(gameLoop);
}

function gameLoop(currentTime) {
  if (state.gameOver) {
    showOverlay();
    return;
  }

  animationId = requestAnimationFrame(gameLoop);

  const secondsSinceLastMove = (currentTime - lastMoveTime) / 1000;
  if (secondsSinceLastMove < MOVE_INTERVAL / 1000) {
    return;
  }

  state = moveSnake(state);

  if (state.food === null) {
    state = placeFood(state);
  }

  draw(state);
  lastMoveTime = currentTime;
}

function draw(state) {
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw food safely
  if (state.food) {
    ctx.fillStyle = '#f87171';
    ctx.fillRect(state.food.x, state.food.y, GRID - 2, GRID - 2);
  }

  // Draw snake
  state.snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? '#38bdf8' : '#22d3ee';
    ctx.fillRect(part.x, part.y, GRID - 2, GRID - 2);
  });

  scoreEl.textContent = String(state.score);
}

function showOverlay() {
  overlayTitle.textContent = 'Game Over';
  overlayMsg.textContent = 'Final score:';
  overlayFinal.textContent = String(state.score);
  overlayBtn.textContent = 'Play Again';
  overlay.classList.remove('hidden');
}

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
    e.preventDefault();
  }

  switch (e.key) {
    case 'ArrowUp':
      state = changeDirection(state, 0, -1);
      break;
    case 'ArrowDown':
      state = changeDirection(state, 0, 1);
      break;
    case 'ArrowLeft':
      state = changeDirection(state, -1, 0);
      break;
    case 'ArrowRight':
      state = changeDirection(state, 1, 0);
      break;
    case ' ':
      state = { ...state, paused: !state.paused };
      break;
  }
});

resetBtn.addEventListener('click', initGame);
overlayBtn.addEventListener('click', initGame);

initGame();
