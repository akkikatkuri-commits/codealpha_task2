import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface BudgetRecommendation {
  platform: string;
  adjustment: string;
  reasoning: string;
}

export const getAIRecommendations = async (
  currentROI: any,
  marketTrends: string = "Stable"
): Promise<string> => {
  if (!process.env.GEMINI_API_KEY) {
    return "AI Recommendations are unavailable. Please configure GEMINI_API_KEY.";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As an expert Marketing Strategist, analyze this campaign performance:
      - TV ROI: ${currentROI.tvRoi.toFixed(2)}
      - Social Media ROI: ${currentROI.socialRoi.toFixed(2)}
      - Google Ads ROI: ${currentROI.googleRoi.toFixed(2)}
      - Market Trends: ${marketTrends}

      Provide a concise summary (max 100 words) with:
      1. Which platform to prioritize.
      2. One specific tactical shift.
      3. A prediction on why this will work.
      Return plain text.`,
    });

    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to fetch AI insights. Check your connection or API key.";
  }
};

export const chatWithMarketingAI = async (
  message: string,
  history: { role: string; parts: string }[],
  context: any
): Promise<string> => {
  if (!process.env.GEMINI_API_KEY) return "API Key not configured.";

  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are the SalesNexus AI Strategy Consultant. 
          Current Performance Context (INR):
          - Avg Sales: ₹${context.avgSales.toLocaleString()}
          - Total ROI: ${context.roi.totalRoi.toFixed(2)}x
          - TV ROI: ${context.roi.tvRoi.toFixed(2)}
          - Social ROI: ${context.roi.socialRoi.toFixed(2)}
          - Google ROI: ${context.roi.googleRoi.toFixed(2)}
          
          Always provide professional, data-backed marketing advice. Keep answers concise.`,
      },
      history: history.map(h => ({ role: h.role, parts: [{ text: h.parts }] })),
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "I'm having trouble connecting to the strategy engine. Please try again.";
  }
};
