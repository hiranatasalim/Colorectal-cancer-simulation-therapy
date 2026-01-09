import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CancerProfile, Therapy, SimulationResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const runSimulation = async (
  profile: CancerProfile,
  therapies: Therapy[]
): Promise<SimulationResult> => {
  
  const therapyDetails = therapies.map(t => `
    - Therapy: ${t.name}
      Protocol Details:
      * Dosage: ${t.technicalDetails.dosage}
      * Route: ${t.technicalDetails.route}
      * Frequency: ${t.technicalDetails.frequency}
      * Duration: ${t.technicalDetails.duration}
      * Mechanism: ${t.description}
  `).join('\n');

  const prompt = `
    Act as an expert oncologist and medical researcher (MD/PhD).
    Perform a high-fidelity biological simulation for a Colorectal Cancer patient with these parameters:
    - Origin Cell Type: ${profile.originCell}
    - Anatomical Location: ${profile.location}
    - Clinical Stage: ${profile.stage}

    The patient is being treated with the following specific therapeutic regimen:
    ${therapyDetails}

    Task:
    Simulate the clinical and molecular outcome based on the interaction between the specific cancer phenotype and the exact dosages/routes provided.
    
    Guidelines:
    1. Analyze Synergies: How does ${therapies.map(t => t.name).join(' + ')} interact? (e.g., Radiosensitization, cumulative toxicity).
    2. Analyze Resistance: Does the ${profile.originCell} type confer resistance (e.g., Stem cells resistant to standard chemo)?
    3. Realistic Timeline: Consider the duration listed in the protocols.
    4. For "Quantum/Experimental" therapies, use available literature or theoretical physics principles if clinical data is sparse.

    Return the result strictly in JSON format matching the schema.
  `;

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      prognosis: { type: Type.STRING, description: "Clinical Prognosis (e.g. 'Complete Metabolic Response', 'Stable Disease')." },
      tumorSizeReduction: { type: Type.NUMBER, description: "Percentage of tumor mass reduction (negative value indicates growth). e.g., 98.5 or -12." },
      healthIndex: { type: Type.NUMBER, description: "Systemic Performance Status (Karnofsky score 0-100) post-treatment." },
      survivalProbability: { type: Type.NUMBER, description: "5-year Overall Survival (OS) probability percentage (0-100)." },
      narrative: { type: Type.STRING, description: "Detailed clinical summary describing the patient's response trajectory, resistance mechanisms encountered, and final outcome." },
      molecularResponse: { type: Type.STRING, description: "Deep dive into the cellular level: DNA adduct formation, apoptosis pathways (intrinsic/extrinsic), immune cell infiltration (TILs), etc." },
      sideEffects: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of specific adverse events (CTCAE terminology) based on the dosages provided."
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
    return {
      prognosis: "Simulation Error",
      tumorSizeReduction: 0,
      healthIndex: 50,
      survivalProbability: 0,
      narrative: "The simulation could not be completed. Please check API configuration.",
      molecularResponse: "N/A",
      sideEffects: ["None"]
    };
  }
};
