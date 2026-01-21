
export enum StudyType {
  TWO_MEANS = 'TWO_MEANS',
  SINGLE_MEAN = 'SINGLE_MEAN',
  TWO_PROPORTIONS = 'TWO_PROPORTIONS',
  SINGLE_PROPORTION = 'SINGLE_PROPORTION',
  CASE_CONTROL = 'CASE_CONTROL',
  COHORT = 'COHORT'
}

export interface CalculationInputs {
  alpha: number;
  power: number;
  effectSize?: number;
  sigma?: number;
  delta?: number;
  p1?: number;
  p2?: number;
  ratio?: number; // Group 2 / Group 1 ratio
  or?: number; // Odds Ratio
  rr?: number; // Relative Risk
  p0?: number; // Baseline proportion
}

export interface CalculationResult {
  n1: number;
  n2: number;
  total: number;
  description: string;
}

export interface HistoryItem {
  id: string;
  type: StudyType;
  inputs: CalculationInputs;
  result: CalculationResult;
  timestamp: number;
}
