import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface StoryScene {
  title: string;
  description: string;
  visualTrick: string;
  emotion: string;
}

export interface Storyboard {
  title: string;
  hook: string;
  scenes: StoryScene[];
  recreationTips: string[];
}

export async function generateStoryboard(prompt: string): Promise<Storyboard> {
  const result = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Design a silent cartoon storyboard in the style of HL MeowMeow for the following prompt: "${prompt}".
    
    The style features:
    - Silent storytelling (no voice).
    - Expressive, exaggerated character reactions (cats, cute animals).
    - Emotional arcs (sadness -> empathy -> happiness).
    - Fast pacing (short 2-5 second scenes).
    - Visual tricks like impact frames, speed lines, or floating hearts.
    
    Provide the response as a JSON object matching this structure:
    {
      "title": "Story Title",
      "hook": "The opening curiosity hook",
      "scenes": [
        {
          "title": "Scene name",
          "description": "Visual details of what happens",
          "visualTrick": "A specific visual storytelling trick used here",
          "emotion": "The core emotion of this scene"
        }
      ],
      "recreationTips": ["Tip 1", "Tip 2"]
    }`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          hook: { type: Type.STRING },
          scenes: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                visualTrick: { type: Type.STRING },
                emotion: { type: Type.STRING }
              },
              required: ["title", "description", "visualTrick", "emotion"]
            }
          },
          recreationTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["title", "hook", "scenes", "recreationTips"]
      }
    }
  });

  try {
    return JSON.parse(result.text || "{}") as Storyboard;
  } catch (error) {
    console.error("Failed to parse storyboard JSON:", error);
    throw new Error("Failed to generate a valid storyboard.");
  }
}
