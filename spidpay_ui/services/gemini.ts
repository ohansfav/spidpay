
import { GoogleGenAI, Type } from "@google/genai";
import { PaymentIntent, ScamAnalysis, DealAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const parsePaymentIntent = async (text: string): Promise<PaymentIntent> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Extract payment details from this request: "${text}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recipient: { type: Type.STRING },
          amount: { type: Type.NUMBER },
          intentFound: { type: Type.BOOLEAN },
        },
        required: ["recipient", "amount", "intentFound"],
      },
    },
  });

  try {
    const data = JSON.parse(response.text || '{}');
    return { ...data, rawText: text };
  } catch (e) {
    return { recipient: '', amount: 0, intentFound: false, rawText: text };
  }
};

export const analyzeRisk = async (transactionDetails: string): Promise<ScamAnalysis> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this transaction for potential risk/scams: "${transactionDetails}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "Risk score 0-100" },
          riskLevel: { type: Type.STRING, enum: ["low", "medium", "high", "critical"] },
          indicators: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendation: { type: Type.STRING },
        },
        required: ["score", "riskLevel", "indicators", "recommendation"],
      },
    },
  });

  return JSON.parse(response.text || '{}');
};

export const analyzeDeal = async (productInfo: string): Promise<DealAnalysis> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Evaluate this deal or purchase: "${productInfo}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          productName: { type: Type.STRING },
          originalPrice: { type: Type.NUMBER },
          currentPrice: { type: Type.NUMBER },
          savingsScore: { type: Type.NUMBER },
          riskFactor: { type: Type.NUMBER },
          summary: { type: Type.STRING },
        },
        required: ["productName", "originalPrice", "currentPrice", "savingsScore", "riskFactor", "summary"],
      },
    },
  });

  return JSON.parse(response.text || '{}');
};

export const getFinancialAdvice = async (history: string, query: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `History: ${history}\nQuery: ${query}`,
    config: {
      systemInstruction: "You are a helpful financial assistant for SpidPay. Provide summaries, insights, and helpful advice based on the user's transaction history. Disclaimer: You do not provide professional financial or investment advice. Keep it educational and prototype-focused.",
    },
  });
  return response.text || "I'm sorry, I couldn't process that request.";
};
