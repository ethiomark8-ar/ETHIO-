import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateListingDescription = async (title: string, category: string, features: string[]): Promise<string> => {
  if (!process.env.API_KEY) return "Please configure your API Key to use AI features.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a compelling, professional, and short sales description for a marketplace listing in Ethiopia.
      Item: ${title}
      Category: ${category}
      Key Features: ${features.join(', ')}
      
      Keep it under 60 words. Use an enthusiastic tone.`,
    });
    return response.text || "Could not generate description.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service.";
  }
};

export const suggestPrice = async (title: string): Promise<string> => {
    if (!process.env.API_KEY) return "0";
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Suggest a realistic price range in Ethiopian Birr (ETB) for a used: ${title}. 
            Only return the number range string (e.g. "2000 - 3000"), nothing else.`,
        });
        return response.text || "0";
    } catch (e) {
        return "0";
    }
}