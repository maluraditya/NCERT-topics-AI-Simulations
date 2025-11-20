export enum Subject {
  PHYSICS = 'Physics',
  CHEMISTRY = 'Chemistry',
  BIOLOGY = 'Biology'
}

export interface NCERTData {
  title: string;
  definitions: {
    term: string;
    definition: string;
  }[];
  formulas?: string[];
  laws?: string[];
  description: string;
}

export interface ReactionType {
  id: string;
  name: string;
  equation: string;
  description: string;
}

export interface Genotype {
  alleles: string; // e.g., "TT", "Tt", "tt"
  label: string;   // e.g., "Tall", "Short"
}