// The painted scene, drawn fresh every frame on one canvas: dawn sky over the
// alley, the warung with its striped awning, Bu Lastri behind the counter, Dimas
// walking the ground, glowing hotspots with labels, the dialogue box and the
// inventory strip. No image files — every pixel is code.

import { FIELD, FONT, FONT_DISPLAY, HOTSPOTS, ITEMS, PALETTE, PLAYER } from './config.js';
import { winLine } from './dialogue.js';

const DIALOGUE = { x: 240, y: 400, w: 800, h: 108 };
const INVENTORY = { x: 240, y: 620, w: 800, h: 72 };

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** The dawn sky, sun, clouds and the rooftops across the alley. */
function drawSky(ctx, clock) {
  const sky = ctx.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, FIELD.width, 400);
  // Low sun, just clearing the roofs.
  const sunGlow = ctx.createRadialGradient(1020, 210, 10, 1020, 210, 150);
  sunGlow.addColorStop(0, 'rgba(255,217,138,0.95)');
  sunGlow.addColorStop(1, 'rgba(255,217,138,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(860, 50, 320, 320);
  ctx.fillStyle = PALETTE.sun;
  ellipse(ctx, 1020, 210, 52, 52);
  // Slow clouds.
  ctx.fillStyle = 'rgba(255,235,200,0.5)';
  for (let i = 0; i < 3; i += 1) {
    const cx = ((clock * 6 + i * 430) % 1500) - 110;
    ellipse(ctx, cx, 90 + i * 42, 90, 20);
    ellipse(ctx, cx + 55, 98 + i * 42, 70, 16);
  }
  // Far rooftops, then nearer ones, for depth.
  ctx.fillStyle = PALETTE.roofFar;
  ctx.fillRect(0, 300, 220, 100);
  ctx.beginPath(); ctx.moveTo(0, 300); ctx.lineTo(110, 258); ctx.lineTo(220, 300); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.roofNear;
  ctx.fillRect(1080, 320, 200, 80);
  ctx.beginPath(); ctx.moveTo(1080, 320); ctx.lineTo(1180, 282); ctx.lineTo(1280, 320); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2c50';
  ctx.fillRect(60, 250, 26, 60);
  ctx.fillRect(1120, 268, 24, 56);
}

/** The alley street Dimas walks on. */
function drawStreet(ctx) {
  ctx.fillStyle = PALETTE.street;
  ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
  ctx.fillStyle = PALETTE.streetLine;
  for (let x = 20; x < FIELD.width; x += 130) ctx.fillRect(x, 610, 70, 5);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(0, FIELD.groundY, FIELD.width, 10);
}

