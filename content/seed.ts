/**
 * Starter content, drawn from Dr. Sarpong's CV (November 19, 2026).
 *
 * Two jobs:
 *  1. The site renders from this until a Sanity project is connected, so a
 *     Vercel preview works on day one.
 *  2. `npm run seed` copies all of it into Sanity, after which everything is
 *     edited in the Studio at /studio and this file is no longer read.
 *
 * Deliberately left out of the public site: home address, personal mobile and
 * e-mail, NPI/DEA/licence numbers, birthplace and other personal details.
 */
import type {
  Grant,
  IndustryRole,
  InnovationProject,
  Location,
  MediaItem,
  Procedure,
  Profile,
  PublicationEntry,
  SiteSettings,
  SpeakingItem,
  Testimonial,
} from "@/sanity/lib/types";

import cvSpeaking from "./cv-speaking.json";

export const seedSettings: SiteSettings = {
  title: "Nana O. Sarpong, MD, MBA",
  tagline: "Hip & Knee Replacement Surgeon · New York City",
  description:
    "Dr. Nana O. Sarpong is a board-certified, fellowship-trained orthopaedic surgeon specializing in hip and knee replacement at the Hospital for Special Surgery (HSS) in New York City. Robotic and technology-assisted knee replacement, anterior hip replacement, and complex revision surgery.",
  announcement: {
    enabled: false,
    text: "",
  },
  hero: {
    eyebrow: "Hip & Knee Replacement · Hospital for Special Surgery (HSS)",
    headline: "Joint replacement, personalized around you.",
    emphasis: "around you.",
    intro:
      "Dr. Nana O. Sarpong is a board-certified, fellowship-trained orthopaedic surgeon specializing in hip and knee replacement at the Hospital for Special Surgery (HSS) in New York City. He combines robotic and technology-assisted surgery with a surgeon-scientist’s attention to outcomes, helping patients return to the lives they want to live.",
    primaryCta: { label: "Book an appointment at HSS", url: "/appointments" },
    secondaryCta: { label: "Meet Dr. Sarpong", url: "/about" },
  },
  stats: [
    { auto: "publications", label: "Peer-reviewed publications" },
    { value: "25+", label: "National course & symposium faculty roles" },
    { value: "ABOS", label: "Board certified, American Board of Orthopaedic Surgery" },
  ],
  sectionTitles: {
    approach: "Precision, evidence and care.",
    innovation: "Building the next generation of joint replacement.",
    closing: "Ready to move | without pain?",
  },
  pillars: [
    {
      title: "Technology with a purpose",
      text: "Robotic and technology-assisted guidance are used where the evidence supports them, to plan each implant to the patient’s own anatomy.",
    },
    {
      title: "Evidence, measured",
      text: "An active research program studies outcomes, recovery and value, so the care offered today is informed by what is learned from every patient.",
    },
    {
      title: "Care for every patient",
      text: "Research and advocacy on the social factors that shape arthritis and recovery, so that excellent joint replacement reaches every community.",
    },
  ],
  appointments: {
    bookingUrl: "https://www.hss.edu/profiles/doctors/nana-sarpong",
    bookingLabel: "Book an appointment at HSS",
    phone: "212.774.7274",
    profileUrl: "https://www.hss.edu/profiles/doctors/nana-sarpong",
    note: "Dr. Sarpong sees patients at the Hospital for Special Surgery (HSS) in New York City.",
    comingSoonNote:
      "Online scheduling details for Dr. Sarpong’s HSS practice will be posted here. In the meantime, HSS’s main line can direct you to his office.",
    insuranceNote:
      "Insurance participation is managed by Hospital for Special Surgery. Please confirm coverage with the office when scheduling.",
  },
  contact: { officeEmail: "", mediaEmail: "", industryEmail: "" },
  orcid: { orcidId: "0000-0002-4574-8966", includeCvArchive: true, hiddenIds: [] },
  disclosure: {
    text: "Dr. Sarpong collaborates with industry on surgeon education, product advisory boards and research. These relationships are listed here for transparency and are reported as required by federal law and professional society policies.",
    links: [{ label: "CMS Open Payments", url: "https://openpaymentsdata.cms.gov/" }],
  },
  socialLinks: [
    { platform: "website", url: "https://www.hss.edu/profiles/doctors/nana-sarpong", label: "HSS profile" },
    { platform: "linkedin", url: "https://www.linkedin.com/in/nana-sarpong-md-mba-83849737/" },
    { platform: "orcid", url: "https://orcid.org/0000-0002-4574-8966" },
    { platform: "pubmed", url: "https://pubmed.ncbi.nlm.nih.gov/?term=Sarpong+NO%5BAuthor%5D" },
  ],
  reviews: {
    googleUrl: "https://www.google.com/maps/place/Nana+Sarpong,+MD,+MBA/@40.765048,-73.9554873,17z/data=!3m2!4b1!5s0x8798f1ee3aba7917:0xad09147259bf460e!4m6!3m5!1s0x89c2f757b166ddad:0xa06473ddb2a1a262!8m2!3d40.765048!4d-73.9529124!16s%2Fg%2F11tdxmst84?hl=en",
    heading: "Patient reviews",
    // From his Google listing (Hospital for Special Surgery), December 9, 2026. Update in Site settings.
    rating: 5.0,
    count: 223,
    featured: [
      {
        quote:
          "At age 85 I had found myself limited in my ability to function well on a daily basis… I was fortunate to find Dr. Sarpong, a young, intelligent and insightful surgeon to advise and best treat my condition… At this point, two months post the surgery I am fully able to engage in my daily life pain free! Thank you Dr. Sarpong for your skill and caring.",
        author: "George A.",
        procedure: "Hip replacement",
      },
      {
        quote:
          "Dr. Nana Sarpong is an outstanding orthopedic surgeon. My mother had hip replacement surgery, and the results have been amazing. She is doing very well, and the pain she had before the surgery is gone. He is not only highly skilled but also incredibly kind, patient, and compassionate.",
        author: "Jenniffer M.",
        procedure: "Hip replacement",
      },
      {
        quote:
          "I had a wonderful experience with Dr. Nana Sarpong for my hip replacement surgery. The surgery went very well, and my recovery has been good. Dr. Sarpong is an excellent surgeon who demonstrated great skill, professionalism, and confidence…",
        author: "Maria K.",
        procedure: "Hip replacement",
      },
      {
        quote:
          "Dr.Sarpong is a Fabulous person and the greatest surgeon. He took his time to explain the procedure pre and post operation, I had Knee replacement surgery… Highly recommended him to anyone looking for skilled Surgeon.",
        author: "R. H.",
        procedure: "Knee replacement",
      },
      {
        quote:
          "Dr. Sarpong is amazing. He explained my procedure in detail, answered all my questions and made me feel at ease. His team is great as well and checked in on me several times during my recovery.",
        author: "Denise G.",
      },
    ],
    text: "Read what patients say about their care with Dr. Sarpong, or share your own experience.",
  },
  mediaLinks: { linkedinUrl: "https://www.linkedin.com/in/nana-sarpong-md-mba-83849737/", instagramUrl: "" },
  footerNote: "Board-certified, fellowship-trained hip & knee replacement surgeon at the Hospital for Special Surgery (HSS), New York City.",
  medicalDisclaimer:
    "Information on this site is educational and is not medical advice. Please consult a physician about your own condition. Do not send personal health information through this website.",
  aboutPage: {
    title: "About Dr. Sarpong",
    intro: "Surgeon, researcher, educator and health-system leader, trained at Columbia and HSS.",
  },
  carePage: {
    title: "Hip & Knee Care",
    intro:
      "From a first consultation for arthritis to complex revision surgery, care is tailored to your anatomy, goals and activity.",
  },
  researchPage: {
    title: "Research & Publications",
    intro:
      "Clinical research on enabling technology, outcomes, value and equity in hip and knee replacement. The publication list updates automatically from Dr. Sarpong’s ORCID record.",
  },
  innovationPage: {
    title: "Innovation",
    intro:
      "Robotics, technology-assisted surgery and artificial intelligence are changing joint replacement. Dr. Sarpong studies them and teaches them, so his patients benefit from what works.",
  },
  speakingPage: {
    title: "Speaking & Education",
    intro: "Course faculty, invited lectures and surgeon training across the country.",
  },
  mediaPage: {
    title: "Media",
    intro: "Videos, features, recognition and patient reviews.",
  },
  appointmentsPage: {
    title: "Appointments",
    intro: "Request a consultation for hip or knee pain, joint replacement, or a second opinion.",
  },
  shareCard: {
    byline: "Nana O. Sarpong, MD, MBA",
    homeTitle: "Nana O. Sarpong, MD, MBA",
    homeSubtitle: "Hip & Knee Replacement Surgeon · Hospital for Special Surgery",
  },
};

