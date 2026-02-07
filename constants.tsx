
import React from 'react';
import { FamousPerson } from './types';

export const FAMOUS_FIGURES: FamousPerson[] = [
  // --- Occult Authors & Grimoire Masters ---
  {
    id: 'aleister-crowley',
    name: 'Aleister Crowley',
    category: 'Occultist',
    era: '20th Century',
    description: 'Prophet of Thelema and author of The Book of the Law. Master of Magick and the Tarot.',
    notableOrigin: 'Heliocentric Mars in Scorpio / Fixed Star Antares',
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    id: 'eliphas-levi',
    name: 'Eliphas Lévi',
    category: 'Occultist',
    era: '19th Century',
    description: 'Transcendent magician who bridged Kabbalah and modern Western occultism. Defined the Baphomet symbol.',
    notableOrigin: 'Fixed Star Spica & Asteroid Pallas Alignment',
    imageUrl: 'https://images.unsplash.com/photo-1533230408708-8f9f91d1235a?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    id: 'dion-fortune',
    name: 'Dion Fortune',
    category: 'Mystic',
    era: '20th Century',
    description: 'Psychic researcher and author of "The Cosmic Doctrine". Founder of the Fraternity of the Inner Light.',
    notableOrigin: 'Sirius Connection & Asteroid Psyche Integration',
    imageUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    id: 'alice-bailey',
    name: 'Alice A. Bailey',
    category: 'Teacher',
    era: '20th Century',
    description: 'Messenger for the Tibetan Master Djwhal Khul. Defined the modern understanding of the Seven Rays.',
    notableOrigin: 'Heliocentric Saturn in Aquarius / Ray II Soul',
    imageUrl: 'https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    id: 'israel-regardie',
    name: 'Israel Regardie',
    category: 'Author',
    era: '20th Century',
    description: 'Chronicler of the Golden Dawn and pioneer of integrating psychology with occult practice.',
    notableOrigin: 'Fixed Star Regulus / Heliocentric Mercury Mastery',
    imageUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=400&h=500'
  },

  // --- Ancient World: Philosophers & Leaders ---
  {
    id: 'akhenaten',
    name: 'Akhenaten',
    category: 'Leader',
    era: 'Ancient Egypt',
    description: 'Pharaoh who introduced monotheism (Atenism), seeking the solar source of all existence.',
    notableOrigin: 'Heliocentric Earth in Leo / Alignment with Sirius',
    imageUrl: 'https://images.unsplash.com/photo-1599114166624-392e9237f362?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    id: 'pythagoras',
    name: 'Pythagoras',
    category: 'Philosopher',
    era: 'Ancient Greece',
    description: 'Master of sacred geometry and music of the spheres, linking math to the soul.',
    notableOrigin: 'Asteroid Pallas & Harmonic Star Vibrations',
    imageUrl: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    id: 'plato',
    name: 'Plato',
    category: 'Philosopher',
    era: 'Classical Greece',
    description: 'Theorist of the World of Forms and the eternal nature of the human soul.',
    notableOrigin: 'Spica & Fixed Star Arcturus',
    imageUrl: 'https://images.unsplash.com/photo-1564391779229-c436f8198c85?auto=format&fit=crop&q=80&w=400&h=500'
  },
  
  // --- Ascended Masters & Spiritual Teachers ---
  {
    id: 'saint-germain',
    name: 'Count of St. Germain',
    category: 'Ascended Master',
    era: 'Various (Eternal)',
    description: 'Alchemist and immortal master of the Seventh Ray, the Violet Flame of Transformation.',
    notableOrigin: 'Aquarian Age Regent & Asteroid Psyche Mastery',
    imageUrl: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    id: 'koot-hoomi',
    name: 'Master Koot Hoomi',
    category: 'Ascended Master',
    era: 'Theosophical History',
    description: 'Master of the Second Ray (Love-Wisdom), teacher to the Theosophical Society.',
    notableOrigin: 'Pleiadian Synthesis & 2nd Ray Soul Signature',
    imageUrl: 'https://images.unsplash.com/photo-1519834785169-98be25ec3f8a?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    id: 'maitreya',
    name: 'Maitreya',
    category: 'Ascended Master',
    era: 'Future/Universal',
    description: 'The World Teacher expected by many traditions to bring a new age of peace.',
    notableOrigin: 'Solar Logos Synthesis / Heart of the Sun',
    imageUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=400&h=500'
  },

  // --- Political & Spiritual Leaders ---
  {
    id: 'gandhi',
    name: 'Mahatma Gandhi',
    category: 'Political',
    era: '20th Century',
    description: 'Leader who fused political activism with profound spiritual non-violence (Satyagraha).',
    notableOrigin: 'Spica & Heliocentric Earth in Libra (Balance)',
    imageUrl: 'https://images.unsplash.com/photo-1582234373408-25164101c5cc?auto=format&fit=crop&q=80&w=400&h=500'
  },
  {
    id: 'joan-of-arc',
    name: 'Joan of Arc',
    category: 'Mystic',
    era: '15th Century',
    description: 'Visionary and warrior who channeled angelic guidance for national liberation.',
    notableOrigin: 'Asteroid Vesta & Fixed Star Algol (Mars Connection)',
    imageUrl: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?auto=format&fit=crop&q=80&w=400&h=500'
  }
];

export const ASTEROIDS_LIST = [
  "Ceres (Nurturing & Abundance)",
  "Pallas (Strategy & Wisdom)",
  "Juno (Commitment & Soulmates)",
  "Vesta (Sacred Focus & Devotion)",
  "Chiron (The Wounded Healer)",
  "Psyche (Soul Metamorphosis)",
  "Eros (Creative Passion)",
  "Hygeia (Holistic Wellness)"
];

export const STARSEED_TYPES = [
  "Sirian",
  "Pleiadian",
  "Arcturian",
  "Andromedan",
  "Orion",
  "Lyran",
  "Vegian",
  "Draconian (Light)"
];
