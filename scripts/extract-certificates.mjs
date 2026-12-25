/**
 * Renders the original certificate PDFs to PNG, unmodified, into
 * public/certificates. Run with: npm run certificates
 *
 * To add a certificate, place the PDF in /source-documents and add an entry
 * to the CERTIFICATES array below.
 */
import { pdf } from "pdf-to-img";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "source-documents");
const outDir = path.join(root, "public", "certificates");

const CERTIFICATES = [
  { pdf: "UOS pdf.pdf", out: "university-of-sahiwal-merit.png", page: 1 },
  {
    pdf: "Tech_Flow_Academy_Certificate_Nimra_Fareed.pdf",
    out: "tech-flow-academy-ms-office-ai.png",
    page: 1,
  },
  {
    pdf: "Alison_Certificate-5584-62280917.pdf",
    out: "alison-how-to-design-with-canva.png",
    page: 1,
  },
];

await mkdir(outDir, { recursive: true });

for (const cert of CERTIFICATES) {
  const document = await pdf(path.join(srcDir, cert.pdf), { scale: 2.2 });
  let index = 0;
  for await (const image of document) {
    index += 1;
    if (index !== cert.page) continue;
    await writeFile(path.join(outDir, cert.out), image);
    console.log(`wrote ${cert.out}`);
    break;
  }
}
