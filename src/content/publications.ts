/**
 * Publications.
 *
 * Published entries carry a DOI that has been verified against Crossref.
 * Manuscripts under review carry no DOI and no external link by design —
 * add a `doi` only once the paper is formally published.
 *
 * To add a publication, append an object to the relevant array. Nothing else
 * in the site needs to change.
 */

export type Author = {
  name: string;
  /** true for Nimra Fareed, so the name can be highlighted in listings */
  self?: boolean;
};

export type PublishedWork = {
  id: string;
  title: string;
  /** Rich title fragments allowing subscripts, e.g. Co₃O₄ */
  authors: Author[];
  journal: string;
  publisher: string;
  year: string;
  volume?: string;
  articleNumber?: string;
  doi: string;
  status: "Published";
};

export type UnderReviewWork = {
  id: string;
  title: string;
  journal: string;
  publisher: string;
  status: "Under Review";
};

export const publishedWorks: PublishedWork[] = [
  {
    id: "rsc-cu-sn-co3o4",
    title:
      "Synthesis, characterization, and photocatalytic evaluation of Cu–Sn co-doped Co₃O₄ nanoparticles by hydrothermal approach",
    authors: [
      { name: "Hafiz Tariq Masood" },
      { name: "Nimra Fareed", self: true },
      { name: "Hafiz Farooq Alam" },
      { name: "Amin Abid" },
      { name: "Saqlain Raza" },
      { name: "Maria Imran Chaudhary" },
      { name: "Muhammad Abaid Ullah" },
    ],
    journal: "RSC Advances",
    publisher: "Royal Society of Chemistry",
    year: "2026",
    doi: "10.1039/d6ra10516e",
    status: "Published",
  },
  {
    id: "inoche-co-sns-sgcn",
    title:
      "Green-synthesized Co–SnS/SGCN heterojunction nanocomposite for sunlight-driven photocatalytic degradation of organic pollutants in real water matrices",
    authors: [
      { name: "Faizan Iqbal" },
      { name: "Sana Iqbal" },
      { name: "Muhammad Faizan" },
      { name: "Zuhaib Iqbal" },
      { name: "Nimra Fareed", self: true },
      { name: "Mariyam Fatima" },
      { name: "Shahadat Ali" },
    ],
    journal: "Inorganic Chemistry Communications",
    publisher: "Elsevier",
    year: "2026",
    volume: "194",
    articleNumber: "117789",
    doi: "10.1016/j.inoche.2026.117789",
    status: "Published",
  },
];

export const underReviewWorks: UnderReviewWork[] = [
  {
    id: "ni-sn-co3o4",
    title:
      "Influence of Ni–Sn Modification and Hydrothermal Temperature on the Structural and Electrochemical Properties of Co₃O₄ Nanostructures",
    journal: "Materials Chemistry and Physics",
    publisher: "Elsevier",
    status: "Under Review",
  },
  {
    id: "co-sr-cuo",
    title:
      "Hydrothermally Synthesized Co–Sr co-doped CuO Nanoparticles to Enhance Electrochemical Performance and Photocatalytic Degradation Efficiency",
    journal: "Journal of Materials Science: Materials in Electronics",
    publisher: "Springer Nature",
    status: "Under Review",
  },
  {
    id: "zr-zno-gcn",
    title:
      "Enhanced Sunlight-Driven Photocatalytic Degradation of Methylene Blue by Zr-ZnO/g-C₃N₄ Nanocomposites",
    journal: "RSC Advances",
    publisher: "Royal Society of Chemistry",
    status: "Under Review",
  },
];

export const doiUrl = (doi: string) => `https://doi.org/${doi}`;

export const formatAuthors = (authors: Author[]) =>
  authors.map((a) => a.name).join(", ");
