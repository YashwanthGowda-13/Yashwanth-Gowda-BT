import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const generateDramaDescription = async (dramaName: string, category: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Write a poetic and traditional description for a rural Indian theatre drama titled "${dramaName}" in the "${category}" category. Focus on the cultural essence and dramatic appeal. Keep it under 100 words.`
  });
  return response.text || "";
};

export const generateCastIntro = async (castNames: string[]) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Create a grand and theatrical introduction for these actors in a rural theatre play: ${castNames.join(", ")}. Make it sound like a formal stage announcement.`
  });
  return response.text || "";
};

export const generateThankYouReply = async (userComment: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Write a humble and gracious "thank you" reply in a traditional theatrical style to this audience comment: "${userComment}". Keep it brief and polite.`
  });
  return response.text || "";
};
