import { GoogleGenAI, Type } from "@google/genai";
import { PredictionResult, PredictionType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

/**
 * Service to handle news verification.
 * Prioritizes local Python/ML backend, falls back to Gemini Neural Engine.
 */
export const detectNews = async (content: string): Promise<PredictionResult> => {
  // Primary Attempt: Local Python Backend (Logistic Regression + TF-IDF)
  try {
    const response = await fetch('http://localhost:5000/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ news: content })
    });

    if (response.ok) {
      const data = await response.json();
      return {
        prediction: data.prediction as PredictionType,
        confidence: data.confidence,
        explanation: `Analysis completed by local Logistic Regression model. Confidence score derived from semantic feature distribution.`
      };
    } else {
      const errorData = await response.json();
      console.warn("Backend Error:", errorData.error || "Unknown server error");
    }
  } catch (error) {
    console.warn("Local ML backend (Flask) unreachable at http://localhost:5000. Redirecting request to Veritas Cloud (Gemini)...");
  }

  // Resilient Fallback: Gemini AI Neural Analysis
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this news text for authenticity. Determine if it is FAKE or REAL based on semantic patterns, sensationalism, and common misinformation markers.
      
      Return results strictly as JSON.
      
      News Content: ${content}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            prediction: { 
              type: Type.STRING, 
              enum: ["FAKE", "REAL"],
              description: "Classification of the news." 
            },
            confidence: { 
              type: Type.NUMBER,
              description: "Confidence percentage from 0 to 100." 
            },
            explanation: {
              type: Type.STRING,
              description: "A short professional explanation for the detection result."
            }
          },
          required: ["prediction", "confidence"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return {
      prediction: data.prediction as PredictionType,
      confidence: data.confidence,
      explanation: data.explanation || "Cloud-based neural verification complete. Pattern recognition identified specific markers of the selected category."
    };
  } catch (err) {
    console.error("Critical: All verification channels are offline.", err);
    throw new Error("Verification services are currently busy. Please check your local Python backend (Flask) or ensure your API key is valid.");
  }
};