export const seedProfile: Profile = {
  name: "Nana O. Sarpong",
  credentials: "MD, MBA",
  role: "Hip & Knee Replacement Surgeon",
  affiliation: "Hospital for Special Surgery (HSS), New York City",
  portrait: { localSrc: "/portrait.jpg", alt: "Portrait of Dr. Nana O. Sarpong", dimensions: { width: 1544, height: 1600, aspectRatio: 0.965 } },
  shortBio:
    "Nana O. Sarpong, MD, MBA, is a board-certified, fellowship-trained orthopaedic surgeon specializing in hip and knee replacement at the Hospital for Special Surgery (HSS) in New York City.",
  bio: [
    "Nana O. Sarpong, MD, MBA, is a board-certified, fellowship-trained orthopaedic surgeon specializing in hip and knee replacement at the Hospital for Special Surgery (HSS) in New York City. He is an Assistant Professor of Orthopaedic Surgery at Weill Cornell Medical College.",
    "Dr. Sarpong performs primary hip replacement through the direct anterior approach, total and partial knee replacement, and complex primary and revision hip and knee surgery. His practice and research focus on enabling technology, including robotic and technology-assisted knee replacement.",
    "He earned his Bachelor of Science in Biology, magna cum laude, at Brandeis University as a Posse Foundation Scholar, then completed a combined MD/MBA at Tufts University School of Medicine and the Brandeis Heller School, where he was elected to Alpha Omega Alpha. He completed orthopaedic surgery residency at Columbia University Irving Medical Center/NewYork-Presbyterian, serving as Executive Chief Resident, and a fellowship in Adult Reconstruction and Joint Replacement at Hospital for Special Surgery/Weill Cornell Medical Center. He is board certified by the American Board of Orthopaedic Surgery.",
    "From 2022 to 2026, Dr. Sarpong was Assistant Professor of Orthopedic Surgery at Columbia University, where he also served as Medical Director of the Inpatient Orthopedic Unit and chaired the Orthopedic Surgery Perioperative Care Value Analysis Committee. He has authored more than 80 peer-reviewed publications, leads funded research on technology in knee replacement and on the social determinants of arthritis outcomes, and serves as an Associate Editor of Medicine Orthopaedics.",
    "Dr. Sarpong is a committed educator. He received the Charles S. Neer Faculty Teacher of the Year Award and has mentored students, residents and fellows into careers in joint replacement. He serves on the National Board of Directors of The Posse Foundation and as Vice Chair of the American Association of Hip and Knee Surgeons Diversity Advisory Board.",
  ].join("\n\n"),
  specialties: [
    "Direct anterior approach hip replacement",
    "Robotic-assisted knee replacement",
    "Technology-assisted knee replacement",
    "Partial knee replacement",
    "Revision hip & knee replacement",
    "Conversion hip replacement after prior fracture surgery",
  ],
  boardCertification: "American Board of Orthopaedic Surgery (2024)",
  credentialStrip: [
    { institution: "HSS", line1: "Attending Orthopaedic Surgeon", line2: "Adult Reconstruction & Joint Replacement" },
    { institution: "Weill Cornell", line1: "Assistant Professor", line2: "of Orthopaedic Surgery" },
    { institution: "Columbia", line1: "Residency, Executive Chief Resident", line2: "Former Assistant Professor, 2022–2026" },
    { institution: "Tufts", line1: "MD/MBA, Alpha Omega Alpha", line2: "Brandeis University, BS, magna cum laude" },
  ],
  recognitionLogos: [
    { name: "Castle Connolly Top Doctors", caption: "Top Doctors", logo: { localSrc: "/logos/castle-connolly-top-doctors.png", alt: "Castle Connolly Top Doctors", dimensions: { width: 422, height: 111, aspectRatio: 422/111 } } },
    { name: "New York Magazine Best Doctors", caption: "Best Doctors", logo: { localSrc: "/logos/nymag-logo.png", alt: "New York Magazine Best Doctors", dimensions: { width: 224, height: 64, aspectRatio: 224/64 } } },
    { name: "New York Super Doctors", caption: "Rising Stars", logo: { localSrc: "/logos/super-doctors-hd.png", alt: "New York Super Doctors", dimensions: { width: 1065, height: 233, aspectRatio: 1065/233 } } },
  ],
  affiliations: [
    { name: "Hospital for Special Surgery", logo: { localSrc: "/logos/hss.png", alt: "Hospital for Special Surgery", dimensions: { width: 447, height: 447, aspectRatio: 447/447 } } },
    { name: "Weill Cornell Medicine", logo: { localSrc: "/logos/weill-cornell.png", alt: "Weill Cornell Medicine", dimensions: { width: 358, height: 82, aspectRatio: 358/82 } } },
    { name: "NewYork-Presbyterian", logo: { localSrc: "/logos/nyp.png", alt: "NewYork-Presbyterian", dimensions: { width: 447, height: 447, aspectRatio: 447/447 } } },
    { name: "American Board of Orthopaedic Surgery", logo: { localSrc: "/logos/abos.png", alt: "American Board of Orthopaedic Surgery", dimensions: { width: 509, height: 602, aspectRatio: 509/602 } } },
    { name: "American Association of Hip and Knee Surgeons", logo: { localSrc: "/logos/aahks.png", alt: "American Association of Hip and Knee Surgeons", dimensions: { width: 738, height: 210, aspectRatio: 738/210 } } },
    { name: "American Academy of Orthopaedic Surgeons", logo: { localSrc: "/logos/aaos.png", alt: "American Academy of Orthopaedic Surgeons", dimensions: { width: 698, height: 284, aspectRatio: 698/284 } } },
  ],
  training: [
    { years: "2026–present", title: "Attending Orthopaedic Surgeon, Hip & Knee Replacement", organization: "Hospital for Special Surgery (HSS)", detail: "Assistant Professor of Orthopaedic Surgery, Weill Cornell Medical College" },
    { years: "2022–2026", title: "Attending Surgeon & Assistant Professor", organization: "Columbia University Irving Medical Center / NewYork-Presbyterian" },
    { years: "2021–2022", title: "Fellowship, Adult Reconstruction & Joint Replacement", organization: "Hospital for Special Surgery / Weill Cornell Medical Center" },
    { years: "2016–2021", title: "Orthopaedic Surgery Residency", organization: "Columbia University Irving Medical Center / NewYork-Presbyterian", detail: "Executive Chief Resident, 2020–2021" },
    { years: "2012–2016", title: "MD/MBA", organization: "Tufts University School of Medicine · Brandeis Heller School", detail: "Alpha Omega Alpha; MBA in Health Management and Policy" },
    { years: "2008–2012", title: "BS, Biology, magna cum laude", organization: "Brandeis University", detail: "Posse Foundation Full-Tuition Leadership Scholar" },
  ],
  appointments: [
    { years: "2026–present", title: "Assistant Professor of Orthopaedic Surgery", organization: "Weill Cornell Medical College" },
    { years: "2026–present", title: "Attending Orthopaedic Surgeon, Adult Reconstruction & Joint Replacement", organization: "Hospital for Special Surgery (HSS)" },
    { years: "2026–present", title: "Attending Surgeon", organization: "NewYork-Presbyterian Hospital" },
    { years: "2022–2026", title: "Assistant Professor of Orthopedic Surgery", organization: "Columbia University College of Physicians and Surgeons" },
    { years: "2023–2026", title: "Medical Director, Inpatient Orthopedic Unit", organization: "Columbia University Irving Medical Center / NewYork-Presbyterian" },
    { years: "2024–2026", title: "Chair, Orthopedic Surgery Perioperative Care Value Analysis Committee", organization: "Columbia University Irving Medical Center / NewYork-Presbyterian" },
  ],
  leadership: [
    { years: "2020–present", title: "National Board of Directors; Governance Committee", organization: "The Posse Foundation" },
    { years: "2026–present", title: "Vice Chair, Diversity Advisory Board", organization: "American Association of Hip and Knee Surgeons" },
    { years: "2024–present", title: "Member, Young Arthroplasty Group", organization: "American Association of Hip and Knee Surgeons" },
    { years: "2025–present", title: "Technical Exhibits Committee", organization: "Eastern Orthopaedic Association" },
    { years: "2020", title: "Emerging Leader", organization: "American Orthopaedic Association" },
    { years: "2016–present", title: "Co-Chair, NYC Alumni Association", organization: "Tufts University School of Medicine" },
  ],
  honors: [
    { year: "2026–present", title: "Best Doctors", organization: "New York Magazine", featured: true },
    { year: "2026–present", title: "Top Doctors", organization: "Castle Connolly", featured: true },
    { year: "2023–present", title: "Rising Stars", organization: "New York Super Doctors", featured: true },
    { year: "2024", title: "Healthcare Research All-Stars", organization: "Avant-garde Health", featured: true },
    { year: "2024", title: "Charles S. Neer Faculty Teacher of the Year Award", organization: "New York Orthopaedic Hospital / Columbia University", featured: true },
    { year: "2021", title: "Nas S. Eftekhar, MD Award for Excellence in Adult Reconstruction", organization: "New York Orthopaedic Hospital / Columbia University" },
    { year: "2021", title: "Senior Resident Teacher of the Year Award", organization: "New York Orthopaedic Hospital / Columbia University" },
    { year: "2020", title: "Top Poster in Adult Reconstruction Knee", organization: "American Orthopaedic Association 133rd Annual Leadership Meeting" },
    { year: "2019", title: "Ranawat Award, Best Resident/Fellow Research Paper", organization: "Eastern Orthopaedic Association" },
    { year: "2017", title: "Resident and Fellow Research Award", organization: "Stryker Orthopedics" },
    { year: "2017", title: "Posse Star Honor", organization: "The Posse Foundation" },
    { year: "2016", title: "Norman S. Stearns MD/MBA Excellence in Leadership and Academic Achievement Award", organization: "Tufts University School of Medicine" },
    { year: "2016", title: "Dr. Ruth Marguerite Easterling Award for Outstanding Academic Achievement and Humaneness in Medicine", organization: "Tufts University School of Medicine" },
    { year: "2015", title: "Alpha Omega Alpha Medical Honor Society", organization: "Tufts University School of Medicine" },
  ],
  memberships: [
    { title: "American Academy of Orthopaedic Surgeons", detail: "Fellow" },
    { title: "American Association of Hip and Knee Surgeons", detail: "Fellow" },
    { title: "J. Robert Gladden Orthopaedic Society", detail: "Fellow" },
    { title: "New York State Society of Orthopaedic Surgeons", detail: "Fellow" },
    { title: "Eastern Orthopaedic Association", detail: "Member" },
    { title: "American Orthopaedic Association", detail: "Emerging Leader" },
    { title: "American Medical Association", detail: "Member" },
  ],
  editorial: [
    { years: "2026–present", title: "Associate Editor", organization: "Medicine Orthopaedics (Wolters Kluwer)" },
    { years: "2026–present", title: "Guest Editor, “Emerging Technologies in Orthopedic Surgery”", organization: "Journal of Orthopaedics and Traumatology" },
    { years: "2021–present", title: "Peer Reviewer", organization: "Journal of Arthroplasty" },
    { years: "2023–present", title: "Peer Reviewer", organization: "Bone & Joint Journal" },
    { years: "2024–present", title: "Peer Reviewer", organization: "Journal of the American Academy of Orthopaedic Surgeons" },
    { years: "2022–present", title: "Peer Reviewer", organization: "The Knee" },
  ],
  mentorship:
    "Dr. Sarpong has mentored research fellows, medical students, residents and clinical fellows at Columbia, including residents who have gone on to fellowships in adult reconstruction and joint replacement.",
  cvUrl: "",
};

