/**
 * Extra content shown beside each procedure on the Hip & Knee Care page:
 * a few of Dr. Sarpong's own published studies on that topic (titles and
 * journals from his CV) and patient reviews that mention that procedure.
 * Summaries only restate what each paper's title says.
 */
export interface StudyBlurb {
  finding: string;
  title: string;
  journal: string;
  year: string;
}

const pubmed = (title: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(`${title} Sarpong`)}`;
export const studyUrl = (s: StudyBlurb) => pubmed(s.title);

export const careExtras: Record<string, { studies: StudyBlurb[]; reviewAuthors: string[] }> = {
  "hip-replacement": {
    studies: [
      {
        finding: "Bikini-style and standard incisions for direct anterior hip replacement had comparable wound complications and safety.",
        title: "Bikinis, Tissue Protectors, and the Standard Longitudinal Incision: Comparable Wound Complications and Safety in DAA THA",
        journal: "Arthroplasty Today",
        year: "2026",
      },
      {
        finding: "Studied dislocation after anterior and posterior hip replacement in patients with spinal deformity and stiffness.",
        title: "Dislocation following anterior and posterior total hip arthroplasty in the setting of spinal deformity and stiffness",
        journal: "Journal of Arthroplasty",
        year: "2023",
      },
    ],
    reviewAuthors: ["George A.", "Maria K."],
  },
  "knee-replacement": {
    studies: [
      {
        finding: "Robotic knee replacement was associated with an earlier return of range of motion after surgery.",
        title: "Robotic Total Knee Arthroplasty is associated with Earlier Return of Postoperative Range of Motion",
        journal: "Surgical Technology International",
        year: "2023",
      },
      {
        finding: "Femoral and patellar radiographic measurements were improved with robotic-assisted knee replacement.",
        title: "Femoral and Patellar Radiographic Metrics Are Improved with Robotic Assisted Total Knee Arthroplasty",
        journal: "Arthroplasty Today",
        year: "2025",
      },
      {
        finding: "Robotic assistance improved the success of cementless implant fixation in one knee replacement system.",
        title: "Robotic Assistance Improves Success of Cementless Component Fixation in One Total Knee Arthroplasty System",
        journal: "The Knee",
        year: "2024",
      },
    ],
    reviewAuthors: ["R. H."],
  },
  "partial-knee-replacement": {
    studies: [
      {
        finding: "Studied patient satisfaction, function and implant survival after customized partial knee replacement.",
        title: "Patient satisfaction, functional outcomes, and implant survivorship in patients undergoing customized unicompartmental knee arthroplasty",
        journal: "Journal of Personalized Medicine",
        year: "2021",
      },
      {
        finding: "Studied how the length of surgery relates to short-term complications after partial knee replacement.",
        title: "Operative Duration and Short-Term Postoperative Complications Following Unicompartmental Knee Arthroplasty",
        journal: "Journal of Arthroplasty",
        year: "2020",
      },
    ],
    reviewAuthors: [],
  },
  "revision-surgery": {
    studies: [
      {
        finding: "Studied implant survival and risk factors for further surgery after revision hip replacement through an anterior approach.",
        title: "Aseptic Revision Total Hip Arthroplasty Through an Anterior Approach: Survivorship and Risk Factors for Re-Revision",
        journal: "Journal of Arthroplasty",
        year: "2024",
      },
      {
        finding: "Compared complications and implant survival after revision hip replacement by surgical approach.",
        title: "Complications and Survivorship After Aseptic Revision Total Hip Arthroplasty: Is There a Difference by Surgical Approach?",
        journal: "Journal of Arthroplasty",
        year: "2024",
      },
    ],
    reviewAuthors: [],
  },
  "conversion-hip-replacement": {
    studies: [
      {
        finding: "Studied why conversion hip replacements are done and how patients fare, via anterior and posterior approaches.",
        title: "Indications and Outcomes of Conversion Total Hip Arthroplasty via the Anterior and Posterior Approaches",
        journal: "Journal of Arthroplasty",
        year: "2024",
      },
      {
        finding: "Described converting a hip with a long fracture nail to a hip replacement through the direct anterior approach.",
        title: "Conversion Total Hip Arthroplasty from a Long Cephalomedullary Nail through the Direct Anterior Approach",
        journal: "Arthroplasty Today",
        year: "2026",
      },
    ],
    reviewAuthors: [],
  },
};
