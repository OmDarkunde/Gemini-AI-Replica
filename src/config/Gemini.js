import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY, // for Vite
  // OR process.env.REACT_APP_GEMINI_API_KEY if using Create React App
});

export async function generateContent(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text;
  } catch (err) {
    console.error("Error:", err);
    return "Something went wrong!";
  }
}