const ILLUSTRATION: Record<string, [string, string]> = {
  "hip-replacement": ["/procedures/3d/hip-tha-v2.jpg", "3D illustration of a total hip replacement inside a patient: collared triple-taper stem, ceramic head, liner and porous-coated cup"],
  "knee-replacement": ["/procedures/3d/knee-tka.jpg", "3D illustration of a total knee replacement inside a patient, with the collateral ligaments"],
  "partial-knee-replacement": ["/procedures/3d/knee-uka.jpg", "3D illustration of a partial knee replacement with the ACL, PCL and collateral ligaments preserved"],
  "revision-surgery": ["/procedures/revision-xray.jpg", "X-rays of a knee replacement before and after revision surgery"],
  "conversion-hip-replacement": ["/procedures/3d/conv-tha-v2.jpg", "3D render of a conversion hip replacement with a long femoral stem and cerclage cables"],
};

const P = (title: string, slug: string, category: string, summary: string, body: string, highlights: string[], featured = true): Procedure => ({
  _id: `procedure-${slug}`,
  title,
  slug,
  category,
  summary,
  body,
  highlights,
  featured,
  image: ILLUSTRATION[slug]
    ? { localSrc: ILLUSTRATION[slug][0], alt: ILLUSTRATION[slug][1], dimensions: { width: 1200, height: 900, aspectRatio: 4 / 3 } }
    : null,
});

