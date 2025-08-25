import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold, Content } from "@google/generative-ai";
import { Message, AIModel } from '../types';

interface AIResponse {
  content: string;
}

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

class AIService {
  private geminiAI: GoogleGenerativeAI | null = null;
  private apiKey: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (this.apiKey && this.apiKey !== "YOUR_API_KEY") {
      this.geminiAI = new GoogleGenerativeAI(this.apiKey);
    }
  }

  private isConfigured(): boolean {
    return this.geminiAI !== null;
  }

  async generateResponse(
    messages: ChatMessage[], 
    model: AIModel,
    onStream: (chunk: string) => void
  ): Promise<AIResponse> {
    if (!this.isConfigured()) {
      const errorMessage = "AI Service is not configured. Please add your Gemini API key to the `.env` file.";
      onStream(errorMessage);
      return { content: errorMessage };
    }
    
    if (model !== 'gemini') {
        const unsupportedMessage = `The **${model.toUpperCase()}** model is not yet connected. Switching to Gemini.`;
        onStream(unsupportedMessage);
        await new Promise(res => setTimeout(res, 1500));
    }

    return this.generateWithGemini(messages, onStream);
  }

  private async generateWithGemini(
    messages: ChatMessage[],
    onStream: (chunk: string) => void
  ): Promise<AIResponse> {
    if (!this.geminiAI) throw new Error("Gemini AI not initialized");

    const geminiModel = this.geminiAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const firstUserMessageIndex = messages.findIndex(msg => msg.role === 'user');

    if (firstUserMessageIndex === -1) {
      const errorMessage = "Cannot start a conversation without a user message.";
      onStream(errorMessage);
      return { content: errorMessage };
    }
    
    const relevantMessages = messages.slice(firstUserMessageIndex);

    const historyForAPI: Content[] = relevantMessages.slice(0, -1).map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
    }));

    const lastMessage = relevantMessages[relevantMessages.length - 1];

    const sanitizedHistory: Content[] = [];
    if (historyForAPI.length > 0) {
        let lastRole = '';
        for (const message of historyForAPI) {
            if (message.role !== lastRole) {
                sanitizedHistory.push(message);
                lastRole = message.role;
            } else {
                const lastSanitizedMessage = sanitizedHistory[sanitizedHistory.length - 1];
                if (lastSanitizedMessage) {
                    lastSanitizedMessage.parts[0].text += `\n\n${message.parts[0].text}`;
                }
            }
        }
    }

    try {
        const chat = geminiModel.startChat({
            history: sanitizedHistory,
            generationConfig: {
                maxOutputTokens: 2048,
            },
            safetySettings: [
                { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
                { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
                { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
                { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
            ]
        });

        const result = await chat.sendMessageStream(lastMessage.content);
        
        let fullResponse = '';
        for await (const chunk of result.stream) {
            const chunkText = chunk.text();
            fullResponse += chunkText;
            onStream(fullResponse);
        }

        return { content: fullResponse };

    } catch (error) {
      console.error("Error generating response with Gemini:", error);
      const errorMessage = `An error occurred while communicating with the AI. Please check your API key and try again. Details: ${error instanceof Error ? error.message : 'Unknown error'}`;
      onStream(errorMessage);
      return { content: errorMessage };
    }
  }
}

export const aiService = new AIService();
