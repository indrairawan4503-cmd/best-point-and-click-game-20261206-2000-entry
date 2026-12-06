// Boot and game loop for Warung Kopi Pagi. One canvas, one fixed-step loop:
// step the world, draw the scene. With ?shot=cover|brew|win the game stages a
// real play session for a screenshot instead of starting fresh.

import { FIELD, STEP } from './config.js';
import { bindInput } from './input.js';
import { drawScene } from './render.js';
import { stageShot } from './shots.js';
import { createGameState } from './state.js';
import { stepWorld } from './world.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');

const state = createGameState();
bindInput(canvas, state);

// Screenshot staging: ?shot=cover|brew|win plays the real rules forward, so the
// frame is a genuine moment of play, not a mock-up.
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(shot, state);
  // Freeze the clock for a stable frame: steam and glow hold still.
  state.clock = 2.5;
  drawScene(ctx, state);
  window.__warung = { state, shot, ready: true };
} else {
  let last = performance.now();
  let accumulator = 0;
  window.__warung = { state, shot: null, ready: true };

  function frame(now) {
    const elapsed = Math.min(0.1, (now - last) / 1000);
    last = now;
    accumulator += elapsed;
    while (accumulator >= STEP) {
      stepWorld(state, STEP);
      accumulator -= STEP;
    }
    drawScene(ctx, state);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