export const seedProcedures: Procedure[] = [
  P(
    "Total Hip Replacement",
    "hip-replacement",
    "hip",
    "Direct anterior approach hip replacement, planned around your anatomy and activity goals.",
    "Total hip replacement relieves pain from arthritis and other conditions by replacing the worn ball and socket of the hip with implants.\n\nDr. Sarpong performs primary hip replacement through the direct anterior approach. Careful planning of implant size and position aims to restore leg length and hip mechanics.\n\nMany patients walk the day of surgery, and some are able to go home the same day when it is safe to do so.",
    ["Direct anterior approach", "Patients with spinal stiffness or deformity", "Same-day discharge when appropriate"],
  ),
  P(
    "Technology-Assisted & Robotic Knee Replacement",
    "knee-replacement",
    "knee",
    "Total knee replacement planned to your anatomy with robotic and technology-assisted guidance.",
    "Total knee replacement resurfaces the damaged ends of the thigh bone, shin bone and, when needed, kneecap, to relieve pain and restore function in advanced arthritis.\n\nDr. Sarpong uses enabling technology, including robotic-assisted systems and other technology-assisted guidance, to plan implant position and balance the knee’s soft tissues to the individual patient. He has published research on the accuracy of these systems and on how they affect recovery.\n\nThe right technique is chosen with each patient after a careful discussion of the options.",
    ["Robotic-assisted total knee replacement", "Technology-assisted surgical guidance", "Funded research on enabling technology"],
  ),
  P(
    "Partial Knee Replacement",
    "partial-knee-replacement",
    "knee",
    "For arthritis limited to one part of the knee, preserving healthy bone and ligaments.",
    "When arthritis is limited to one compartment of the knee, a partial (unicompartmental) knee replacement can replace only the damaged surface and preserve the healthy cartilage and ligaments.\n\nNot every patient is a candidate. Dr. Sarpong uses examination and imaging to determine whether partial or total knee replacement is the better option for you.",
    ["Bone- and ligament-preserving", "Careful patient selection", "Often a faster recovery"],
  ),
  P(
    "Revision Hip & Knee Replacement",
    "revision-surgery",
    "revision",
    "Expert care when a prior hip or knee replacement is painful, loose or infected.",
    "Revision surgery replaces some or all of a previous joint replacement that has loosened or become infected.\n\nRevision procedures are more complex than first-time joint replacement and require careful evaluation, planning and specialized implants. Dr. Sarpong teaches revision techniques at national courses and has published on outcomes after revision hip replacement, including through the anterior approach.",
    ["Loosening, wear & instability", "Periprosthetic joint infection", "Fractures around implants"],
  ),
  P(
    "Complex & Conversion Hip Replacement",
    "conversion-hip-replacement",
    "revision",
    "Hip replacement after prior fracture surgery, failed fixation or a partial hip replacement.",
    "Some patients develop arthritis or pain after a hip fracture repair, or after a partial (hemi) hip replacement. Converting to a total hip replacement in these settings requires removing hardware and managing altered anatomy.\n\nDr. Sarpong’s research includes several studies of conversion total hip replacement, including through the direct anterior approach.",
    ["After prior fracture fixation", "Conversion of hemiarthroplasty", "Post-traumatic arthritis"],
  ),
];

