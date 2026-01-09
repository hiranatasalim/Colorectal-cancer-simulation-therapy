import { CancerStage, ColonLocation, OriginCell, Therapy, TherapyCategory } from './types';

export const CANCER_STAGES = Object.values(CancerStage);
export const ORIGIN_CELLS = Object.values(OriginCell);
export const COLON_LOCATIONS = Object.values(ColonLocation);

export const THERAPIES: Therapy[] = [
  // Conventional
  { id: 'chemo_folfox', name: 'Chemotherapy (FOLFOX)', category: TherapyCategory.Conventional, description: 'Standard combination of 5-FU, leucovorin, and oxaliplatin.' },
  { id: 'radiation', name: 'Radiation Therapy', category: TherapyCategory.Conventional, description: 'High-energy rays to kill cancer cells, often used for rectal cancer.' },
  
  // Surgical
  { id: 'colectomy', name: 'Colectomy (Resection)', category: TherapyCategory.Surgical, description: 'Surgical removal of all or part of the colon.' },
  { id: 'lar', name: 'Low Anterior Resection', category: TherapyCategory.Surgical, description: 'Surgery for rectal cancer to preserve the sphincter.' },
  
  // Innovative
  { id: 'targeted_egfr', name: 'Targeted Therapy (Anti-EGFR)', category: TherapyCategory.Innovative, description: 'Drugs like Cetuximab that target EGFR proteins.' },
  { id: 'immunotherapy', name: 'Immunotherapy (Checkpoint Inhibitors)', category: TherapyCategory.Innovative, description: 'Helping the immune system attack cancer cells (PD-1/PD-L1).' },
  { id: 'crispr', name: 'CRISPR Gene Editing', category: TherapyCategory.Innovative, description: 'Experimental editing of mutations (e.g., KRAS, APC) directly in tumor cells.' },
  { id: 'stem_cell', name: 'Cancer Stem Cell Therapy', category: TherapyCategory.Innovative, description: 'Targeting the specific sub-population of cells driving recurrence.' },
  { id: 'nanoparticle', name: 'Nanoparticle Drug Delivery', category: TherapyCategory.Innovative, description: 'Precision delivery of cytotoxic agents to minimize systemic toxicity.' },

  // Quantum/Alternative
  { id: 'proton_therapy', name: 'Proton Beam Therapy', category: TherapyCategory.Quantum, description: 'Precision particle therapy using protons (physics-based quantum application).' },
  { id: 'quantum_resonance', name: 'Quantum Resonance Therapy', category: TherapyCategory.Quantum, description: 'Theoretical application of frequency resonance to disrupt cancer cell structures.' },
];
