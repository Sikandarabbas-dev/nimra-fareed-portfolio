export type Education = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  gradeLabel: string;
  thesis?: string;
  note?: string;
};

export const education: Education[] = [
  {
    degree: "Master of Philosophy in Physics",
    institution: "University of Sahiwal",
    location: "Sahiwal, Pakistan",
    period: "Sep 2023 – Sep 2025",
    grade: "3.87 / 4.00",
    gradeLabel: "CGPA",
    thesis:
      "Synthesis of Al doped Co₃O₄ nanoparticles by hydrothermal method for supercapacitors",
    note: "Second position in order of merit, MPhil Physics (Evening), Session 2023–2025.",
  },
  {
    degree: "Master of Science in Physics",
    institution: "Bahauddin Zakariya University, Multan",
    location: "Pakistan",
    period: "Sep 2018 – Jun 2021",
    grade: "868 / 1200",
    gradeLabel: "Marks",
  },
  {
    degree: "Bachelor of Science",
    institution: "Bahauddin Zakariya University, Multan",
    location: "Pakistan",
    period: "Aug 2016 – Aug 2018",
    grade: "573 / 800",
    gradeLabel: "Marks",
  },
];

export type Achievement = {
  title: string;
  detail: string;
  year: string;
};

export const achievements: Achievement[] = [
  {
    title: "Second position in order of merit — MPhil Physics",
    detail:
      "Awarded a Merit Certificate by the University of Sahiwal for placing second in MPhil Physics (Evening), Session 2023–2025.",
    year: "2026",
  },
  {
    title: "MPhil CGPA 3.87 / 4.00",
    detail:
      "Completed the MPhil Physics programme at the University of Sahiwal under the semester system with a cumulative grade point average of 3.87 out of 4.00.",
    year: "2025",
  },
  {
    title: "Two peer-reviewed publications",
    detail:
      "Co-author on published studies in RSC Advances (Royal Society of Chemistry) and Inorganic Chemistry Communications (Elsevier).",
    year: "2026",
  },
];
