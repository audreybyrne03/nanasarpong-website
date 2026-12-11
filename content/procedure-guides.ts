/**
 * Patient-education content for each procedure page (/care/[slug]).
 * General information only — not a recovery timeline, which varies widely
 * from patient to patient. X-rays are de-identified (cropped, no names, dates
 * or facility markers) and shown beside the 3D illustrations.
 */
export interface XrayView { src: string; label: string; w: number; h: number }
export interface XrayCase { title: string; render?: string; before?: XrayView[]; after?: XrayView[]; caption: string }
export interface SeqStep { src: string; title: string; text: string }
export interface ProcedureGuide {
  model: { src: string; alt: string };
  whatItIs: string[];
  diagnosis: string[];
  nonSurgical: string[];
  whenSurgery: string[];
  approach: string[];
  xrays: XrayCase[];
  sequences?: { title: string; steps: SeqStep[] }[];
  dayOf: string[];
  questions: string[];
  readMore: { title: string; url: string }[];
}

const X = (n: string, label: string, w: number, h: number): XrayView => ({ src: `/xray/cases/${n}.jpg`, label, w, h });
const M = (n: string) => `/procedures/3d/${n}.jpg`;

/* shared before/after guidance */
export const beforeSurgery = [
  "A pre-operative visit to review your history, medications and imaging, and to plan the procedure.",
  "Medical clearance and any tests your team requests, such as blood work or an ECG.",
  "Instructions on which medications to pause (for example, blood thinners) and when to stop eating and drinking.",
  "Any dental work, skin problems or infections addressed ahead of time to lower the risk of infection.",
  "Preparing your home: clear walkways, remove loose rugs, set up a place to sit with a firm chair, and arrange for someone to help you at first.",
  "Exercises to build strength before surgery, if your team recommends them.",
];
export const afterSurgery = [
  "Getting up and walking with help, usually with a walker or cane at first, often the same day as surgery.",
  "Physical therapy and a home exercise program to restore strength and motion.",
  "A plan to manage pain, often combining several types of medication to reduce the need for opioids.",
  "Measures to prevent blood clots, such as medication, early walking and ankle pumps.",
  "Keeping your incision clean and dry and following your team's instructions for dressings and showering.",
  "Follow-up visits, often with X-rays, to check healing and your progress.",
];
export const callIf = [
  "Fever, chills, or increasing redness, warmth or drainage at the incision.",
  "New or increasing pain, swelling or tenderness in the calf or leg.",
  "New severe pain, a sudden change in the shape of the leg, or being unable to put weight on it.",
  "For chest pain or shortness of breath, call 911.",
];

const AAOS = {
  tha: { title: "Total Hip Replacement", url: "https://orthoinfo.aaos.org/en/treatment/total-hip-replacement/" },
  tka: { title: "Total Knee Replacement", url: "https://orthoinfo.aaos.org/en/treatment/total-knee-replacement/" },
  uka: { title: "Unicompartmental (Partial) Knee Replacement", url: "https://www.orthoinfo.org/treatment/unicompartmental-knee-replacement/" },
  kneeOA: { title: "Arthritis of the Knee", url: "https://orthoinfo.aaos.org/en/diseases--conditions/arthritis-of-the-knee/" },
  robotic: { title: "Robotic-Assisted Joint Replacement", url: "https://orthoinfo.aaos.org/en/treatment/robotic-assisted-joint-replacement" },
  rTHA: { title: "Revision Total Hip Replacement", url: "https://orthoinfo.aaos.org/en/treatment/revision-total-hip-replacement/" },
  rTKA: { title: "Revision Total Knee Replacement", url: "https://orthoinfo.aaos.org/en/treatment/revision-total-knee-replacement/" },
  fx: { title: "Hip Fractures", url: "https://orthoinfo.aaos.org/en/diseases--conditions/hip-fractures/" },
  outpatient: { title: "Outpatient Total Joint Replacement", url: "https://orthoinfo.aaos.org/en/treatment/outpatient-joint-replacement-surgery/" },
};