export const seedLocations: Location[] = [
  {
    _id: "location-hss-main",
    name: "Hospital for Special Surgery",
    institution: "Main Campus, Upper East Side",
    address: "535 East 70th Street\nNew York, NY 10021",
    phone: "212.774.7274",
    bookingUrl: "",
    mapUrl: "https://maps.google.com/?q=Hospital+for+Special+Surgery+535+East+70th+Street+New+York",
    note: "",
    startDate: "2026-12-01",
  },
];

export const seedIndustryRoles: IndustryRole[] = [
  {
    _id: "industry-smith-nephew",
    organization: "Smith+Nephew",
    role: "US Advisory Board, Member",
    type: "advisory",
    years: "2026–",
    current: true,
  },
  {
    _id: "industry-zimmer-c3",
    organization: "Zimmer Biomet",
    role: "Community Centered Care (C3) Advisory Board, Member",
    type: "advisory",
    years: "2024–",
    current: true,
    description: "Advisory work on health equity in joint replacement, including an invited talk on social determinants of health and arthroplasty outcomes.",
  },
  {
    _id: "industry-zimmer-education",
    organization: "Zimmer Biomet",
    role: "Course Co-Chair & Faculty, BioSkills courses",
    type: "education",
    years: "2024–",
    current: true,
    description: "Faculty and course leadership for primary and revision hip and knee arthroplasty BioSkills training for surgeons.",
  },
  {
    _id: "industry-polarisar",
    organization: "PolarisAR",
    role: "Surgeon Advisory Board",
    type: "advisory",
    years: "2023–",
    current: true,
    description: "Surgeon input on technology-assisted knee replacement.",
  },
  {
    _id: "industry-arpah",
    organization: "ARPA-H NOVAJoint",
    role: "Equity Advisory Board",
    type: "advisory",
    years: "2024–",
    current: true,
    description: "Advanced Research Projects Agency for Health program.",
  },
  {
    _id: "industry-columbia-tech",
    organization: "Columbia Orthopedics",
    role: "Technology & Innovation Committee",
    type: "committee",
    years: "2025–2026",
    current: false,
  },
];

