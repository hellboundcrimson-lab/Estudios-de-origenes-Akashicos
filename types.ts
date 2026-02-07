
export interface BirthData {
  name: string;
  date: string;
  time: string;
  location: string;
}

export interface SoulRay {
  type: 'Soul' | 'Personality' | 'Mental' | 'Astral' | 'Physical';
  rayNumber: number;
  description: string;
  talentSignature: string; // Specific talent derived from this body
  lineageInfluence: string; // Starseed/Ancient lineage affecting this specific vehicle
  energyLevel: number;
}

export interface CivilizationImprint {
  name: 'Atlantis' | 'Lemuria' | 'Hyperborea' | 'Mu' | 'Thule' | 'Other';
  connectionType: string;
  narrative: string;
  prominentAsteroid: string;
}

export interface TechnicalTalent {
  aspect: string;
  asteroid: string;
  description: string;
  soulCode: string;
}

export interface AkashicAnalysis {
  heliocentricSoulPath: string;
  geocentricPastLives: string;
  civilizationImprint: CivilizationImprint;
  starseedOrigin: {
    system: string;
    lineageDescription: string;
    fixedStarConnection: string;
    connectionMethod: string;
  };
  akashicOrigin: {
    sign: string;
    house: number;
    description: string;
  };
  asteroidsTalents: Array<{
    name: string;
    talent: string;
    impact: string;
    placement: string;
  }>;
  astronomyTalents: Array<{
    asteroid: string;
    scientificLegacy: string;
    soulInsight: string;
  }>;
  programmingTalents: TechnicalTalent[];
  soulRays: SoulRay[];
  spiritualMission: string;
}

export interface FamousPerson {
  id: string;
  name: string;
  category: 'Occultist' | 'Philosopher' | 'Leader' | 'Author' | 'Psychologist' | 'Mystic' | 'Ascended Master' | 'Political' | 'Teacher';
  era: string;
  description: string;
  notableOrigin: string;
  imageUrl: string;
}

export enum AppSection {
  Home = 'Home',
  Explorer = 'Explorer',
  FamousGallery = 'FamousGallery',
  Library = 'Library'
}
