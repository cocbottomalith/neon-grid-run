// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 380,
  playerSpeed: 5.5,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Vector Zone', orbs: 8, orbSpeed: 2.4, spawnRate: 1.15 },
  { id: 2, name: 'Prism Flux', orbs: 12, orbSpeed: 3.0, spawnRate: 1.4 },
  { id: 3, name: 'Delta Ring', orbs: 16, orbSpeed: 3.7, spawnRate: 1.65 },
  { id: 4, name: 'Neon Surge', orbs: 20, orbSpeed: 4.1, spawnRate: 1.8 },
  { id: 5, name: 'Ion Cascade', orbs: 24, orbSpeed: 4.5, spawnRate: 1.95 },
  { id: 6, name: 'Photon Storm', orbs: 28, orbSpeed: 4.8, spawnRate: 2.1 },
];
