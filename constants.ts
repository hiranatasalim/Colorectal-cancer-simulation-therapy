import { CancerStage, ColonLocation, OriginCell, Therapy, TherapyCategory } from './types';

export const CANCER_STAGES = Object.values(CancerStage);
export const ORIGIN_CELLS = Object.values(OriginCell);
export const COLON_LOCATIONS = Object.values(ColonLocation);

export const THERAPIES: Therapy[] = [
  // Conventional
  { 
    id: 'chemo_folfox', 
    name: 'Chemotherapy (FOLFOX6)', 
    category: TherapyCategory.Conventional, 
    description: 'Standard combination regimen of Oxaliplatin, Leucovorin, and 5-Fluorouracil.',
    technicalDetails: {
      dosage: 'Oxaliplatin 85 mg/m² IV, Leucovorin 400 mg/m² IV, 5-FU 400 mg/m² bolus + 2400 mg/m² cont. infusion',
      route: 'Intravenous (via Central Line/Port)',
      frequency: 'Every 2 weeks (Day 1 cycle)',
      duration: '12 Cycles (approx. 6 months)'
    }
  },
  { 
    id: 'radiation', 
    name: 'Radiation Therapy (EBRT)', 
    category: TherapyCategory.Conventional, 
    description: 'High-energy x-rays delivered from outside the body to destroy cancer cells.',
    technicalDetails: {
      dosage: 'Total 50.4 Gy in 28 fractions (1.8 Gy/fraction)',
      route: 'External Beam (IMRT/VMAT)',
      frequency: '5 days/week (Mon-Fri)',
      duration: '5.5 Weeks'
    }
  },
  
  // Surgical
  { 
    id: 'colectomy', 
    name: 'Colectomy (Resection)', 
    category: TherapyCategory.Surgical, 
    description: 'Surgical removal of the cancerous colon segment and regional lymph nodes.',
    technicalDetails: {
      dosage: 'Standard Oncologic Resection (>12 Lymph Nodes)',
      route: 'Laparoscopic / Robotic-Assisted',
      frequency: 'Single Intervention',
      duration: 'Op: 3-5h, Recovery: 5-7 days'
    }
  },
  { 
    id: 'lar', 
    name: 'Low Anterior Resection', 
    category: TherapyCategory.Surgical, 
    description: 'Sphincter-preserving surgery for rectal cancer involving TME.',
    technicalDetails: {
      dosage: 'Total Mesorectal Excision (TME)',
      route: 'Open or Minimally Invasive',
      frequency: 'Single Intervention',
      duration: 'Op: 4-6h, Recovery: 7-10 days'
    }
  },
  
  // Innovative
  { 
    id: 'targeted_egfr', 
    name: 'Targeted Therapy (Anti-EGFR)', 
    category: TherapyCategory.Innovative, 
    description: 'Monoclonal antibody (Cetuximab/Panitumumab) binding to EGFR.',
    technicalDetails: {
      dosage: 'Loading 400 mg/m², then 250 mg/m² maintenance',
      route: 'Intravenous Infusion',
      frequency: 'Weekly',
      duration: 'Until disease progression or toxicity'
    }
  },
  { 
    id: 'immunotherapy', 
    name: 'Immunotherapy (PD-1 Inhibitor)', 
    category: TherapyCategory.Innovative, 
    description: 'Pembrolizumab or Nivolumab for MSI-H/dMMR tumors.',
    technicalDetails: {
      dosage: 'Pembrolizumab 200 mg fixed dose',
      route: 'Intravenous Infusion (30 min)',
      frequency: 'Every 3 weeks',
      duration: 'Up to 24 months'
    }
  },
  { 
    id: 'crispr', 
    name: 'CRISPR Gene Editing (In Vivo)', 
    category: TherapyCategory.Innovative, 
    description: 'Experimental delivery of Cas9 ribonucleoproteins to correct APC/KRAS mutations.',
    technicalDetails: {
      dosage: '3 x 10^13 vector genomes/kg (AAV-delivered)',
      route: 'Hepatic Artery Infusion / Systemic IV',
      frequency: 'Single Dose (Experimental)',
      duration: 'Long-term genomic monitoring'
    }
  },
  { 
    id: 'stem_cell', 
    name: 'CSC-Targeted Therapy', 
    category: TherapyCategory.Innovative, 
    description: 'Agents targeting LGR5+ Cancer Stem Cells to prevent relapse.',
    technicalDetails: {
      dosage: 'Napabucasin 480 mg bid (Twice Daily)',
      route: 'Oral Administration',
      frequency: 'Daily',
      duration: 'Continuous cycles'
    }
  },
  { 
    id: 'nanoparticle', 
    name: 'Nanoparticle Drug Delivery', 
    category: TherapyCategory.Innovative, 
    description: 'Liposomal or polymeric carriers for high-concentration local payload.',
    technicalDetails: {
      dosage: '50 mg/m² (Doxorubicin equivalent)',
      route: 'Intravenous (Enhanced Permeability Retention)',
      frequency: 'Every 4 weeks',
      duration: '6 Cycles'
    }
  },

  // Quantum/Alternative
  { 
    id: 'proton_therapy', 
    name: 'Proton Beam Therapy', 
    category: TherapyCategory.Quantum, 
    description: 'Precision particle therapy utilizing the Bragg Peak effect to spare healthy tissue.',
    technicalDetails: {
      dosage: '25 GyRBE (Relative Biological Effectiveness)',
      route: 'Pencil Beam Scanning (PBS)',
      frequency: '5 Fractions (Hypofractionated)',
      duration: '1 Week'
    }
  },
  { 
    id: 'quantum_resonance', 
    name: 'Quantum Resonance Therapy', 
    category: TherapyCategory.Quantum, 
    description: 'Application of specific electromagnetic frequencies to disrupt mitotic spindles.',
    technicalDetails: {
      dosage: 'Amplitude modulated 27.12 MHz carrier',
      route: 'Non-invasive Transducer Array',
      frequency: '3x Daily (60 min sessions)',
      duration: 'Continuous concurrent with standard care'
    }
  },
];
