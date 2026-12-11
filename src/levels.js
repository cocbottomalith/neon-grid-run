// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 360,
  playerSpeed: 5.3,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Vector Zone', orbs: 8, orbSpeed: 2.35, spawnRate: 1.1 },
  { id: 2, name: 'Prism Flux', orbs: 12, orbSpeed: 2.95, spawnRate: 1.35 },
  { id: 3, name: 'Delta Ring', orbs: 16, orbSpeed: 3.65, spawnRate: 1.6 },
  { id: 4, name: 'Neon Surge', orbs: 20, orbSpeed: 4.05, spawnRate: 1.75 },
  { id: 5, name: 'Ion Cascade', orbs: 24, orbSpeed: 4.4, spawnRate: 1.9 },
];
