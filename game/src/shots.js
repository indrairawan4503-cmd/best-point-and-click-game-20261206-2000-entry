// The screenshot scenes behind ?shot=cover|brew|win. Each one plays the real
// rules forward from a fresh morning — no staged pixels, only the game's own
// verbs in the order a player would use them — so every frame is what a short
// play session really looks like.

import { STEP } from './config.js';
import { closeDialogue, openDialogue } from './dialogue.js';
import { chooseBeans, serveCoffee, stepWorld, useGrinder, useHotspot, useStove } from './world.js';

/** Run the world forward a number of fixed steps (steam, walking, clock). */
function advance(state, seconds) {
  for (let i = 0; i < seconds / STEP; i += 1) stepWorld(state, STEP);
}

/**
 * Set `state` to the named scene (cover, brew or win; any other name is cover).
 * The state is reached by the game's own actions, in the order a player would
 * do them, so the screenshots are real renders of real play.
 */
export function stageShot(name, state) {
  // Cover: the morning as it opens. Bu Lastri gives the order, Dimas stands by
  // the counter with his coin and his empty glass, hotspots glowing.
  useHotspot(state, 'lastri');
  advance(state, 1.2);
  if (name !== 'brew' && name !== 'win') return;

  // Brew: the order is known, robusta picked from the shelf and ground fresh,
  // the kettle steaming. Bu Lastri remembers the progress.
  closeDialogue(state);
  useHotspot(state, 'beans');
  chooseBeans(state, 'robusta');
  closeDialogue(state);
  useGrinder(state);
  advance(state, 1.0);
  openDialogue(state, 'Bu Lastri', 'Bubuknya sudah wangi. Tinggal seduh di kompor, pakai gelasmu itu.');
  if (name === 'brew') return;

  // Win: the coffee is brewed and served, the safe swings open on the recipe.
  closeDialogue(state);
  useStove(state);
  serveCoffee(state);
  closeDialogue(state);
  useHotspot(state, 'safe');
  closeDialogue(state);
  advance(state, 0.8);
}
