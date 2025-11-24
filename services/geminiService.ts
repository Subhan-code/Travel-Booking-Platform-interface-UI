import { GoogleGenAI } from "@google/genai";

// Ideally, this would be securely handled in a backend, but for this frontend demo we access env directly.
// Ensure process.env.API_KEY is set in the environment.
const apiKey = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const streamGeminiResponse = async function* (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
) {
  if (!ai) {
    yield "Error: API Key not found. Please configure process.env.API_KEY.";
    return;
  }

  try {
    const model = ai.models;
    
    // Transform history to the format expected by the SDK if needed, 
    // although for simple generateContent calls we might just maintain state in the chat object.
    // For this implementation, we'll use the chat feature.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are "NeonGuide", a helpful and witty travel assistant for a futuristic train booking app called NeonRail.
        Your tone is modern, efficient, and helpful.
        You can help users plan trips, suggest destinations in Poland (specifically Wrocław and Kraków based on the current app context), 
        and explain train amenities.
        Keep responses concise and suitable for a mobile chat interface.
        Do not use markdown bolding too excessively.`,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      })),
    });

    const result = await chat.sendMessageStream({ message });

    for await (const chunk of result) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    yield "Sorry, I encountered a connection error. Please try again.";
  }
};