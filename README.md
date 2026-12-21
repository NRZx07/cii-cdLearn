# Simple Snake Game

A classic Snake game built with plain HTML, CSS, and JavaScript. No frameworks, no build step — just open `index.html` in your browser and play.

## How to play

1. Open `index.html` in any modern browser.
2. Use the arrow keys to move the snake.
3. Eat the red food to grow and score points.
4. Don't hit the walls or your own tail — game over!

## Tech stack

- HTML5 (Canvas)
- CSS3
- Vanilla JavaScript

## CI/CD

This repo uses GitHub Actions:

- **CI** (`.github/workflows/ci.yml`): runs on every push and pull request — checks out the code, lints the JavaScript, and verifies the game file exists.
- **CD** (`.github/workflows/cd.yml`): deploys the game to GitHub Pages when changes are merged to `main`.

## Project structure

```
index.html        # Game page
style.css         # Styles
script.js         # Game logic
.github/
  workflows/
    ci.yml        # Continuous Integration
    cd.yml        # Continuous Deployment (GitHub Pages)
```