export const seedInnovationProjects: InnovationProject[] = [
  {
    _id: "innovation-mixed-reality",
    title: "Technology-assisted knee replacement",
    summary:
      "Clinical studies of a technology-assisted guidance system for total knee replacement, comparing its accuracy and operative time with robotic assistance. Supported by William J. Matheson Foundation grants (2024, 2025).",
    technologies: ["Technology-assisted surgery", "Robotics", "Knee"],
    status: "Active",
    featured: true,
  },
  {
    _id: "innovation-robotics",
    title: "Robotic-assisted arthroplasty",
    summary:
      "Research on robotic knee replacement: soft-tissue balancing, reproducibility of registration, radiographic accuracy, cementless fixation and early recovery of motion.",
    technologies: ["Robotics", "Knee"],
    status: "Active",
    featured: true,
  },
  {
    _id: "innovation-ai",
    title: "Artificial intelligence in orthopaedics",
    summary:
      "Frameworks for the clinical readiness of AI tools in orthopaedic surgery, a primer on AI in hip and knee arthroplasty, and study of patient perspectives on ambient AI documentation.",
    technologies: ["Artificial intelligence", "Clinical documentation"],
    status: "Active",
    featured: true,
  },
  {
    _id: "innovation-value",
    title: "Value & perioperative efficiency",
    summary:
      "Applying an MBA lens to the operating room: value analysis of implants and supplies, turnover efficiency, and same-day discharge pathways.",
    technologies: ["Health-system value", "Operations"],
    status: "Ongoing",
  },
  {
    _id: "innovation-equity",
    title: "Social determinants of arthritis outcomes",
    summary:
      "Funded studies of how social and demographic factors shape arthritis presentation and knee replacement outcomes, supported by OSRF, JRGOS/Zimmer Biomet and the NYP Dalio Center for Health Justice.",
    technologies: ["Health equity", "Outcomes research"],
    status: "Active",
  },
];

