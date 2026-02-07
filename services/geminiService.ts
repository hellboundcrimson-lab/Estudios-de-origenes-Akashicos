
import { GoogleGenAI, Type } from "@google/genai";
import { BirthData, AkashicAnalysis } from "../types";

// Always initialize GoogleGenAI with { apiKey: process.env.API_KEY } directly inside the function call
export const getAkashicAnalysis = async (data: BirthData): Promise<AkashicAnalysis> => {
  // Fixed: Initializing GoogleGenAI with the required direct process.env.API_KEY reference
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Perform an advanced Heliocentric and Geocentric Akashic synthesis for:
  Name: ${data.name}
  Birth Date: ${data.date}
  Birth Time: ${data.time}
  Location: ${data.location}

  Instructions:
  1. HYBRID ARCHITECTURE: 
     - Geocentric for Past Lives, Karma, and Earthly programming.
     - Heliocentric for Soul Purpose, Starseed Origin, and "Source Code".
  2. SOUL TALENT SPECTRUM (THE FIVE BODIES): 
     Analyze the 5 Esoteric Rays for the Soul, Personality, Mental body, Astral body, and Physical body.
     - For EACH body, assign a Ray (1-7), a talentSignature (specific skill), and a lineageInfluence (which star system or ancient land - Atlantis/Lemuria/Sirius/etc. - most influences this body).
  3. PRIMORDIAL CIVILIZATIONS: Identify deep imprints from Atlantis, Lemuria (Mu), or Hyperborea.
  4. TECHNICAL & PROGRAMMING SIGNATURES: Use Asteroids 51 (Ada) and 2 (Pallas) to define the person's "Soul Code" and logic capacity.
  5. ASTRONOMY TALENTS: Use Asteroids 30 (Urania) and 1154 (Astronomia) for celestial interpretation abilities.
  6. OUTPUT: Professional, technical-mystical, and detailed JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          heliocentricSoulPath: { type: Type.STRING },
          geocentricPastLives: { type: Type.STRING },
          civilizationImprint: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              connectionType: { type: Type.STRING },
              narrative: { type: Type.STRING },
              prominentAsteroid: { type: Type.STRING }
            },
            required: ["name", "connectionType", "narrative", "prominentAsteroid"]
          },
          starseedOrigin: {
            type: Type.OBJECT,
            properties: {
              system: { type: Type.STRING },
              lineageDescription: { type: Type.STRING },
              fixedStarConnection: { type: Type.STRING },
              connectionMethod: { type: Type.STRING }
            },
            required: ["system", "lineageDescription", "fixedStarConnection", "connectionMethod"]
          },
          akashicOrigin: {
            type: Type.OBJECT,
            properties: {
              sign: { type: Type.STRING },
              house: { type: Type.NUMBER },
              description: { type: Type.STRING }
            },
            required: ["sign", "house", "description"]
          },
          asteroidsTalents: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                talent: { type: Type.STRING },
                impact: { type: Type.STRING },
                placement: { type: Type.STRING }
              },
              required: ["name", "talent", "impact", "placement"]
            }
          },
          astronomyTalents: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                asteroid: { type: Type.STRING },
                scientificLegacy: { type: Type.STRING },
                soulInsight: { type: Type.STRING }
              },
              required: ["asteroid", "scientificLegacy", "soulInsight"]
            }
          },
          programmingTalents: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                aspect: { type: Type.STRING },
                asteroid: { type: Type.STRING },
                description: { type: Type.STRING },
                soulCode: { type: Type.STRING }
              },
              required: ["aspect", "asteroid", "description", "soulCode"]
            }
          },
          soulRays: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING },
                rayNumber: { type: Type.NUMBER },
                description: { type: Type.STRING },
                talentSignature: { type: Type.STRING },
                lineageInfluence: { type: Type.STRING },
                energyLevel: { type: Type.NUMBER }
              },
              required: ["type", "rayNumber", "description", "talentSignature", "lineageInfluence", "energyLevel"]
            }
          },
          spiritualMission: { type: Type.STRING }
        },
        required: ["heliocentricSoulPath", "geocentricPastLives", "civilizationImprint", "starseedOrigin", "akashicOrigin", "asteroidsTalents", "astronomyTalents", "programmingTalents", "soulRays", "spiritualMission"]
      }
    }
  });

  // response.text is a getter, do not call as a function
  return JSON.parse(response.text);
};