export const procedureGuides: Record<string, ProcedureGuide> = {
  "hip-replacement": {
    model: { src: M("hip-tha"), alt: "3D model of a total hip replacement inside a patient: collared triple-taper stem, ceramic head, polyethylene liner and porous-coated cup" },
    whatItIs: [
      "Hip arthritis wears away the smooth cartilage that lets the ball (femoral head) and socket (acetabulum) glide. The result is pain in the groin, thigh or buttock, stiffness, and difficulty walking, putting on shoes or sleeping.",
      "In a total hip replacement, the damaged ball is replaced with a ceramic or metal head on a stem placed inside the thighbone, and the socket is lined with a metal shell and a smooth liner.",
    ],
    diagnosis: [
      "A history of where and when the hip hurts, and what it keeps you from doing.",
      "An examination of motion, strength, gait and leg length, and a check that the pain isn't coming from the spine.",
      "Standing X-rays of the pelvis and hip, which show joint-space narrowing, bone spurs and changes in the shape of the joint.",
    ],
    nonSurgical: [
      "Activity changes, weight management and low-impact exercise such as cycling or swimming.",
      "Physical therapy to improve strength and flexibility.",
      "Anti-inflammatory or other medications, if safe for you.",
      "A cane or other walking aid.",
      "Image-guided injections in selected cases.",
    ],
    whenSurgery: [
      "Pain limits daily activities, work or sleep despite non-surgical treatment.",
      "X-rays show advanced arthritis that matches your symptoms.",
      "Stiffness or limp is affecting your quality of life.",
    ],
    approach: [
      "Hip replacement through either the direct anterior or the mini-posterior (STAR approach), selected for each patient's anatomy, bone quality, prior surgery and goals.",
      "Careful planning of implant size and position to restore leg length and hip mechanics.",
      "Special attention to patients with spinal stiffness or deformity, a group he has studied.",
      "Walking the day of surgery for many patients, and same-day discharge when it is safe.",
    ],
    xrays: [
      { title: "Severe arthritis to total hip", render: M("hip-tha"), before: [X("hip-oa", "Severe arthritis", 600, 670)], after: [X("hip-tha", "Total hip replacement", 1192, 1400)], caption: "Before: the joint space is gone and the femoral head is misshapen. After: a cementless stem, head and cup restore a smooth joint." },
      { title: "Avascular necrosis to a complex total hip", before: [X("hip-avn", "Avascular necrosis", 486, 950)], after: [X("hip-avn-tha", "Complex total hip", 517, 1032)], caption: "Avascular necrosis is loss of blood supply to the femoral head, which can lead to collapse. This complex replacement uses a cementless stem, a cup secured with a screw, and cables around the femur." },
    ],
    dayOf: [
      "Anesthesia is discussed with you in advance; many hip replacements are done with a spinal anesthetic and sedation.",
      "Surgery usually takes 1 to 2 hours.",
      "You'll start moving with help soon after surgery. Some patients go home the same day; others stay a night, depending on what is safest for them.",
    ],
    questions: [
      "Which approach do you recommend for me, and why?",
      "What type of implant will you use, and how long do implants typically last?",
      "Am I a candidate for going home the same day?",
      "Are there any movement precautions after surgery?",
    ],
    readMore: [AAOS.tha, AAOS.outpatient],
  },
  "knee-replacement": {
    model: { src: M("knee-tka"), alt: "3D model of a total knee replacement inside a patient, with the collateral ligaments" },
    whatItIs: [
      "Knee arthritis wears down the cartilage on the ends of the thighbone, shinbone and kneecap. It causes pain with walking and stairs, swelling, stiffness and sometimes a bow-legged or knock-kneed shape.",
      "In a total knee replacement, the worn surfaces are resurfaced with a metal femoral component and a metal tibial tray with a plastic insert, while the important ligaments that stabilize the knee are balanced.",
    ],
    diagnosis: [
      "A history of your symptoms and how they affect your activities.",
      "An examination of alignment, motion, ligament stability and the kneecap.",
      "Standing X-rays of the knee, sometimes with a full-length view of the leg, to assess arthritis and alignment.",
    ],
    nonSurgical: [
      "Low-impact exercise, weight management and physical therapy.",
      "Anti-inflammatory or other medications, if safe for you.",
      "Bracing, a cane or activity changes.",
      "Injections in selected cases.",
    ],
    whenSurgery: [
      "Pain and stiffness limit walking, stairs, work or sleep despite non-surgical care.",
      "X-rays show advanced arthritis that matches your symptoms.",
      "The knee is becoming more bowed, knock-kneed or unstable.",
    ],
    approach: [
      "Robotic-assisted and other technology-assisted guidance to plan implant position for your anatomy.",
      "Balancing the knee's soft tissues and ligaments to the individual patient.",
      "Published research on the accuracy of these systems and how they affect recovery.",
      "Choosing the technique with each patient after a careful discussion of the options.",
    ],
    xrays: [
      { title: "Severe arthritis to total knee", render: M("knee-tka"), before: [X("knee-oa", "Severe arthritis", 478, 1298)], after: [X("knee-tka", "Total knee, front", 668, 1400), X("knee-tka-lat", "Side view", 1600, 772)], caption: "Before: the joint space has narrowed, with bone spurs at the edges of the joint. After: the worn surfaces are resurfaced with a cementless total knee." },
      { title: "Complex knee replacement", after: [X("knee-complex", "Front view", 728, 1340), X("knee-complex-lat", "Side view", 1600, 635)], caption: "A complex knee replacement with a long tibial stem, reinforced with a plate and screws." },
    ],
    dayOf: [
      "Anesthesia is discussed with you in advance; many knee replacements are done with a spinal anesthetic and a nerve block for pain control.",
      "Surgery usually takes 1 to 2 hours.",
      "You'll start moving with help soon after surgery. Some patients go home the same day; others stay a night.",
    ],
    questions: [
      "Will you use robotic or technology-assisted guidance for my knee, and why?",
      "Is a partial knee replacement an option for me?",
      "What will physical therapy involve?",
      "How long do knee implants typically last?",
    ],
    readMore: [AAOS.tka, AAOS.robotic, AAOS.kneeOA],
  },
  "partial-knee-replacement": {
    model: { src: M("knee-uka"), alt: "3D model of a partial (unicompartmental) knee replacement inside a patient, with the ACL, PCL and collateral ligaments preserved" },
    whatItIs: [
      "Sometimes arthritis affects only one part of the knee — most often the inner (medial) side — while the rest of the cartilage and the ligaments are healthy.",
      "A partial (unicompartmental) knee replacement resurfaces only the damaged compartment and keeps the healthy bone, cartilage and all four main ligaments, including the ACL and PCL.",
    ],
    diagnosis: [
      "An examination to confirm the pain is in one compartment and the ligaments, including the ACL, are intact.",
      "Standing X-rays, and sometimes stress X-rays or an MRI, to check the other compartments.",
    ],
    nonSurgical: [
      "Low-impact exercise, weight management and physical therapy.",
      "Medications, bracing or injections in selected cases.",
    ],
    whenSurgery: [
      "Pain is localized to one side of the knee and limits your activities.",
      "Arthritis is confined to one compartment, the ligaments are intact, and the knee has good motion.",
    ],
    approach: [
      "Careful patient selection using examination and imaging to decide between partial and total knee replacement.",
      "Preserving healthy bone, cartilage and ligaments when a partial replacement is appropriate.",
    ],
    xrays: [],
    dayOf: [
      "Anesthesia is discussed with you in advance.",
      "Partial knee replacement is done through a smaller incision, and many patients go home the same day.",
    ],
    questions: [
      "Am I a good candidate for a partial rather than a total knee replacement?",
      "What happens if arthritis develops in another part of the knee later?",
      "Will you use robotic or technology-assisted guidance?",
    ],
    readMore: [AAOS.uka, AAOS.robotic],
  },
  "revision-surgery": {
    model: { src: M("knee-revision"), alt: "3D model of a revision knee replacement with stemmed femoral and tibial components" },
    whatItIs: [
      "Most hip and knee replacements work well for many years. Some develop problems, such as loosening of the implant from the bone or infection.",
      "Revision surgery removes some or all of the original implant and replaces it, often with specialized components that have stems, cones or augments to make up for lost bone.",
    ],
    diagnosis: [
      "A careful history of when the problem began and how the joint has changed.",
      "An examination of stability, alignment and motion.",
      "Serial X-rays to look for loosening, wear or bone loss, and sometimes a CT scan.",
      "Blood tests and, when needed, a joint aspiration to rule out infection.",
    ],
    nonSurgical: [
      "When symptoms are mild and the implant is not loose or infected, monitoring with regular X-rays may be appropriate.",
      "Infection is treated in coordination with infectious disease specialists.",
    ],
    whenSurgery: [
      "Loosening: the implant has come loose from the bone, causing pain and sometimes bone loss.",
      "Infection: bacteria around the implant, which usually requires surgery together with antibiotics.",
    ],
    approach: [
      "Thorough evaluation and planning before surgery, including the cause of failure.",
      "Specialized revision implants, stems, cones and augments as needed.",
      "Teaching revision techniques at national courses, and published research on outcomes after revision hip replacement, including through the anterior approach.",
    ],
    xrays: [
      { title: "Loosened knee replacement to revision", render: M("knee-revision"), before: [X("knee-loose", "Loosened implant", 674, 1346)], after: [X("knee-revision", "Revision", 641, 1400)], caption: "Before: the knee replacement has loosened from the bone. After: revision components with long stems that anchor in healthier bone." },
      { title: "Revision hip replacement", render: M("hip-revision"), after: [X("hip-revision", "Revision", 732, 1400)], caption: "A revision hip replacement, with the new cup secured with a screw." },
    ],
    sequences: [
      {
        title: "Revision knee replacement, step by step",
        steps: [
          { src: M("knee-loose"), title: "A failing knee replacement", text: "The tibial component has loosened and tilted, with bone loss beneath it." },
          { src: M("knee-removal"), title: "Removing the old implant", text: "The worn components are carefully removed while preserving as much bone as possible." },
          { src: M("knee-revision"), title: "Reconstruction with stems", text: "New components with stems, an augment and a cone restore stable support." },
        ],
      },
      {
        title: "Revision hip replacement, step by step",
        steps: [
          { src: M("hip-loose"), title: "A failing hip replacement", text: "The cup has shifted and bone has been lost around the loosened implant." },
          { src: M("hip-removal"), title: "Removing the old implant", text: "The loose cup and stem are removed." },
          { src: M("hip-revision"), title: "Reconstruction", text: "A revision cup with screws and a long fluted stem that anchors in healthy bone further down the femur." },
        ],
      },
    ],
    dayOf: [
      "Revision surgery is longer and more complex than a first-time replacement, and planning is tailored to the cause of failure.",
      "Many patients stay in the hospital for a short time afterward; your team will discuss what to expect.",
    ],
    questions: [
      "What is causing my implant to fail, and how sure are we?",
      "Will all or only part of the implant need to be replaced?",
      "Is infection a concern, and how will it be ruled out?",
      "What are the specific risks of revision surgery for me?",
    ],
    readMore: [AAOS.rTHA, AAOS.rTKA],
  },
  "conversion-hip-replacement": {
    model: { src: M("conv-tha"), alt: "3D model of a conversion hip replacement with a long femoral stem and cerclage cables" },
    whatItIs: [
      "Some patients develop pain or arthritis after a hip fracture repair, or the fixation fails — for example, when a screw cuts out of the femoral head or the fracture does not heal.",
      "Conversion total hip replacement removes the old hardware and replaces the hip, often with longer stems and specialized techniques to manage the altered anatomy.",
    ],
    diagnosis: [
      "A history of the original injury and surgery.",
      "X-rays and often a CT scan to assess the hardware, bone healing and bone quality.",
      "Tests to rule out infection when appropriate.",
    ],
    nonSurgical: [
      "Some patients with mild symptoms can be monitored, with walking aids and physical therapy.",
    ],
    whenSurgery: [
      "Failed fixation, a fracture that has not healed, collapse of the femoral head, or painful post-traumatic arthritis.",
      "A displaced femoral neck fracture, where hip replacement is often preferred over fixation in older adults.",
    ],
    approach: [
      "Hardware removal and hip replacement planned around the prior surgery.",
      "Several published studies of conversion total hip replacement, including through the direct anterior approach.",
    ],
    xrays: [
      { title: "Failed fracture fixation to total hip", render: M("conv-tha"), before: [X("screws-failed", "Screws from a fracture repair", 986, 1286)], after: [X("conv-tha", "Conversion total hip", 982, 1312)], caption: "Before: screws from an earlier hip fracture repair. After: the hardware is removed and the hip is replaced." },
      { title: "Hip fracture", before: [X("hip-fracture", "Hip fracture, side view", 1600, 947)], caption: "A hip fracture seen from the side. Depending on the fracture and the patient, it may be treated with fixation or hip replacement." },
    ],
    sequences: [
      {
        title: "From failed fixation to hip replacement",
        steps: [
          { src: M("nail-failed"), title: "Failed fracture fixation", text: "A nail and lag screw were used to repair a hip fracture; the head has collapsed and the screw has cut out." },
          { src: M("conv-tha"), title: "Conversion to a total hip", text: "The hardware is removed and the hip is replaced, with a long stem and cables to protect the femur." },
        ],
      },
    ],
    dayOf: [
      "Conversion surgery is more involved than a routine hip replacement because hardware must be removed and anatomy may be altered.",
      "Your team will discuss the expected hospital stay and any weight-bearing instructions.",
    ],
    questions: [
      "Why did the original repair fail?",
      "Will all of the hardware be removed?",
      "What type of stem will you use, and why?",
    ],
    readMore: [AAOS.fx, AAOS.tha],
  },
};
