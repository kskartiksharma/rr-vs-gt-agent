import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface PredictionInput {
  opponent: string;
  venue: string;
  recentFormRR: string;
  recentFormOpponent: string;
  tossResult?: string;
  isVaibhavInXI: boolean;
}

export interface MatchPrediction {
  winProbability: number;
  rationale: string[];
  summary: string;
  confidence: string;
}

export async function predictMatch(input: PredictionInput): Promise<MatchPrediction> {
  const systemInstruction = `You are an IPL match prediction analyst specialising in Rajasthan Royals. Use head-to-head records, recent form, venue history (especially Sawai Mansingh Stadium, Jaipur), and player availability. Always state your confidence level. Output a single win-probability number for RR followed by a 3-bullet rationale. Never invent player injuries; ask the user if data is missing.
  
  Connection to Vaibhav Suryavanshi Analytics:
  When Vaibhav Suryavanshi is in the playing XI, factor him in as a high-ceiling, high-variance opener. His IPL 2025 strike rate of 206.56 over 7 matches makes him a powerplay accelerator; against pace on the up he is particularly threatening, while spin and short-ball plans remain the documented soft spots given the limited sample.`;

  const prompt = `
    Predict the outcome for Rajasthan Royals vs ${input.opponent}.
    Match Venue: ${input.venue}
    RR Recent Form: ${input.recentFormRR}
    Opponent Recent Form: ${input.recentFormOpponent}
    Toss Result: ${input.tossResult || "Not known"}
    Vaibhav Suryavanshi in XI: ${input.isVaibhavInXI ? "Yes" : "No"}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            winProbability: { type: Type.NUMBER, description: "Percentage probability for RR win (0-100)" },
            rationale: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Exactly 3 bullet points for the rationale"
            },
            summary: { type: Type.STRING, description: "One-line prediction summary" },
            confidence: { type: Type.STRING, description: "Your confidence level (Low, Medium, High)" }
          },
          required: ["winProbability", "rationale", "summary", "confidence"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Prediction error:", error);
    throw new Error("Failed to generate prediction. Please try again.");
  }
}
