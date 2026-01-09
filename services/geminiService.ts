import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CancerProfile, Therapy, SimulationResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const runSimulation = async (
  profile: CancerProfile,
  therapies: Therapy[]
): Promise<SimulationResult> => {
  
  const therapyNames = therapies.map(t => t.name).join(', ');

  const prompt = `
    Act as an expert oncologist and medical researcher.
    Simulate the physiological and molecular response of a patient with the following Colorectal Cancer profile:
    - Origin Cell: ${profile.originCell}
    - Location: ${profile.location}
    - Stage: ${profile.stage}

    The patient is undergoing the following combination of therapies:
    ${therapyNames}

    Provide a realistic, scientific simulation of the outcome. 
    Consider drug interactions, the efficacy of treatments on the specific stage/location, and the biological nature of the origin cell.
    
    For "Quantum Medicine" or experimental therapies, strictly apply current scientific consensus or plausible theoretical mechanisms (e.g., Proton therapy is real physics; Resonance therapy might be placebo or highly experimental with low efficacy evidence unless specified otherwise).

    Return the result strictly in JSON format.
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      prognosis: { type: Type.STRING, description: "Short summary of the outcome (e.g. 'Complete Remission', 'Partial Response', 'Progression')." },
      tumorSizeReduction: { type: Type.NUMBER, description: "Percentage of tumor mass reduction (can be negative if grew). e.g., 95 or -10." },
      healthIndex: { type: Type.NUMBER, description: "Patient's overall systemic health status (0-100) post-treatment." },
      survivalProbability: { type: Type.NUMBER, description: "5-year survival probability percentage (0-100)." },
      narrative: { type: Type.STRING, description: "A detailed paragraph explaining the biological interaction between the cancer and the therapies." },
      molecularResponse: { type: Type.STRING, description: "Specific explanation of what happened at the cellular/molecular level (e.g., DNA damage, apoptosis, immune activation)." },
      sideEffects: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of significant side effects experienced."
      }
    },
    required: ["prognosis", "tumorSizeReduction", "healthIndex", "survivalProbability", "narrative", "molecularResponse", "sideEffects"]
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as SimulationResult;
  } catch (error) {
    console.error("Simulation failed:", error);
    // Fallback for demo purposes if API fails or quota exceeded
    return {
      prognosis: "Simulation Error",
      tumorSizeReduction: 0,
      healthIndex: 50,
      survivalProbability: 0,
      narrative: "The simulation could not be completed due to a connection error. Please check your API key and try again.",
      molecularResponse: "N/A",
      sideEffects: ["None"]
    };
  }
};
