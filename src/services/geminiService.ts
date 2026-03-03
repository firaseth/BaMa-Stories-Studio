import { GoogleGenAI, Type } from "@google/genai";
import { Episode } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const generateEpisode = async (prompt: string): Promise<Episode> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a complete production-ready episode for "BaMa Stories" based on the following prompt: ${prompt}. 
    Follow the "BaMa Stories" brand guidelines: Warm, calm, imaginative, emotionally intelligent. 
    Target audience: Children ages 4-8. 
    Strict rules: No violence, no dark themes, simple vocabulary, short sentences.
    Mandatory structure: Hook, Setup, Conflict, Turning Point, Resolution, Moral.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              overview: { type: Type.STRING },
              moral: { type: Type.STRING },
              ageRange: { type: Type.STRING },
              hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["summary", "overview", "moral", "ageRange", "hashtags"],
          },
          script: {
            type: Type.OBJECT,
            properties: {
              hook: { type: Type.STRING },
              setup: { type: Type.STRING },
              conflict: { type: Type.STRING },
              turningPoint: { type: Type.STRING },
              resolution: { type: Type.STRING },
              moral: { type: Type.STRING },
            },
            required: ["hook", "setup", "conflict", "turningPoint", "resolution", "moral"],
          },
          storyboard: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sceneNumber: { type: Type.NUMBER },
                backgroundDescription: { type: Type.STRING },
                characterPositionAndExpression: { type: Type.STRING },
                cameraFraming: { type: Type.STRING },
                animationMovement: { type: Type.STRING },
                durationSeconds: { type: Type.NUMBER },
                narration: { type: Type.STRING },
              },
              required: ["sceneNumber", "backgroundDescription", "characterPositionAndExpression", "cameraFraming", "animationMovement", "durationSeconds", "narration"],
            },
          },
          characterDesignSheet: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                age: { type: Type.STRING },
                physicalDescription: { type: Type.STRING },
                clothing: { type: Type.STRING },
                personalityTraits: { type: Type.ARRAY, items: { type: Type.STRING } },
                emotionalExpressions: { type: Type.ARRAY, items: { type: Type.STRING } },
                colorPalette: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["name", "age", "physicalDescription", "clothing", "personalityTraits", "emotionalExpressions", "colorPalette"],
            },
          },
          thumbnailConcept: {
            type: Type.OBJECT,
            properties: {
              mainCharacterEmotion: { type: Type.STRING },
              backgroundConcept: { type: Type.STRING },
              textOverlay: { type: Type.STRING },
              visualFocalPoint: { type: Type.STRING },
            },
            required: ["mainCharacterEmotion", "backgroundConcept", "textOverlay", "visualFocalPoint"],
          },
          soundDesignPlan: {
            type: Type.OBJECT,
            properties: {
              backgroundMusicMood: { type: Type.STRING },
              soundEffects: { type: Type.ARRAY, items: { type: Type.STRING } },
              audioNormalization: { type: Type.STRING },
            },
            required: ["backgroundMusicMood", "soundEffects", "audioNormalization"],
          },
        },
        required: ["title", "description", "script", "storyboard", "characterDesignSheet", "thumbnailConcept", "soundDesignPlan"],
      },
    },
  });

  return JSON.parse(response.text);
};
