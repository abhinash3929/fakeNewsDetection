
export enum PredictionType {
  FAKE = 'FAKE',
  REAL = 'REAL',
  UNSURE = 'UNSURE'
}

export interface PredictionResult {
  prediction: PredictionType;
  confidence: number;
  explanation?: string;
}

export interface NavItem {
  label: string;
  path: string;
}
