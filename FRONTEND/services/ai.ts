import { GoogleGenAI } from "@google/genai";

// Get API key from environment
const getApiKey = () => {
  const key = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!key || key === 'undefined' || key === 'your_api_key_here') {
    console.error('GEMINI_API_KEY is not set or invalid');
    throw new Error('API key is not configured. Please set GEMINI_API_KEY in your .env file.');
  }
  return key;
};

// Initialize the API client lazily
let aiInstance: GoogleGenAI | null = null;
const getAI = () => {
  if (!aiInstance) {
    const apiKey = getApiKey();
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
};

export const aiService = {
  /**
   * Generates advisory content based on form inputs and optional custom statement
   */
  generateAdvisoryContent: async (title: string, crop: string, season: string, type: string, customStatement?: string) => {
    try {
      const model = 'gemini-2.0-flash';
      let prompt = `You are a senior agricultural expert. Write a concise, practical farming advisory (max 60 words) for a farmer.
      Context:
      - Title: ${title}
      - Crop: ${crop}
      - Season: ${season}
      - Type: ${type}`;

      if (customStatement) {
        prompt += `\n- Specific Focus/Problem: ${customStatement}`;
      }
      
      prompt += `\nProvide only the content of the advisory. Do not include the title or labels.`;

      const ai = getAI();
      const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
      });

      return response.text || "Could not generate content. Please try again.";
    } catch (error) {
      console.error("AI Generation Error:", error);
      return "Error connecting to AI service. Please ensure API Key is configured.";
    }
  },

  /**
   * Generates instant advice based on a search query/statement
   */
  generateInstantAdvice: async (query: string) => {
    try {
      const model = 'gemini-2.0-flash';
      const prompt = `You are an agricultural expert. A farmer is searching for advice with this query: "${query}".
      
      Provide a concise, helpful farming advisory (max 80 words) addressing this specific query. 
      If the query is not related to farming, politely ask for a farming-related question.`;

      const ai = getAI();
      const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
      });

      return response.text || "Could not generate advice. Please try again.";
    } catch (error) {
      console.error("AI Advice Error:", error);
      return "Unable to generate advice at this moment.";
    }
  },

  /**
   * Creates a chat session for the Expert Chat feature
   */
  createChatSession: () => {
    try {
      const ai = getAI();
      return ai.chats.create({
        model: 'gemini-2.0-flash',
        config: {
          systemInstruction: "You are Dr. Green, a friendly and knowledgeable agricultural expert for AgriWise. You assist farmers with crop management, pest control, irrigation, and weather-related decisions. Keep your advice practical, easy to understand, and empathetic to the challenges of farming. If asked about non-farming topics, politely steer the conversation back to agriculture.",
        },
      });
    } catch (error) {
      console.error("Failed to create chat session:", error);
      throw error;
    }
  }
};