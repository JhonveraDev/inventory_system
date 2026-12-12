const baseStats = { Vida: 220, Fuerza: 12, Defensa: 8, Agilidad: 10, Suerte: 5 };

const items = [
  { id: 'sword', name: 'Espada del alba', icon: '⚔️', slot: 'weapon', stats: { Fuerza: 9, Agilidad: 2 }, rarity: 'epic' },
  { id: 'hat', name: 'Sombrero de roble', icon: '🎩', slot: 'hat', stats: { Vida: 20, Defensa: 2 }, rarity: 'rare' },
  { id: 'boots', name: 'Botas del sendero', icon: '🥾', slot: 'boots', stats: { Agilidad: 6 }, rarity: 'common' },
  { id: 'ring', name: 'Anillo solar', icon: '💍', slot: 'ring', stats: { Suerte: 8, Vida: 10 }, rarity: 'legendary' },
  { id: 'cape', name: 'Capa de musgo', icon: '🧣', slot: 'cape', stats: { Defensa: 5, Agilidad: 1 }, rarity: 'rare' },
  { id: 'shield', name: 'Escudo viajero', icon: '🛡️', slot: 'shield', stats: { Defensa: 10, Vida: 15 }, rarity: 'epic' },
  { id: 'amulet', name: 'Amuleto lunar', icon: '📿', slot: 'amulet', stats: { Vida: 18, Suerte: 4 }, rarity: 'rare' },
  { id: 'belt', name: 'Cinturón fuerte', icon: '🧰', slot: 'belt', stats: { Fuerza: 4, Defensa: 3 }, rarity: 'common' },
  { id: 'potion', name: 'Poción de vida', icon: '🧪', slot: 'consumable', stats: {}, rarity: 'common' },
  { id: 'berry', name: 'Bayas rojas', icon: '🍒', slot: 'consumable', stats: {}, rarity: 'common' }
];
