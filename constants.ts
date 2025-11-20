import { NCERTData, ReactionType, Genotype } from './types';

export const PHYSICS_DATA: NCERTData = {
  title: "Light – Reflection and Refraction",
  imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000", // Cybernetic light/lens feel
  accentColor: "cyan",
  description: "Experience the bending of light in real-time. Manipulate lenses and mirrors to understand the fundamental principles of optics through interactive ray tracing.",
  definitions: [
    { term: "Reflection", definition: "Bouncing back of light rays when they strike a polished surface." },
    { term: "Refraction", definition: "Bending of light as it passes from one medium to another with different optical density." },
    { term: "Critical Angle", definition: "The angle of incidence in the denser medium for which the angle of refraction in the rarer medium is 90°." },
    { term: "Power of Lens", definition: "The reciprocal of focal length in meters. P = 1/f (Diopter)." }
  ],
  laws: [
    "Law of Reflection: Angle of incidence (i) = Angle of reflection (r).",
    "Snell's Law: The ratio of sine of angle of incidence to the sine of angle of refraction is a constant (n). n1 sin i = n2 sin r."
  ],
  formulas: [
    "Mirror Formula: 1/v + 1/u = 1/f",
    "Lens Formula: 1/f = 1/v - 1/u",
    "Magnification: m = h'/h = v/u (Lens)"
  ]
};

export const CHEMISTRY_DATA: NCERTData = {
  title: "Chemical Reactions and Equations",
  imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=1000", // Lab glassware
  accentColor: "purple",
  description: "Visualize atomic bonds breaking and forming. Watch molecular synthesis in 3D and balance complex equations in our virtual laboratory.",
  definitions: [
    { term: "Chemical Equation", definition: "A symbolic representation of a chemical reaction using symbols and formulae." },
    { term: "Balanced Equation", definition: "An equation where the number of atoms of each element remains the same before and after the reaction." },
    { term: "Oxidation", definition: "Gain of oxygen or loss of hydrogen." },
    { term: "Reduction", definition: "Loss of oxygen or gain of hydrogen." }
  ],
  laws: [
    "Law of Conservation of Mass: Mass can neither be created nor destroyed in a chemical reaction."
  ]
};

export const CHEMISTRY_REACTIONS: ReactionType[] = [
  { 
    id: 'synthesis', 
    name: 'Combination (Synthesis)', 
    equation: '2H₂ + O₂ → 2H₂O', 
    description: 'Two or more reactants combine to form a single product. Here, Hydrogen and Oxygen combine to form Water, releasing energy.' 
  },
  { 
    id: 'decomposition', 
    name: 'Decomposition', 
    equation: '2H₂O → 2H₂ + O₂', 
    description: 'A single compound breaks down into two or more simpler substances. Water splits into Hydrogen and Oxygen (Electrolysis).' 
  }
];

export const BIOLOGY_DATA: NCERTData = {
  title: "Heredity and Evolution",
  imageUrl: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=1000", // Abstract DNA/Cell
  accentColor: "emerald",
  description: "Unlock the secrets of genetics. Cross-breed virtual organisms to observe Mendel's laws and probability in action through 3D visualization.",
  definitions: [
    { term: "Gene", definition: "Functional unit of heredity located on DNA." },
    { term: "Allele", definition: "Different forms of a gene (e.g., T for tall, t for short)." },
    { term: "Dominant Trait", definition: "The trait that expresses itself in the F1 generation (represented by capital letter)." },
    { term: "Recessive Trait", definition: "The trait that remains hidden in the presence of a dominant allele." },
    { term: "Genotype", definition: "Genetic constitution of an organism (e.g., Tt)." },
    { term: "Phenotype", definition: "Physical appearance of an organism (e.g., Tall)." }
  ],
  laws: [
    "Mendel's Law of Dominance: In a heterozygote, one allele will conceal the presence of another.",
    "Law of Segregation: Allele pairs separate or segregate during gamete formation."
  ]
};

export const PEA_GENOTYPES: Genotype[] = [
  { alleles: 'TT', label: 'Homozygous Tall' },
  { alleles: 'Tt', label: 'Heterozygous Tall' },
  { alleles: 'tt', label: 'Homozygous Short' }
];