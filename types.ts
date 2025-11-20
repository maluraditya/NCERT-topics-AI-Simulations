export enum Subject {
  PHYSICS = 'Physics',
  CHEMISTRY = 'Chemistry',
  BIOLOGY = 'Biology'
}

export interface NCERTData {
  title: string;
  imageUrl?: string; // For card backgrounds
  accentColor?: string; // For branding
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