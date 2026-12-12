const baseStats = { Vida: 220, Fuerza: 12, Defensa: 8, Agilidad: 10, Suerte: 5 };

const items = [
  { id: 'arma', name: 'Arma de práctica', image: 'assets/items/arma.png', slot: 'weapon', stats: { Fuerza: 9, Agilidad: 2 }, rarity: 'epic' },
  { id: 'casco', name: 'Casco de práctica', image: 'assets/items/casco.png', slot: 'hat', stats: { Vida: 20, Defensa: 2 }, rarity: 'rare' },
  { id: 'botas', name: 'Botas de práctica', image: 'assets/items/botas.png', slot: 'boots', stats: { Agilidad: 6 }, rarity: 'common' },
  { id: 'capa', name: 'Capa de práctica', image: 'assets/items/capa.png', slot: 'cape', stats: { Defensa: 5, Agilidad: 1 }, rarity: 'rare' },
  { id: 'cinturon', name: 'Cinturón de práctica', image: 'assets/items/cinturon.png', slot: 'belt', stats: { Fuerza: 4, Defensa: 3 }, rarity: 'common' }
];