/** The warung stall: posts, striped awning, counter, shelf and jars. */
function drawStall(ctx, state) {
  // Back wall and posts.
  ctx.fillStyle = '#7c4a28';
  ctx.fillRect(60, 120, 1160, 300);
  ctx.fillStyle = '#8f5a33';
  ctx.fillRect(60, 120, 1160, 14);
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(70, 120, 22, 440);
  ctx.fillRect(1188, 120, 22, 440);
  // Striped awning with a scalloped edge.
  for (let i = 0; i < 12; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? PALETTE.awningRed : PALETTE.awningCream;
    ctx.fillRect(60 + i * 100, 96, 100, 52);
    ellipse(ctx, 60 + i * 100 + 50, 148, 50, 14);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.fillRect(60, 96, 1200, 8);
  // Sign board: WARUNG KOPI PAGI.
  ctx.fillStyle = '#2c1a0e';
  roundRect(ctx, 430, 158, 420, 44, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.winGold;
  ctx.font = `bold 26px ${FONT_DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG KOPI PAGI', 640, 189);
  ctx.textAlign = 'left';
  // Bean shelf (left): jars of beans and sacks.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(88, 330, 150, 12);
  ctx.fillRect(88, 250, 150, 12);
  ctx.fillStyle = PALETTE.jarGlass;
  for (let i = 0; i < 3; i += 1) {
    roundRect(ctx, 96 + i * 48, 288, 38, 42, 6);
    ctx.fill();
    ctx.fillStyle = i === 0 ? '#5a3a22' : i === 1 ? '#8a5a30' : '#3a2a1a';
    ctx.fillRect(100 + i * 48, 312, 30, 18);
    ctx.fillStyle = PALETTE.jarGlass;
  }
  ctx.fillStyle = '#c9a06a';
  ellipse(ctx, 130, 352, 34, 22);
  ellipse(ctx, 200, 352, 34, 22);
  ctx.fillStyle = '#2c1a0e';
  ctx.font = 'bold 13px ' + FONT;
  ctx.fillText('ROBUSTA', 104, 356);
  ctx.fillText('ARABIKA', 176, 356);
  // Counter with wood planks.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(260, 420, 780, 140);
  ctx.fillStyle = PALETTE.woodLight;
  for (let y = 436; y < 560; y += 28) ctx.fillRect(260, y, 780, 4);
  ctx.fillStyle = PALETTE.counterTop;
  ctx.fillRect(250, 408, 800, 18);
  // Hanging lamp, warm light over the counter.
  ctx.strokeStyle = '#2c1a0e';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, 148); ctx.lineTo(640, 196); ctx.stroke();
  const lampGlow = ctx.createRadialGradient(640, 220, 6, 640, 220, 120);
  lampGlow.addColorStop(0, 'rgba(255,220,140,0.55)');
  lampGlow.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(520, 100, 240, 240);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath(); ctx.moveTo(620, 196); ctx.lineTo(660, 196); ctx.lineTo(650, 226); ctx.lineTo(630, 226); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.sun;
  ellipse(ctx, 640, 226, 12, 8);
  drawGrinder(ctx, state);
  drawStove(ctx, state);
  drawSafe(ctx, state);
}

/** The hand grinder on the counter. */
function drawGrinder(ctx, state) {
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(316, 352, 78, 56);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(330, 336, 50, 14);
  ellipse(ctx, 355, 336, 26, 8);
  ctx.fillStyle = '#2c1a0e';
  ctx.beginPath(); ctx.moveTo(355, 330); ctx.lineTo(392, 318); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(392, 318); ctx.lineTo(392, 336); ctx.stroke();
  ctx.lineWidth = 1;
  // (No "halus!" label here: the toast already says the beans are ground,
  // and a label at the counter's edge would hide behind the dialogue box.)
}

/** The stove with its kettle, steam curling up. */
function drawStove(ctx, state) {
  ctx.fillStyle = '#22242c';
  ctx.fillRect(900, 380, 130, 28);
  ctx.fillStyle = '#c23a22';
  ellipse(ctx, 965, 380, 34, 10);
  // Kettle body, spout and lid.
  ctx.fillStyle = PALETTE.kettle;
  ctx.beginPath(); ctx.moveTo(920, 380); ctx.lineTo(930, 318); ctx.lineTo(1000, 318); ctx.lineTo(1010, 380); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#565b68';
  ctx.beginPath(); ctx.moveTo(1000, 330); ctx.lineTo(1032, 312); ctx.lineTo(1032, 326); ctx.lineTo(1002, 344); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ellipse(ctx, 965, 316, 14, 6);
  // Steam: three curls whose phase follows the clock.
  ctx.strokeStyle = PALETTE.steam;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i += 1) {
    const sway = Math.sin(state.clock * 1.6 + i * 2.1) * 8;
    ctx.beginPath();
    ctx.moveTo(945 + i * 18 + sway * 0.4, 312);
    ctx.quadraticCurveTo(950 + i * 18 + sway, 282, 942 + i * 18 + sway, 252);
    ctx.stroke();
  }
  ctx.lineWidth = 1;
}

/** The recipe safe under the counter, closed or swung open. */
function drawSafe(ctx, state) {
  const x = 1060;
  const y = 430;
  ctx.fillStyle = '#3c4654';
  roundRect(ctx, x, y, 130, 110, 8);
  ctx.fill();
  ctx.fillStyle = '#2a313c';
  roundRect(ctx, x + 10, y + 10, 110, 90, 5);
  ctx.fill();
  if (state.safeOpen) {
    ctx.fillStyle = '#ffd98a';
    ctx.fillRect(x + 14, y + 14, 102, 82);
    ctx.fillStyle = '#7a2e4d';
    ctx.font = 'bold 13px ' + FONT;
    ctx.fillText('RESEP', x + 40, y + 48);
    ctx.fillText('RAHASIA', x + 34, y + 68);
    ctx.fillStyle = '#3c4654';
    ctx.fillRect(x + 108, y + 10, 14, 90);
  } else {
    ctx.fillStyle = PALETTE.brass;
    ellipse(ctx, x + 65, y + 55, 16, 16);
    ctx.fillStyle = '#2a313c';
    ellipse(ctx, x + 65, y + 55, 7, 7);
    ctx.fillStyle = '#8b93a3';
    ctx.font = 'bold 12px ' + FONT;
    ctx.fillText('BRANKAS', x + 36, y + 30);
  }
}

/** Bu Lastri behind the counter: bun, kebaya, apron — readable by silhouette. */
function drawLastri(ctx, state) {
  const x = 645;
  const y = 420;
  const bob = Math.sin(state.clock * 1.2) * 2;
  // Kebaya body and apron.
  ctx.fillStyle = PALETTE.kebaya;
  ctx.beginPath(); ctx.moveTo(x - 62, y); ctx.lineTo(x - 46, y - 128); ctx.lineTo(x + 46, y - 128); ctx.lineTo(x + 62, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.apron;
  ctx.beginPath(); ctx.moveTo(x - 34, y); ctx.lineTo(x - 26, y - 104); ctx.lineTo(x + 26, y - 104); ctx.lineTo(x + 34, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7a2e4d';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 26, y - 104); ctx.lineTo(x + 26, y - 104); ctx.stroke();
  // Arms resting on the counter.
  ctx.fillStyle = PALETTE.kebaya;
  ellipse(ctx, x - 52, y - 84 + bob, 14, 34);
  ellipse(ctx, x + 52, y - 84 + bob, 14, 34);
  ctx.fillStyle = PALETTE.skin;
  ellipse(ctx, x - 54, y - 54, 12, 10);
  ellipse(ctx, x + 54, y - 54, 12, 10);
  // Head, bun and warm smile.
  ctx.fillStyle = PALETTE.skin;
  ellipse(ctx, x, y - 158 + bob, 30, 34);
  ctx.fillStyle = '#2a1c12';
  ellipse(ctx, x, y - 182 + bob, 30, 16);
  ellipse(ctx, x, y - 196 + bob, 13, 12);
  ctx.fillStyle = '#8a2e4d';
  ellipse(ctx, x, y - 196 + bob, 6, 6);
  ctx.fillStyle = '#2a1c12';
  ellipse(ctx, x - 11, y - 160 + bob, 3, 4);
  ellipse(ctx, x + 11, y - 160 + bob, 3, 4);
  ctx.strokeStyle = '#7a3a22';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y - 148 + bob, 9, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.lineWidth = 1;
  // A small gold earring and her name tag on the apron.
  ctx.fillStyle = PALETTE.winGold;
  ellipse(ctx, x - 30, y - 148 + bob, 3, 3);
  ctx.fillStyle = '#2c1a0e';
  ctx.font = 'bold 12px ' + FONT;
  ctx.fillText('BU LASTRI', x - 32, y - 88);
}

/** Dimas, the apprentice: batik shirt, walking bob, facing left or right. */
function drawPlayer(ctx, state) {
  const x = state.playerX;
  const y = PLAYER.y;
  const walking = state.walkTarget !== null;
  const bob = walking ? Math.abs(Math.sin(state.walkBob)) * 5 : Math.sin(state.clock * 2) * 1.5;
  const dir = state.facing;
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ellipse(ctx, x, y + 4, 30, 7);
  // Legs.
  ctx.fillStyle = PALETTE.pants;
  const legSwing = walking ? Math.sin(state.walkBob) * 8 : 0;
  ctx.fillRect(x - 12 + legSwing * dir, y - 52 + bob, 10, 52);
  ctx.fillRect(x + 2 - legSwing * dir, y - 52 + bob, 10, 52);
  // Batik shirt with a sash.
  ctx.fillStyle = PALETTE.batik;
  roundRect(ctx, x - 20, y - 104 + bob, 40, 56, 10);
  ctx.fill();
  ctx.fillStyle = '#f3e3c2';
  ctx.fillRect(x - 20, y - 72 + bob, 40, 8);
  ctx.fillStyle = '#ffd23e';
  ctx.fillRect(x - 3, y - 104 + bob, 6, 56);
  // Arms.
  ctx.fillStyle = PALETTE.batik;
  ellipse(ctx, x - 24, y - 78 + bob, 8, 20);
  ellipse(ctx, x + 24, y - 78 + bob, 8, 20);
  // Head and hair.
  ctx.fillStyle = PALETTE.skin;
  ellipse(ctx, x, y - 124 + bob, 17, 19);
  ctx.fillStyle = '#1c1410';
  ellipse(ctx, x, y - 136 + bob, 17, 10);
  ctx.fillStyle = '#1c1410';
  ellipse(ctx, x + 6 * dir, y - 124 + bob, 2, 3);
  ctx.strokeStyle = '#7a3a22';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 3 * dir, y - 116 + bob, 6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.lineWidth = 1;
}

/** Pulsing rings and name pills over every hotspot. */
function drawHotspots(ctx, state) {
  ctx.textAlign = 'center';
  for (const spot of HOTSPOTS) {
    const cx = spot.x + spot.w / 2;
    const cy = spot.y + spot.h / 2;
    const active = state.hovered === spot.id;
    const pulse = 1 + Math.sin(state.clock * 3 + cx) * 0.08;
    ctx.save();
    ctx.globalAlpha = active ? 0.9 : 0.55;
    ctx.strokeStyle = PALETTE.hotspot;
    ctx.lineWidth = active ? 4 : 2.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, (spot.w / 2 + 8) * pulse, (spot.h / 2 + 8) * pulse, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.setLineDash([]);
    // Name pill above the hotspot.
    ctx.font = 'bold 14px ' + FONT;
    const labelW = ctx.measureText(spot.label).width + 22;
    const lx = cx - labelW / 2;
    const ly = spot.y - 30;
    ctx.fillStyle = active ? PALETTE.hotspot : 'rgba(28,19,12,0.88)';
    roundRect(ctx, lx, ly, labelW, 24, 12);
    ctx.fill();
    ctx.fillStyle = active ? '#2c1a0e' : PALETTE.text;
    ctx.fillText(spot.label, cx, ly + 17);
    if (active) {
      ctx.fillStyle = PALETTE.muted;
      ctx.font = '12px ' + FONT;
      ctx.fillText('klik untuk memakai', cx, ly + 40);
    }
  }
  ctx.textAlign = 'left';
}

/** The small icon for one inventory item. */
function drawItemIcon(ctx, id, x, y) {
  ctx.save();
  ctx.translate(x, y);
  if (id === 'coin') {
    ctx.fillStyle = PALETTE.winGold;
    ellipse(ctx, 0, 0, 18, 18);
    ctx.strokeStyle = '#a8761a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#7a5a10';
    ctx.font = 'bold 13px ' + FONT;
    ctx.textAlign = 'center';
    ctx.fillText('Rp', 0, 5);
  } else if (id === 'glass') {
    ctx.fillStyle = 'rgba(207,227,216,0.85)';
    ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(12, -16); ctx.lineTo(8, 16); ctx.lineTo(-8, 16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8fb3a3';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (id === 'robusta' || id === 'arabica') {
    ctx.fillStyle = id === 'robusta' ? '#3a2a1a' : '#8a5a30';
    for (const [bx, by] of [[-10, -8], [8, -10], [-2, 8], [10, 6]]) ellipse(ctx, bx, by, 9, 7);
    ctx.strokeStyle = '#2a1c12';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(-10, -8, 5, 0.2, Math.PI * 0.9); ctx.stroke();
  } else if (id === 'grounds') {
    ctx.fillStyle = '#3a2a1a';
    ellipse(ctx, 0, 6, 18, 8);
    ctx.fillStyle = '#5a3a22';
    ellipse(ctx, 0, 2, 14, 6);
  } else if (id === 'coffee') {
    ctx.fillStyle = 'rgba(207,227,216,0.9)';
    ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(12, -16); ctx.lineTo(8, 16); ctx.lineTo(-8, 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4a2c14';
    ctx.beginPath(); ctx.moveTo(-10, -8); ctx.lineTo(10, -8); ctx.lineTo(7, 14); ctx.lineTo(-7, 14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = PALETTE.steam;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-4, -18); ctx.quadraticCurveTo(-8, -28, -4, -34); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(5, -18); ctx.quadraticCurveTo(9, -28, 5, -34); ctx.stroke();
  } else if (id === 'recipe') {
    ctx.fillStyle = '#f3e3c2';
    ctx.fillRect(-14, -18, 28, 36);
    ctx.strokeStyle = '#7a2e4d';
    ctx.lineWidth = 2;
    ctx.strokeRect(-14, -18, 28, 36);
    ctx.fillStyle = '#7a2e4d';
    ctx.font = 'bold 11px ' + FONT;
    ctx.textAlign = 'center';
    ctx.fillText('RESEP', 0, -2);
    ctx.fillText('★', 0, 13);
  }
  ctx.restore();
  ctx.textAlign = 'left';
}

/** The inventory strip: every carried object, named. */
function drawInventory(ctx, state) {
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, INVENTORY.x, INVENTORY.y, INVENTORY.w, INVENTORY.h, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, INVENTORY.x, INVENTORY.y, INVENTORY.w, INVENTORY.h, 10);
  ctx.stroke();
  ctx.fillStyle = PALETTE.muted;
  ctx.font = 'bold 12px ' + FONT;
  ctx.fillText('TAS DIMAS', INVENTORY.x + 16, INVENTORY.y + 24);
  let x = INVENTORY.x + 120;
  for (const id of state.inventory) {
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    roundRect(ctx, x - 30, INVENTORY.y + 10, 56, 52, 8);
    ctx.fill();
    drawItemIcon(ctx, id, x, INVENTORY.y + 36);
    ctx.font = '12px ' + FONT;
    const nameW = ctx.measureText(ITEMS[id].name).width;
    ctx.font = '11px ' + FONT;
    const blurbW = ctx.measureText(ITEMS[id].blurb).width;
    ctx.fillStyle = PALETTE.text;
    ctx.font = '12px ' + FONT;
    ctx.fillText(ITEMS[id].name, x + 34, INVENTORY.y + 30);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = '11px ' + FONT;
    ctx.fillText(ITEMS[id].blurb, x + 34, INVENTORY.y + 48);
    x += 34 + Math.max(nameW, blurbW) + 30;
    if (x > INVENTORY.x + INVENTORY.w - 40) break;
  }
  ctx.lineWidth = 1;
}

/** The dialogue box with speaker, line and choice buttons. */
function drawDialogue(ctx, state) {
  if (!state.dialogue) return;
  const d = DIALOGUE;
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, d.x, d.y, d.w, d.h, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, d.x, d.y, d.w, d.h, 12);
  ctx.stroke();
  ctx.fillStyle = PALETTE.winGold;
  ctx.font = 'bold 15px ' + FONT;
  ctx.fillText(state.dialogue.speaker, d.x + 20, d.y + 28);
  ctx.fillStyle = PALETTE.text;
  ctx.font = '17px ' + FONT;
  wrapText(ctx, state.dialogue.line, d.x + 20, d.y + 56, d.w - 40, 23);
  if (state.pendingChoice) {
    state.pendingChoice.forEach((choice, index) => {
      const bx = 340 + index * 300;
      const by = 486;
      ctx.fillStyle = PALETTE.brass;
      roundRect(ctx, bx, by, 280, 40, 20);
      ctx.fill();
      ctx.fillStyle = '#2c1a0e';
      ctx.font = 'bold 15px ' + FONT;
      ctx.textAlign = 'center';
      ctx.fillText(choice.label, bx + 140, by + 26);
      ctx.textAlign = 'left';
    });
  }
  ctx.lineWidth = 1;
}

/** Word-wrap a line inside a box. */
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, yy);
}

/** The win banner across the top of the scene. */
function drawWinBanner(ctx, state) {
  if (!state.won) return;
  ctx.fillStyle = 'rgba(28,19,12,0.82)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = PALETTE.winGold;
  ctx.font = `bold 54px ${FONT_DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.fillText('RESEP RAHASIA TERBUKA!', FIELD.width / 2, 300);
  ctx.fillStyle = PALETTE.text;
  ctx.font = '20px ' + FONT;
  ctx.fillText('Kopi Pak RT tersaji sempurna — Bu Lastri menyerahkan resep warungnya.', FIELD.width / 2, 344);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = '16px ' + FONT;
  ctx.fillText(`Langkah selesai: ${state.stepsDone} dari 4 · ${winLine(state)}`, FIELD.width / 2, 378);
  ctx.textAlign = 'left';
}

/** Draw one whole frame. */
export function drawScene(ctx, state) {
  ctx.clearRect(0, 0, FIELD.width, FIELD.height);
  drawSky(ctx, state.clock);
  drawStreet(ctx);
  drawStall(ctx, state);
  drawLastri(ctx, state);
  drawPlayer(ctx, state);
  drawHotspots(ctx, state);
  if (state.toast && state.clock < state.toastUntil) {
    ctx.fillStyle = 'rgba(28,19,12,0.9)';
    ctx.font = '15px ' + FONT;
    const w = ctx.measureText(state.toast).width + 28;
    roundRect(ctx, (FIELD.width - w) / 2, 528, w, 30, 15);
    ctx.fill();
    ctx.fillStyle = PALETTE.text;
    ctx.textAlign = 'center';
    ctx.fillText(state.toast, FIELD.width / 2, 548);
    ctx.textAlign = 'left';
  }
  drawDialogue(ctx, state);
  drawInventory(ctx, state);
  // Title ribbon, top-left, so the game names itself in every shot.
  ctx.fillStyle = 'rgba(28,19,12,0.75)';
  roundRect(ctx, 16, 12, 250, 34, 17);
  ctx.fill();
  ctx.fillStyle = PALETTE.winGold;
  ctx.font = 'bold 17px ' + FONT_DISPLAY;
  ctx.fillText('☕ Warung Kopi Pagi', 30, 35);
  drawWinBanner(ctx, state);
}
