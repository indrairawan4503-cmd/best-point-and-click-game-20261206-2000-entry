// Every tuning number, colour and layout rect in one place. The scene is a fixed
// 1280x720 logical canvas; the renderer scales it to the window, so no rule below
// depends on the screen size. All art is drawn in code — no image files, no network.

export const FIELD = { width: 1280, height: 720, groundY: 560 };

/** Fixed step for walking and timers, in seconds. */
export const STEP = 1 / 60;

/** Dimas, the apprentice, walks along the ground line in front of the counter. */
export const PLAYER = { width: 46, height: 118, speed: 260, startX: 180, y: 560 };

/** Hotspot ids, in Tab order. x/y/w/h are logical canvas pixels. */
export const HOTSPOTS = [
  { id: 'beans', label: 'Rak Biji Kopi', x: 88, y: 150, w: 150, h: 190, walkX: 170 },
  { id: 'grinder', label: 'Gilingan Kopi', x: 300, y: 330, w: 110, h: 90, walkX: 360 },
  { id: 'stove', label: 'Kompor & Ceret', x: 880, y: 300, w: 170, h: 120, walkX: 950 },
  { id: 'safe', label: 'Brankas Resep', x: 1060, y: 430, w: 130, h: 110, walkX: 1120 },
  { id: 'lastri', label: 'Bu Lastri', x: 560, y: 180, w: 170, h: 240, walkX: 640 },
];

/** Inventory items, keyed by id. `icon` is drawn by render.js. */
export const ITEMS = {
  coin: { name: 'Koin Rp5.000', blurb: 'Uang kembalian warung.' },
  glass: { name: 'Gelas Kosong', blurb: 'Gelas beling buat kopi tubruk.' },
  robusta: { name: 'Biji Robusta', blurb: 'Biji kopi robusta, pahit mantap.' },
  arabica: { name: 'Biji Arabika', blurb: 'Biji kopi arabika, asam wangi.' },
  grounds: { name: 'Bubuk Kopi', blurb: 'Robusta segar digiling halus.' },
  coffee: { name: 'Kopi Tubruk Panas', blurb: 'Robusta + gula aren, buat Pak RT.' },
  recipe: { name: 'Resep Rahasia', blurb: 'Resep kopi Bu Lastri, akhirnya!' },
};

/** The dawn palette of the alley: warm amber light against cool blue shadow. */
export const PALETTE = {
  skyTop: '#2b3a6b',
  skyMid: '#e88a4a',
  skyLow: '#f7c873',
  sun: '#ffd98a',
  roofFar: '#4a3560',
  roofNear: '#5d3a4a',
  street: '#6b543a',
  streetLine: '#54402c',
  awningRed: '#b83a2e',
  awningCream: '#f3e3c2',
  woodDark: '#6e4526',
  wood: '#8a5a30',
  woodLight: '#a9743f',
  counterTop: '#c98f4e',
  jarGlass: '#cfe3d8',
  brass: '#d9a441',
  kettle: '#3c3f4a',
  steam: 'rgba(255,255,255,0.55)',
  kebaya: '#7a2e4d',
  apron: '#f3e3c2',
  skin: '#c98d5f',
  skinDark: '#a06a42',
  batik: '#2e6b7a',
  pants: '#33302e',
  panel: 'rgba(28,19,12,0.92)',
  panelEdge: '#d9a441',
  text: '#f5e6c8',
  muted: '#cbb28a',
  hotspot: '#ffd23e',
  hotspotGlow: 'rgba(255,210,62,0.35)',
  winGold: '#ffd23e',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';
