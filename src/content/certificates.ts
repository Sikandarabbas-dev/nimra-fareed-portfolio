/**
 * Certificates.
 *
 * Each `image` is an unmodified page render of the original certificate PDF,
 * produced by `npm run certificates` from the files in /source-documents.
 *
 * To add a certificate: drop the PDF in /source-documents, add an entry to
 * `scripts/extract-certificates.mjs`, run `npm run certificates`, then append
 * an object below. No layout changes are required.
 */

export type Certificate = {
  id: string;
  heading: string;
  description: string;
  issuer: string;
  date: string;
  image: string;
  /** Natural pixel dimensions of the rendered image */
  width: number;
  height: number;
  /** Public verification link, where the issuer provides one */
  verifyUrl?: string;
};

export const certificates: Certificate[] = [
  {
    id: "uos-merit",
    heading: "Certificate of Academic Excellence — MPhil Physics",
    description:
      "Merit certificate from the University of Sahiwal for second position in order of merit, MPhil Physics (Evening), Session 2023–2025.",
    issuer: "University of Sahiwal",
    date: "3 April 2026",
    image: "/certificates/university-of-sahiwal-merit.png",
    width: 1309,
    height: 1852,
  },
  {
    id: "tech-flow-academy",
    heading: "MS Office with AI — Certificate of Achievement",
    description:
      "Training in Microsoft Word, Excel and PowerPoint alongside applied artificial-intelligence tools, awarded by Tech Flow Academy.",
    issuer: "Tech Flow Academy",
    date: "30 November 2026",
    image: "/certificates/tech-flow-academy-ms-office-ai.png",
    width: 1852,
    height: 1309,
  },
  {
    id: "alison-canva",
    heading: "How to Design With Canva",
    description:
      "CPD-certified course in visual design and layout fundamentals, completed through Alison.",
    issuer: "Alison",
    date: "25 December 2026",
    image: "/certificates/alison-how-to-design-with-canva.png",
    width: 1852,
    height: 1309,
    verifyUrl: "https://alison.com/verify/2ccaf885a7",
  },
];
