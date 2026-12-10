/**
 * Featured paper card on the Research page (beside "Selected publications").
 * To show a figure or table from the paper, put the image in /public/research/
 * and set `figure` below (only use figures you have permission to reproduce).
 */
export const researchFeature = {
  label: "Featured framework",
  title: "From Accuracy to Adoption: A Clinical Readiness Framework for Artificial Intelligence in Orthopaedic Surgery (OSCAR)",
  authors: "Byrne AR, Sarpong NO",
  journal: "JBJS Reviews",
  year: "2026",
  url: "https://doi.org/10.2106/JBJS.RVW.26.00182",
  figure: null as null | { src: string; width: number; height: number; alt: string; caption: string },
};
