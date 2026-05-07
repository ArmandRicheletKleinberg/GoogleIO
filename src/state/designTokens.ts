export const COLORS_GOOGLE = {
  blue: '#4285F4', red: '#EA4335', yellow: '#FBBC04', green: '#34A853',
  goldChampagne: '#d4af37', goldVivid: '#f4c542', goldEmissive: '#ffd24a',
  cream: '#fff2c8', deepBlack: '#050208', chromeSilver: '#d8d8de',
  ledRed: '#d92e2e',
} as const;

export const CABINET_DIMS = {
  bodyWidth: 2.6,
  bodyHeight: 2.8,
  bodyDepth: 1.0,
  crownPeakHeight: 0.4,         // additional height above the arch
  pilasterWidth: 0.22,
  pilasterDepth: 0.18,
  trayWidth: 3.0,               // wider than body (flared)
  trayHeight: 0.35,
  trayDepth: 0.55,
  reelWindowWidth: 1.85,
  reelWindowHeight: 0.95,
  reelWindowFrameThickness: 0.08,
  winLineThickness: 0.012,
} as const;

export const CABINET_COLORS = {
  goldHighlight: '#fde287',     // brightest gold (catchlights)
  goldMid: '#f4c542',           // base gold
  goldDeep: '#d4af37',          // shadow gold
  goldRecess: '#8a6b1c',        // very deep shadow in carvings
  redAccent: '#d92e2e',         // lever, win line, JACKPOT text
  redDeep: '#8b0000',           // shadow side of red
  cream: '#fff2c8',             // text on gold
  ivoryGlow: '#ffe9b4',         // subtle inner glow
} as const;

export const ENVIRONMENT_PRESET = 'warehouse';

export const COUNTDOWN_TIMING = {
  PER_DIGIT_MS: 700,        // Time each digit (10..1) is on screen
  GAP_BETWEEN_DIGITS_MS: 50,
  FINAL_PAUSE_MS: 300,      // Beat before the final spin
  FINAL_SPIN_MS: 800,       // Final spin landing on 10
  FINAL_JACKPOT_HOLD_MS: 500,
  TRANSFORM_MS: 1500,       // 10 → I/O morph
  FREEZE_MS: Infinity,      // Hold I/O forever
} as const;

export const SOCIAL_HANDLE = '@armand_rk';
