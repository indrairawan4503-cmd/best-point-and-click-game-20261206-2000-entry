// The game's state: what Dimas carries, what Bu Lastri remembers, and where the
// puzzle stands. Nothing here touches the canvas; render.js reads it, world.js
// changes it. A fresh state is the morning before any order is taken.

import { ITEMS } from './config.js';

/** A brand-new morning at the warung. */
export function createGameState() {
  return {
    // Dimas walks along the ground; walkTarget is null when he stands still.
    playerX: 180,
    walkTarget: null,
    facing: 1,
    walkBob: 0,
    // Inventory holds item ids in order; the strip always shows at least two.
    inventory: ['coin', 'glass'],
    selectedItem: null,
    // The puzzle's story steps, in order: order -> beans -> grounds -> coffee -> served.
    knowsOrder: false,
    beans: null, // 'robusta' | 'arabica' | null
    hasGrounds: false,
    hasCoffee: false,
    served: false,
    safeOpen: false,
    won: false,
    // What Bu Lastri remembers about Dimas — her lines change with these.
    memory: {
      wrongBeans: 0, // times Dimas picked arabica for Pak RT's order
      servedWrong: 0, // times he tried to serve the wrong coffee
      visits: 0, // times Dimas talked to her
    },
    // Dialogue box: { speaker, line, choices? } or null when closed.
    dialogue: null,
    // The choice list Bu Lastri is waiting on, or null.
    pendingChoice: null,
    // Floating toast line under the scene ("Kamu mengambil Biji Robusta.").
    toast: '',
    toastUntil: 0,
    // Steam / glow animation clock, seconds since boot.
    clock: 0,
    // Which hotspot the mouse or Tab is on, for the cursor and the glow.
    hovered: null,
    // How many puzzle steps Dimas has finished, for the win banner.
    stepsDone: 0,
  };
}

/** Does the inventory hold this item? */
export function hasItem(state, id) {
  return state.inventory.includes(id);
}

/** Add an item once; returns true when it was new. */
export function addItem(state, id) {
  if (state.inventory.includes(id)) return false;
  state.inventory.push(id);
  return true;
}

/** Take an item out; returns true when it was there. */
export function removeItem(state, id) {
  const at = state.inventory.indexOf(id);
  if (at < 0) return false;
  state.inventory.splice(at, 1);
  return true;
}

/** Human names for the inventory strip. */
export function inventoryNames(state) {
  return state.inventory.map((id) => ITEMS[id].name);
}

/** Show a short toast line for a few seconds. */
export function sayToast(state, text, seconds = 3) {
  state.toast = text;
  state.toastUntil = state.clock + seconds;
}