export const seedGrants: Grant[] = [
  { _id: "grant-2026-nyp-innovation", title: "NewYork-Presbyterian Innovation Grant", funder: "NewYork-Presbyterian", year: "2026", role: "Principal Investigator", amount: "$16,500" },
  { _id: "grant-2026-dalio", title: "Evaluating the Impact of Social Determinants of Health on Arthritis Presentation and TKA Outcomes", funder: "NYP Dalio Center for Health Justice", year: "2026", role: "Principal Investigator", amount: "$50,000" },
  { _id: "grant-2025-matheson", title: "Enabling Technology in Total Knee Arthroplasty", funder: "William J. Matheson Foundation", year: "2025", role: "Principal Investigator", amount: "$50,000" },
  { _id: "grant-2025-jrgos", title: "Evaluating the Impact of Social Determinants of Health on Arthritis Presentation and TKA Outcomes", funder: "JRGOS / Zimmer Biomet Research Grant", year: "2025", amount: "$20,000" },
  { _id: "grant-2025-osrf", title: "Evaluating the Impact of Social Determinants of Health on Total Knee Arthroplasty Outcomes", funder: "OSRF Grant", year: "2025", amount: "$20,000" },
  { _id: "grant-2024-matheson", title: "Clinical Outcomes of Mixed Reality and Robotic Total Knee Arthroplasty", funder: "William J. Matheson Foundation", year: "2024", role: "Principal Investigator", amount: "$50,000" },
  { _id: "grant-2017-stryker", title: "Development of a Virtual PCL Model Using Cadaver Knees", funder: "Stryker Orthopedics Resident/Fellow Research Grant", year: "2017", role: "Resident Researcher" },
];

