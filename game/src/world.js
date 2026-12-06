// The puzzle: one story-driven chain, each step unlocked by the one before it.
// Beans (from the shelf, chosen by the story) -> grounds (grinder) -> coffee
// (stove) -> served (Bu Lastri) -> the recipe safe opens. Nothing combines with
// anything else; the order comes from Bu Lastri's words, not from trial and error.

import { addItem, hasItem, removeItem, sayToast } from './state.js';
import {
  beansChoiceLine,
  beansPickedLine,
  closeDialogue,
  openDialogue,
  lastriGreeting,
  serveSuccessLine,
  winLine,
  wrongServeLine,
} from './dialogue.js';

/** Use a hotspot. Dimas walks there first (input.js sets walkTarget); this runs on arrival. */
export function useHotspot(state, id) {
  if (id === 'lastri') return talkToLastri(state);
  if (id === 'beans') return useBeanShelf(state);
  if (id === 'grinder') return useGrinder(state);
  if (id === 'stove') return useStove(state);
  if (id === 'safe') return useSafe(state);
  return false;
}

/** Talk to Bu Lastri: her greeting depends on what she remembers. */
export function talkToLastri(state) {
  if (state.hasCoffee && !state.served) return serveCoffee(state);
  openDialogue(state, 'Bu Lastri', lastriGreeting(state));
  return true;
}

/** The bean shelf: a real choice, robusta or arabica, with consequences. */
export function useBeanShelf(state) {
  if (state.beans === 'arabica') {
    // The wrong beans can go back on the shelf — but Bu Lastri remembers.
    openDialogue(state, 'Rak Biji Kopi', 'Kamu masih memegang biji arabika. Kembalikan ke rak dan ambil robusta?', [
      { id: 'return', label: 'Kembalikan Biji Arabika' },
    ]);
    return true;
  }
  if (state.beans) {
    sayToast(state, 'Biji sudah kamu ambil. Lanjut ke gilingan.');
    return false;
  }
  openDialogue(state, 'Rak Biji Kopi', beansChoiceLine(state), state.knowsOrder ? [
    { id: 'robusta', label: 'Ambil Biji Robusta' },
    { id: 'arabica', label: 'Ambil Biji Arabika' },
  ] : null);
  return true;
}

/** Answer the pending bean choice. */
export function chooseBeans(state, kind) {
  if (state.pendingChoice === null) return false;
  closeDialogue(state);
  if (kind === 'robusta') {
    state.beans = 'robusta';
    addItem(state, 'robusta');
    state.stepsDone += 1;
    openDialogue(state, 'Bu Lastri', beansPickedLine(state, 'robusta'));
  } else {
    state.beans = 'arabica';
    addItem(state, 'arabica');
    openDialogue(state, 'Bu Lastri', beansPickedLine(state, 'arabica'));
  }
  return true;
}

/** Put the wrong beans back and choose again — she still remembers the mistake. */
export function returnBeans(state) {
  if (!state.beans) return false;
  removeItem(state, state.beans);
  state.beans = null;
  sayToast(state, 'Biji dikembalikan ke rak. Bu Lastri tetap ingat kamu salah pilih.');
  return true;
}

/** The grinder only works on beans, and only robusta grinds into the right grounds. */
export function useGrinder(state) {
  if (state.hasGrounds) {
    sayToast(state, 'Bubuknya sudah cukup. Tinggal seduh di kompor.');
    return false;
  }
  if (state.beans === 'robusta') {
    removeItem(state, 'robusta');
    addItem(state, 'grounds');
    state.hasGrounds = true;
    state.stepsDone += 1;
    sayToast(state, 'Kriiik… kriiik… Biji robusta jadi bubuk halus. Wanginya naik!');
    return true;
  }
  if (state.beans === 'arabica') {
    sayToast(state, 'Gilingan berputar, tapi Bu Lastri menggeleng: arabika bukan pesanan Pak RT.');
    return false;
  }
  sayToast(state, 'Gilingan kosong. Ambil biji dulu dari rak.');
  return false;
}

/** The stove brews tubruk from grounds, in the empty glass, with palm sugar. */
export function useStove(state) {
  if (state.hasCoffee) {
    sayToast(state, 'Kopi sudah jadi, masih panas. Antar ke Bu Lastri.');
    return false;
  }
  if (!state.hasGrounds) {
    sayToast(state, 'Ceret mendidih, tapi belum ada bubuk. Giling biji dulu.');
    return false;
  }
  removeItem(state, 'grounds');
  removeItem(state, 'glass');
  addItem(state, 'coffee');
  state.hasCoffee = true;
  state.stepsDone += 1;
  sayToast(state, 'Air mendidih dituang, gula aren larut… Kopi tubruk Pak RT jadi!');
  return true;
}

/** Serve the coffee to Bu Lastri; only the right coffee opens the safe. */
export function serveCoffee(state) {
  if (!state.hasCoffee) {
    openDialogue(state, 'Bu Lastri', wrongServeLine(state));
    return false;
  }
  removeItem(state, 'coffee');
  state.served = true;
  state.stepsDone += 1;
  openDialogue(state, 'Bu Lastri', serveSuccessLine(state));
  return true;
}

/** The recipe safe: locked until the order is served, then it swings open. */
export function useSafe(state) {
  if (state.won) {
    sayToast(state, 'Resep rahasia sudah di tanganmu. Warung ini warisanmu juga.');
    return false;
  }
  if (!state.served) {
    sayToast(state, 'Brankas terkunci. Bu Lastri: "Resep cuma buat yang bisa bikin kopi Pak RT."');
    return false;
  }
  state.safeOpen = true;
  state.won = true;
  addItem(state, 'recipe');
  openDialogue(state, 'Bu Lastri', winLine(state));
  return true;
}

/** Advance the world one fixed step: walking, toast expiry, steam clock. */
export function stepWorld(state, dt) {
  state.clock += dt;
  if (state.toast && state.clock > state.toastUntil) state.toast = '';
  if (state.walkTarget !== null) {
    const speed = 260;
    const dx = state.walkTarget - state.playerX;
    const move = Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
    state.playerX += move;
    state.facing = dx >= 0 ? 1 : -1;
    state.walkBob += dt * 10;
    if (Math.abs(state.walkTarget - state.playerX) < 2) {
      state.playerX = state.walkTarget;
      state.walkTarget = null;
      const pending = state.pendingUse;
      state.pendingUse = null;
      if (pending) useHotspot(state, pending);
    }
  }
}
