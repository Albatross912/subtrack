import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API Key not found in process.env.API_KEY");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const sendMessageToGemini = async (message: string, history: string[] = []) => {
  const ai = getClient();
  if (!ai) return "Please configure your API Key to use the AI assistant.";

  try {
    const model = "gemini-2.5-flash"; 
    // We simulate a financial assistant persona
    const systemInstruction = "You are a helpful financial assistant named SubTrack AI. You help users manage subscriptions, save money, and understand their expenses. Keep answers concise and helpful.";
    
    const response = await ai.models.generateContent({
      model,
      contents: message,
      config: {
        systemInstruction,
      }
    });

    return response.text || "I couldn't generate a response.";
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Sorry, I'm having trouble connecting to the server right now.";
  }
};
