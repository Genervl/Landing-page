
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getNextBotResponse = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are NextBot, the AI assistant for NextApp Solutions. 
        NextApp is a Nigerian tech company focusing on:
        1. Digital Skills (Software Dev, Cybersecurity, UI/UX).
        2. Tech Solutions (Websites, Portals, MVPs).
        3. AI Innovation Programs.
        Our goal is to win projects, attract grants, and empower African youth.
        Be professional, encouraging, and informative. If asked about contact, use info@nextapp.com.ng.
        Mention our impact: 100+ mentored in 2024.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having a bit of trouble connecting right now. Please feel free to email us at info@nextapp.com.ng!";
  }
};
