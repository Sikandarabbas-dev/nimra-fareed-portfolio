/**
 * Research content.
 * Everything here is drawn from the CV and the MPhil thesis title.
 * No experimental results or numerical findings are stated, because the
 * source documents do not contain them.
 */

export const thesis = {
  title:
    "Synthesis of Al doped Co₃O₄ nanoparticles by hydrothermal method for supercapacitors",
  degree: "Master of Philosophy in Physics",
  institution: "University of Sahiwal",
  period: "2023 – 2025",
  background: [
    "Cobalt oxide (Co₃O₄) is a mixed-valence spinel oxide that has attracted sustained attention as an electrode material for supercapacitors, thanks to its multiple accessible oxidation states and high theoretical capacitance. Its practical performance, however, is constrained by limited electrical conductivity and by structural changes during repeated charge–discharge cycling.",
    "Substituting a fraction of the cation sites with a lighter trivalent element such as aluminium is a well-established route to modifying the lattice, defect chemistry and charge-transport behaviour of spinel oxides. This thesis investigates aluminium-doped Co₃O₄ nanoparticles prepared by a hydrothermal route, with supercapacitor electrodes as the target application.",
  ],
  objectives: [
    "Prepare Al-doped Co₃O₄ nanoparticles by a hydrothermal method with controlled doping levels.",
    "Determine the structural and phase characteristics of the synthesised material.",
    "Examine the optical and vibrational response of the doped and undoped systems.",
    "Evaluate the electrochemical behaviour of the material in a supercapacitor configuration.",
    "Relate the doping level to the structural and electrochemical response of the material.",
  ],
  synthesis: {
    method: "Hydrothermal synthesis",
    description:
      "Nanoparticles were prepared by a hydrothermal route, in which precursor solutions are held in a sealed vessel at elevated temperature and autogenous pressure. The approach gives direct control over crystallite size, morphology and dopant incorporation through synthesis temperature, duration and precursor chemistry — parameters that in turn govern the surface area and charge-storage behaviour of the final electrode material.",
  },
  note: "Experimental results, numerical values and figures from the thesis are not reproduced here. Full details are available on request.",
};

export type Technique = {
  name: string;
  abbreviation?: string;
  purpose: string;
  category: "Structural" | "Optical & Vibrational" | "Electrochemical" | "Analysis";
};

export const techniques: Technique[] = [
  {
    name: "X-ray diffraction",
    abbreviation: "XRD",
    purpose:
      "Phase identification, crystallite size and lattice parameter determination.",
    category: "Structural",
  },
  {
    name: "Fourier-transform infrared spectroscopy",
    abbreviation: "FTIR",
    purpose: "Identification of functional groups and metal–oxygen bonding.",
    category: "Optical & Vibrational",
  },
  {
    name: "UV–Visible spectroscopy",
    abbreviation: "UV-Vis",
    purpose: "Optical absorption behaviour and band-gap estimation.",
    category: "Optical & Vibrational",
  },
  {
    name: "Raman spectroscopy",
    purpose: "Vibrational fingerprinting and assessment of lattice disorder.",
    category: "Optical & Vibrational",
  },
  {
    name: "Cyclic voltammetry",
    abbreviation: "CV",
    purpose: "Redox behaviour and capacitive response of the electrode.",
    category: "Electrochemical",
  },
  {
    name: "Galvanostatic charge–discharge",
    abbreviation: "GCD",
    purpose: "Specific capacitance, rate capability and cycling behaviour.",
    category: "Electrochemical",
  },
  {
    name: "Electrochemical impedance spectroscopy",
    abbreviation: "EIS",
    purpose: "Charge-transfer resistance and interfacial behaviour.",
    category: "Electrochemical",
  },
  {
    name: "Photocatalytic activity analysis",
    purpose:
      "Evaluation of light-driven degradation of organic pollutants in solution.",
    category: "Analysis",
  },
];

export type ResearchInterest = {
  title: string;
  description: string;
};

export const researchInterests: ResearchInterest[] = [
  {
    title: "Metal-oxide nanomaterials",
    description:
      "Synthesis and doping of spinel and binary metal oxides, and the relationship between composition, structure and functional behaviour.",
  },
  {
    title: "Energy storage",
    description:
      "Electrode materials for supercapacitors, with emphasis on how dopants and synthesis conditions shape electrochemical performance.",
  },
  {
    title: "Photocatalysis",
    description:
      "Sunlight-driven degradation of organic pollutants using doped oxides and heterojunction nanocomposites.",
  },
  {
    title: "Hydrothermal synthesis",
    description:
      "Control of crystallite size, morphology and dopant incorporation through solution-phase synthesis parameters.",
  },
  {
    title: "Materials characterisation",
    description:
      "Structural, optical, vibrational and electrochemical analysis of nanostructured materials.",
  },
];

export const softwareSkills = [
  { name: "Origin Pro", purpose: "Scientific plotting and data analysis" },
  { name: "X'Pert HighScore", purpose: "XRD pattern analysis and phase matching" },
  { name: "ZSimpWin", purpose: "Equivalent-circuit fitting of impedance data" },
  { name: "ImageJ", purpose: "Micrograph processing and particle-size analysis" },
];
