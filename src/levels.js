// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 390,
  playerSpeed: 5.6,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Vector Zone', orbs: 8, orbSpeed: 2.5, spawnRate: 1.2 },
  { id: 2, name: 'Prism Flux', orbs: 12, orbSpeed: 3.1, spawnRate: 1.45 },
  { id: 3, name: 'Delta Ring', orbs: 16, orbSpeed: 3.8, spawnRate: 1.7 },
  { id: 4, name: 'Neon Surge', orbs: 20, orbSpeed: 4.2, spawnRate: 1.85 },
  { id: 5, name: 'Ion Cascade', orbs: 24, orbSpeed: 4.6, spawnRate: 2.0 },
  { id: 6, name: 'Photon Storm', orbs: 28, orbSpeed: 4.9, spawnRate: 2.15 },
];
