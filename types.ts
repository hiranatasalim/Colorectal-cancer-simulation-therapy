export enum CancerStage {
  Stage0 = 'Stage 0 (Carcinoma in situ)',
  StageI = 'Stage I',
  StageII = 'Stage II',
  StageIII = 'Stage III',
  StageIV = 'Stage IV (Metastatic)'
}

export enum OriginCell {
  StemCell = 'Stem Cell',
  GobletCell = 'Goblet Cell',
  Enterocyte = 'Enterocyte',
  TransitAmplifying = 'Transit Amplifying Cell'
}

export enum ColonLocation {
  Cecum = 'Cecum',
  Ascending = 'Ascending Colon',
  Transverse = 'Transverse Colon',
  Descending = 'Descending Colon',
  Sigmoid = 'Sigmoid Colon',
  Rectum = 'Rectum'
}

export enum TherapyCategory {
  Conventional = 'Conventional',
  Surgical = 'Surgical',
  Innovative = 'Innovative',
  Quantum = 'Quantum/Alternative'
}

export interface TechnicalDetails {
  dosage: string;
  route: string;
  frequency: string;
  duration: string;
}

export interface Therapy {
  id: string;
  name: string;
  category: TherapyCategory;
  description: string;
  technicalDetails: TechnicalDetails;
}

export interface CancerProfile {
  originCell: OriginCell;
  location: ColonLocation;
  stage: CancerStage;
}

export interface SimulationResult {
  prognosis: string;
  tumorSizeReduction: number; // Percentage
  healthIndex: number; // 0-100
  survivalProbability: number; // 0-100
  narrative: string;
  molecularResponse: string;
  sideEffects: string[];
}