export const seedSpeaking: SpeakingItem[] = (cvSpeaking as Omit<SpeakingItem, "_id">[]).map((item, i) => ({
  _id: `speaking-cv-${i + 1}`,
  ...item,
}));

export const seedMedia: MediaItem[] = [
  {
    _id: "media-avant-garde-2024",
    title: "Orthopedic surgeons honored as 2024 Orthopedic Research All-Stars",
    outlet: "NewYork-Presbyterian Advances",
    type: "award",
    date: "2024",
    url: "https://www.nyp.org/advances/article/orthopedics/orthopedic-surgeons-honored-by-avant-garde-health-as-2024-orthopedic-research-all-stars",
    summary: "Recognized by Avant-garde Health for research using advanced technologies in knee and hip arthroplasty.",
    featured: true,
  },
  {
    _id: "media-vumedi-tto",
    title: "Tibial Tubercle Osteotomy for Revision Total Knee Arthroplasty",
    outlet: "VuMedi",
    type: "video",
    date: "2018-10",
    url: "https://www.vumedi.com/video/tibial-tubercle-osteotomy-for-revision-total-knee-arthroplasty/",
  },
  {
    _id: "media-vumedi-achilles",
    title: "Achilles Tendon Debridement and Repair for Insertional Achilles Tendinopathy",
    outlet: "VuMedi",
    type: "video",
    date: "2019-08",
    url: "https://www.vumedi.com/video/achilles-tendon-debridement-and-repair-for-insertional-achilles-tendinopathy/",
  },
];

/** Testimonials need written patient consent on file; none are pre-filled. */
export const seedTestimonials: Testimonial[] = [];

/** Manual entries and ORCID overrides. ORCID + the CV archive cover the rest. */
export const seedPublicationEntries: PublicationEntry[] = [
  { _id: "pub-featured-oscar", title: "From Accuracy to Adoption: A Clinical Readiness Framework for Artificial Intelligence in Orthopaedic Surgery (OSCAR)", featured: true },
  { _id: "pub-featured-sensor-rct", title: "No benefit to sensor-guided balancing compared with freehand balancing in TKA: a randomized controlled trial", featured: true },
  { _id: "pub-featured-language-concordant", title: "Language-concordant preoperative education is associated with reduced readmission rates after total knee arthroplasty", featured: true },
  { _id: "pub-featured-anterior-revision", title: "Aseptic Revision Total Hip Arthroplasty Through an Anterior Approach: Survivorship and Risk Factors for Re-Revision", featured: true },
];
