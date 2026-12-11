import type { SlidePhoto } from "@/components/Slides";

/** Research page header: podium and panel photos. */
export const researchPhotos: SlidePhoto[] = [
  { src: "/photos/podium-panel.jpg", alt: "Dr. Sarpong presenting at a podium beside a faculty panel", caption: "Podium presentation and faculty panel", position: "18% 40%" },
  { src: "/photos/podium-northeast-arthroplasty.jpg", alt: "Dr. Sarpong speaking at the Northeast Arthroplasty Conference", caption: "Northeast Arthroplasty Conference", position: "50% 45%" },
  { src: "/photos/podium-blue-stage.jpg", alt: "Dr. Sarpong at the podium on a conference stage with panelists", caption: "Case presentation and panel discussion", position: "8% 40%" },
];

/** Speaking & Education page header: teaching and talks. */
export const speakingPhotos: SlidePhoto[] = [
  { src: "/photos/teaching-hip-models.jpg", alt: "Dr. Sarpong teaching a group of nurses with hip replacement models", caption: "Teaching a hands-on joint replacement session", position: "15% 35%" },
  { src: "/photos/talk-value-based-care.jpg", alt: "Dr. Sarpong giving a talk on value-based care", caption: "Talk on value-based care innovation", position: "72% 55%" },
  { src: "/photos/speaking-microphone.jpg", alt: "Dr. Sarpong speaking into a microphone", caption: "Invited remarks", position: "45% 40%" },
  { src: "/photos/gala-remarks.jpg", alt: "Dr. Sarpong giving remarks at an evening event", caption: "Evening program remarks", position: "30% 40%" },
  { src: "/photos/aaos-annual-meeting.jpg", alt: "Dr. Sarpong at the AAOS 2023 Annual Meeting", caption: "AAOS Annual Meeting, 2023", position: "50% 40%" },
];

/** Hip & Knee Care page photo. */
export const carePhoto: SlidePhoto = {
  src: "/photos/operating-room.jpg",
  alt: "Dr. Sarpong performing a joint replacement in the operating room",
  caption: "In the operating room",
};

/** Patient social media features (public posts made by the patient). */
export const patientReels = {
  handle: "ezequieldelarosa",
  profileUrl: "https://www.instagram.com/ezequieldelarosa/",
  reels: [
    { id: "Deg42_NScvd", url: "https://www.instagram.com/reel/Deg42_NScvd/" },
    { id: "DfCoWxjSmYK", url: "https://www.instagram.com/reel/DfCoWxjSmYK/" },
  ],
};

/**
 * Photos of Dr. Sarpong with patients. These are only shown once each
 * patient's written permission to appear on this website has been confirmed.
 * Consent confirmed by Dr. Sarpong (Dec 2026).
 */
export const PATIENT_PHOTOS_CONSENT_CONFIRMED = true;

export const patientPhotos: SlidePhoto[] = [
  { src: "/photos/patient-1.jpg", alt: "Dr. Sarpong shaking hands with a patient in clinic" },
  { src: "/photos/patient-2.jpg", alt: "Dr. Sarpong with a patient holding a hip model in clinic" },
  { src: "/photos/patient-3.jpg", alt: "Dr. Sarpong with patients in clinic" },
];
