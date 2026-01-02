
import { GoogleGenAI, Type } from "@google/genai";
import { VerseExplanation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function explainVerseForKids(verse: string): Promise<VerseExplanation | null> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain this Bible verse to a 6-year-old child in very simple, friendly language: "${verse}". Focus on God's love and practical kindness.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verse: { type: Type.STRING },
            explanation: { type: Type.STRING },
            simpleLesson: { type: Type.STRING }
          },
          required: ["verse", "explanation", "simpleLesson"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text.trim());
    }
    return null;
  } catch (error) {
    console.error("Error explaining verse:", error);
    return null;
  }
}

export async function generateDailyChallenge(): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Give me one very simple 'Act of Kindness' challenge for a child today. Maximum 15 words. Example: 'Give a big hug to someone you love.'",
    });
    return response.text.trim() || "Share a smile with someone today!";
  } catch (error) {
    return "Help a friend with a toy today!";
  }
}
