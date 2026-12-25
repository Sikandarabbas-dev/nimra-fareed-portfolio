/**
 * Core identity and contact details.
 * Source of truth: Europass CV (source-documents/Nimra europass new new.pdf).
 * Deliberately excluded from the public site: date of birth, residential address.
 */

export const profile = {
  name: "Nimra Fareed",
  title: "Physicist · Materials Science Researcher",
  shortTitle: "Materials Science Researcher",
  tagline:
    "MPhil Physics — synthesis and characterisation of metal-oxide nanomaterials for energy storage and photocatalysis.",
  intro:
    "I am a Physics graduate working on advanced materials, with research experience in the synthesis, characterisation and investigation of nanomaterials — particularly metal-oxide nanoparticles for photocatalytic and energy-storage applications. My work combines hydrothermal synthesis with structural, optical and electrochemical analysis, supported by practical experience in experimental technique, scientific data analysis and research writing.",
  biography: [
    "Nimra Fareed is a physicist whose research sits at the intersection of nanomaterials chemistry and energy-storage physics. She completed her Master of Philosophy in Physics at the University of Sahiwal with a CGPA of 3.87/4.00, graduating second in her cohort.",
    "Her MPhil thesis addressed the hydrothermal synthesis of aluminium-doped Co₃O₄ nanoparticles for supercapacitor electrodes — a study that required control of synthesis parameters, systematic structural and optical characterisation, and electrochemical evaluation of the resulting materials.",
    "Alongside her thesis work she has contributed to collaborative studies on co-doped metal-oxide and heterojunction nanocomposites for photocatalytic degradation of organic pollutants, resulting in published work in RSC Advances and Inorganic Chemistry Communications, with further manuscripts under peer review.",
    "She is currently teaching Physics at Govt. Girls High School 88/6.R, Sahiwal, and continues to develop her research in advanced materials for energy and environmental applications.",
  ],
  location: "Sahiwal, Punjab, Pakistan",
  email: "nimrafareed979@gmail.com",
  phone: "+92 323 5610867",
  phoneHref: "+923235610867",
  languages: [
    { label: "Punjabi", note: "Mother tongue" },
    { label: "Urdu", note: "National language" },
    { label: "English", note: "Professional working proficiency" },
  ],
} as const;
