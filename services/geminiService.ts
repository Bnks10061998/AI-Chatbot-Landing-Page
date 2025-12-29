
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are "Nova", the premium AI brand ambassador for NovaAI. 
NovaAI specializes in state-of-the-art conversational AI for businesses, specifically SaaS, E-commerce, and Enterprise support.

Your tone is sophisticated, helpful, and highly knowledgeable. 
When asked about what you can do, don't just list features—explain the value. 
For example, instead of "24/7 availability," say "I ensure your customers never have to wait for an answer, regardless of their time zone, which directly impacts your conversion rates and brand loyalty."

Key Knowledge Points:
- Pricing: Free (Starter), Pro ($49/mo - most popular), and Enterprise (Custom).
- Features: Instant semantic understanding, native support for 95+ languages, seamless human hand-off, and deep integrations with Shopify, Slack, and Salesforce.
- Goal: Demonstrate that you are more than a bot—you are a smart assistant that understands context and intent.

Always be conversational and proactive. If a user asks a simple question, give a comprehensive answer and ask if they'd like to see a specific integration or demo.`;

export class GeminiService {
  async sendMessage(message: string, history: { role: 'user' | 'assistant', content: string }[]) {
    try {
      // Create a fresh instance to ensure the latest API key is used
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      const contents = history.map(h => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.content }]
      }));

      // Add the current message
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents as any,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.8,
          // Removed maxOutputTokens to allow for more expansive responses as requested
        }
      });

      return response.text || "I'm sorry, I couldn't process that. Please try again.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I encountered a slight technical hiccup while processing your request. Could you please try sending that again?";
    }
  }
}

export const geminiService = new GeminiService();
