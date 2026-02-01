import { Rocket } from '../types/rocket';

export const INITIAL_ROCKETS: Rocket[] = [
  // Seviye 1 - Taşıyıcı Roketler
  {
    id: 'cargo-1',
    name: 'Atlas I',
    category: 'cargo',
    level: 1,
    progress: 0,
    maxProgress: 100,
    image: '/images/atlas1.png',
    description: 'Temel yük taşıma kapasitesine sahip ilk nesil roket.',
    unlocked: true,
  },
  {
    id: 'cargo-2',
    name: 'Atlas II',
    category: 'cargo',
    level: 2,
    progress: 0,
    maxProgress: 100,
    image: '/images/atlas2.png',
    description: 'Geliştirilmiş taşıma kapasitesi.',
    unlocked: false,
    requiredRocketId: 'cargo-1',
  },
  // Seviye 1 - Keşif Roketleri
  {
    id: 'explorer-1',
    name: 'Voyager',
    category: 'explorer',
    level: 1,
    progress: 0,
    maxProgress: 100,
    image: '/images/voyager.png',
    description: 'Uzay keşfi için tasarlanmış temel roket.',
    unlocked: true,
  },
  // Seviye 1 - Askeri Roketler
  {
    id: 'military-1',
    name: 'Defender',
    category: ' military ',
    level: 1,
    progress: 0,
    maxProgress: 100,
    image: '/images/defender.png',
    description: 'Savunma amaçlı kullanılan ilk nesil askeri roket.',
    unlocked: true,
  },
  // ...daha fazla roket ekleyebilirsin...
];