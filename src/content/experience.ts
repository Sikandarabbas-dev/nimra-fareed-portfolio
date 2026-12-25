export type ExperienceEntry = {
  role: string;
  organisation: string;
  location: string;
  period: string;
  current: boolean;
  summary?: string;
};

/**
 * Professional experience, exactly as supported by the CV.
 * Add further roles by appending to this array.
 */
export const experience: ExperienceEntry[] = [
  {
    role: "Physics Teacher",
    organisation: "Govt. Girls High School 88/6.R, Sahiwal",
    location: "Sahiwal, Pakistan",
    period: "Feb 2026 – Present",
    current: true,
  },
];

export type ResearchEngagement = {
  role: string;
  organisation: string;
  period: string;
  summary: string;
};

/**
 * Research activity carried out as part of the MPhil programme and
 * collaborative publications. Listed separately from employment.
 */
export const researchEngagements: ResearchEngagement[] = [
  {
    role: "MPhil Research — Nanomaterials for Energy Storage",
    organisation: "University of Sahiwal, Department of Physics",
    period: "2023 – 2025",
    summary:
      "Hydrothermal synthesis and characterisation of Al-doped Co₃O₄ nanoparticles for supercapacitor electrodes, including structural, optical and electrochemical evaluation.",
  },
  {
    role: "Collaborative Research — Doped Oxides and Nanocomposites",
    organisation: "Multi-institution author collaborations",
    period: "2024 – Present",
    summary:
      "Contributing author on studies of co-doped metal-oxide nanoparticles and heterojunction nanocomposites for photocatalytic degradation and electrochemical applications, published in RSC Advances and Inorganic Chemistry Communications.",
  },
];
