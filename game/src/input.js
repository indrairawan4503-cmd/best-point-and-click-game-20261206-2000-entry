// Mouse and keyboard: hover a hotspot and the cursor answers back, click it and
// Dimas walks over and uses it at once. Tab cycles hotspots, Enter uses the
// focused one, 1-5 jump straight to one, Esc closes dialogue, I shows the bag.

import { FIELD, HOTSPOTS } from './config.js';
import { closeDialogue } from './dialogue.js';
import { chooseBeans, returnBeans, useHotspot } from './world.js';

/** Which hotspot, if any, holds this logical point? */
export function hotspotAt(x, y) {
  for (const spot of HOTSPOTS) {
    if (x >= spot.x && x <= spot.x + spot.w && y >= spot.y && y <= spot.y + spot.h) return spot;
  }
  return null;
}

/** Convert a mouse event to logical canvas coordinates. */
export function eventPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * FIELD.width,
    y: ((event.clientY - rect.top) / rect.height) * FIELD.height,
  };
}

/** The choice buttons drawn under the dialogue box, in logical coordinates. */
export function choiceButtons(state) {
  if (!state.dialogue || !state.pendingChoice) return [];
  return state.pendingChoice.map((choice, index) => ({
    choice,
    x: 340 + index * 300,
    y: 486,
    w: 280,
    h: 40,
  }));
}

/** Wire mouse + keyboard onto the canvas. Returns a small handle for tests. */
export function bindInput(canvas, state) {
  let focusIndex = -1;

  function setCursor(spot) {
    canvas.style.cursor = spot ? 'pointer' : 'default';
  }

  function walkAndUse(spot) {
    state.walkTarget = spot.walkX;
    state.pendingUse = spot.id;
  }

  canvas.addEventListener('mousemove', (event) => {
    const point = eventPoint(canvas, event);
    const spot = hotspotAt(point.x, point.y);
    state.hovered = spot ? spot.id : null;
    setCursor(spot);
  });

  canvas.addEventListener('mouseleave', () => {
    state.hovered = null;
    setCursor(null);
  });

  canvas.addEventListener('click', (event) => {
    const point = eventPoint(canvas, event);
    // Choice buttons first: they sit over the scene while a choice waits.
    for (const button of choiceButtons(state)) {
      if (point.x >= button.x && point.x <= button.x + button.w
        && point.y >= button.y && point.y <= button.y + button.h) {
        if (button.choice.id === 'return') returnBeans(state);
        else chooseBeans(state, button.choice.id);
        return;
      }
    }
    const spot = hotspotAt(point.x, point.y);
    if (!spot) {
      // Clicking empty ground just walks Dimas there.
      state.walkTarget = Math.max(60, Math.min(FIELD.width - 60, point.x));
      state.pendingUse = null;
      return;
    }
    focusIndex = HOTSPOTS.indexOf(spot);
    walkAndUse(spot);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDialogue(state);
      return;
    }
    if (event.key >= '1' && event.key <= '5') {
      const spot = HOTSPOTS[Number(event.key) - 1];
      focusIndex = Number(event.key) - 1;
      walkAndUse(spot);
      return;
    }
    if (event.key === 'Tab') {
      event.preventDefault();
      focusIndex = (focusIndex + 1) % HOTSPOTS.length;
      state.hovered = HOTSPOTS[focusIndex].id;
      return;
    }
    if (event.key === 'Enter' && focusIndex >= 0) {
      walkAndUse(HOTSPOTS[focusIndex]);
    }
  });

  return {
    walkAndUse,
    focusHotspot(index) {
      focusIndex = index;
      state.hovered = HOTSPOTS[index].id;
    },
  };
}
