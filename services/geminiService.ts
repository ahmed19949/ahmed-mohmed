import { GoogleGenAI } from "@google/genai";
import { Story } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Story generation will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateStoryIdea = async (hero: string, setting: string, moral: string, language: 'en' | 'ar'): Promise<string> => {
  if (!API_KEY) {
    return language === 'ar'
      ? "عذراً، خدمة إنشاء القصص غير متاحة حالياً."
      : "Sorry, the story generation service is currently unavailable.";
  }

  const langInstruction = language === 'ar'
    ? "Please write the response entirely in Arabic."
    : "Please write the response entirely in English.";

  const prompt = `
    ${langInstruction}
    Generate a short and creative story idea for a children's book, suitable for ages 4-8. 
    The story must be magical and engaging.
    - Hero: ${hero}
    - Setting: ${setting}
    - Moral/Theme: ${moral}
    Please provide a response with a "Title:" and a "Plot:" summary of a few sentences.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating story idea:", error);
    return language === 'ar'
      ? "حدث خطأ أثناء إنشاء فكرة القصة. يرجى المحاولة مرة أخرى."
      : "An error occurred while generating the story idea. Please try again.";
  }
};
