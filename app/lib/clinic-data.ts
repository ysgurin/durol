export type ProofCategory = "all" | "video" | "breeding" | "calving" | "herd";

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  featured?: boolean;
  description: string;
  highlights: string[];
  icon: "breeding" | "ultrasound" | "bull" | "calving" | "vaccine" | "surgery";
}

export interface ProofItem {
  id: string;
  type: "image" | "video";
  category: Exclude<ProofCategory, "all" | "video">;
  title: string;
  location: string;
  dateLabel: string;
  breed: string;
  leadSpecialist: string;
  outcome: string;
  summary: string;
  imageSrc: string;
  videoSrc?: string;
  duration?: string;
  caseCode: string;
}

export interface BreedingStep {
  step: string;
  title: string;
  subtitle: string;
  detail: string;
  metric: string;
}

export interface ProfessionalProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  isLead?: boolean;
  specialtySummary: string;
  bio: string;
  photoSrc: string;
  phone: string;
  phoneRaw: string;
  email: string;
  zones: string[];
  languages: string[];
  focusAreas: string[];
}

export const AGENCY_PROFILE = {
  name: "Durol Cattle & Genetics",
  shortName: "Durol Cattle & Genetics",
  tagline: "Bovine Breeding, Herd Health & Mobile Ranch Care",
  location: "Adamawa State, Nigeria",
  headquarters:
    "Plot 14, Karewa Veterinary & Livestock Corridor, Jimeta–Yola, Adamawa State, Nigeria",
  dispatchPhone: "+234 803 400 7210",
  dispatchPhoneRaw: "2348034007210",
  emergencyPhone: "+234 809 745 3120",
  emergencyPhoneRaw: "2348097453120",
  generalEmail: "contact@durolcattle.ng",
  breedingEmail: "breeding@durolcattle.ng",
  hours: "Mon – Sat: 7:00 AM – 6:00 PM WAT (24/7 Emergency Calving & Ranch Dispatch)",
  languages: ["English", "Hausa", "Fulfulde"],
  lgasServed: [
    "Yola North & Yola South",
    "Girei & Fufore",
    "Mayo-Belwa & Jada",
    "Numan & Demsa",
    "Ganye & Toungo",
    "Gombi, Song & Hong",
    "Mubi North & Mubi South",
  ],
};

export const PROFESSIONALS: ProfessionalProfile[] = [
  {
    id: "dr-yusuf-salihu",
    name: "Dr. Yusuf Salihu",
    credentials: "DVM, MVSc (Theriogenology)",
    role: "Founder & Lead Bovine Reproduction Specialist",
    isLead: true,
    specialtySummary: "Cow Breeding, Artificial Insemination & Ultrasound",
    bio: "Founder of Durol Cattle & Genetics. Dr. Yusuf leads timed Artificial Insemination programs, estrus synchronization, 35-day portable ultrasound pregnancy verification, and breeding soundness audits across Adamawa State.",
    photoSrc: "/images/dr-yusuf-portrait.jpg",
    phone: "+234 803 412 8950",
    phoneRaw: "2348034128950",
    email: "dr.yusuf@durolcattle.ng",
    zones: ["Yola North & South", "Girei", "Fufore", "Mayo-Belwa"],
    languages: ["English", "Hausa", "Fulfulde"],
    focusAreas: [
      "Timed AI & Estrus Sync",
      "Ultrasound Pregnancy Scans",
      "Bull Soundness Evaluation",
    ],
  },
  {
    id: "dr-amina-bello",
    name: "Dr. Amina Bello",
    credentials: "DVM, MPVM (Preventive Vet Medicine)",
    role: "Senior Herd Health & Biosecurity Veterinarian",
    specialtySummary: "Cold-Chain Vaccination & Disease Surveillance",
    bio: "Heads large-herd immunization campaigns, brucellosis and reproductive disease screening, cold-chain vaccine logistics, and dry-season nutrition planning for dairy cooperatives and pastoralist camps.",
    photoSrc: "/images/dr-amina-portrait.jpg",
    phone: "+234 806 529 1408",
    phoneRaw: "2348065291408",
    email: "dr.amina@durolcattle.ng",
    zones: ["Song", "Gombi", "Hong", "Girei"],
    languages: ["English", "Hausa", "Fulfulde"],
    focusAreas: [
      "CBPP, FMD & Blackleg Drives",
      "Brucellosis & Mastitis Control",
      "Calf Survival Protocols",
    ],
  },
  {
    id: "dr-ibrahim-danjuma",
    name: "Dr. Ibrahim Danjuma",
    credentials: "DVM, MVSc (Veterinary Surgery)",
    role: "Bovine Surgeon & Obstetric Specialist",
    specialtySummary: "Calving Emergencies, Dystocia & Field Surgery",
    bio: "Leads emergency mobile surgical and obstetric interventions across Southern and Northern Adamawa, handling difficult calvings, caesarean deliveries, acute bloat, and wound recovery on-site.",
    photoSrc: "/images/dr-ibrahim-portrait.jpg",
    phone: "+234 809 745 3120",
    phoneRaw: "2348097453120",
    email: "dr.ibrahim@durolcattle.ng",
    zones: ["Numan & Demsa", "Ganye & Jada", "Mubi North & South"],
    languages: ["English", "Hausa"],
    focusAreas: [
      "24/7 Calving & Dystocia Care",
      "Rumenotomy & Wound Surgery",
      "Post-Partum Recovery",
    ],
  },
  {
    id: "sadiq-umar",
    name: "Sadiq Umar",
    credentials: "HND Animal Health & Certified AI Technician",
    role: "Senior AI Technician & Herd Records Coordinator",
    specialtySummary: "Heat Detection, Crush Restraint & Ear-Tag Registry",
    bio: "Coordinates ranch-level heat observation, liquid-nitrogen semen tank readiness, ear-tag herd identification, and photo/video documentation for every breeding cycle.",
    photoSrc: "/images/sadiq-umar-portrait.jpg",
    phone: "+234 812 308 6641",
    phoneRaw: "2348123086641",
    email: "sadiq.umar@durolcattle.ng",
    zones: ["Yola Corridor", "Fufore", "Mayo-Belwa"],
    languages: ["Hausa", "Fulfulde", "English"],
    focusAreas: [
      "Heat Detection & Crush Setup",
      "Ear-Tag & Calving Logs",
      "Field Photo/Video Proof",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "cow-breeding",
    title: "Cow Breeding & Artificial Insemination",
    tag: "Flagship Agency Service",
    featured: true,
    icon: "breeding",
    description:
      "Structured reproductive programs run by our theriogenology team—combining estrus synchronization, timed Artificial Insemination (AI), and vetted genetics for higher milk yields and heavier calves.",
    highlights: [
      "Timed AI for Bunaji, Adamawa Gudali & dairy crossbreeds",
      "Strict liquid-nitrogen semen handling & hygiene",
      "Ovarian cyclicity & heat-detection supervision",
    ],
  },
  {
    id: "ultrasound-scan",
    title: "Ultrasound & Pregnancy Diagnosis",
    tag: "Diagnostics",
    icon: "ultrasound",
    description:
      "Portable field ultrasonography and rectal palpation from 30–35 days post-insemination to confirm conception early and keep calving intervals tight.",
    highlights: [
      "Early 35-day fetal viability verification",
      "Open-cow identification & rapid re-breeding",
      "Fetal age estimation for dry-off planning",
    ],
  },
  {
    id: "bull-soundness",
    title: "Bull Soundness & Sire Selection",
    tag: "Genetics",
    icon: "bull",
    description:
      "Comprehensive Breeding Soundness Examinations (BSE) for herd sires to eliminate sub-fertile bulls before the mating season begins.",
    highlights: [
      "Scrotal circumference & physical structural exam",
      "Microscopic semen motility & morphology check",
      "Adamawa Gudali & Sokoto Gudali sire pairing",
    ],
  },
  {
    id: "calving-care",
    title: "Calving Assistance & Neonatal Care",
    tag: "Obstetrics",
    icon: "calving",
    description:
      "Rapid mobile obstetric response across Adamawa LGAs for difficult calvings (dystocia), retained placenta treatment, uterine recovery, and newborn calf vitality.",
    highlights: [
      "24/7 emergency calving & caesarean readiness",
      "Newborn navel antisepsis & colostrum guidance",
      "Post-partum metritis prevention",
    ],
  },
  {
    id: "herd-vaccination",
    title: "Herd Health & Cold-Chain Vaccination",
    tag: "Preventive Care",
    icon: "vaccine",
    description:
      "Scheduled immunization drives and serological screening across commercial ranches and pastoral settlements with verified cold-chain vaccine storage.",
    highlights: [
      "CBPP, FMD, Blackleg & Lumpy Skin protection",
      "Brucellosis & reproductive disease screening",
      "Strategic tick & trypanosomiasis control",
    ],
  },
  {
    id: "surgery-nutrition",
    title: "Bovine Surgery & Herd Nutrition",
    tag: "Clinical Care",
    icon: "surgery",
    description:
      "On-farm surgical interventions, acute bloat relief, metabolic disorder correction, and dry-season mineral supplementation tailored to Adamawa pasture cycles.",
    highlights: [
      "Rumenotomy, wound repair & abscess management",
      "Dry-season mineral & protein ration balancing",
      "Mastitis culture & udder health management",
    ],
  },
];

export const BREEDING_STEPS: BreedingStep[] = [
  {
    step: "01",
    title: "Herd & Dam Assessment",
    subtitle: "Pre-breeding readiness audit",
    detail:
      "Every cow is ear-tagged, body-condition scored (target BCS 3.0+), dewormed, and checked for uterine or ovarian readiness before entering a breeding batch.",
    metric: "100% Ear-Tag & BCS Logged",
  },
  {
    step: "02",
    title: "Estrus Sync & Sire Matching",
    subtitle: "Controlled ovulation & genetics",
    detail:
      "Targeted hormonal synchronization brings cows into uniform heat so insemination happens at peak fertility, paired with proven dairy or beef sires.",
    metric: "Timed AI Window (12–18 hrs)",
  },
  {
    step: "03",
    title: "Insemination & 35-Day Scan",
    subtitle: "Precision AI & ultrasound proof",
    detail:
      "Hygienic insemination inside a cattle crush minimizes stress. At day 35, portable ultrasound confirms viable pregnancies on-site with visual proof for the owner.",
    metric: "35-Day Portable Ultrasound",
  },
  {
    step: "04",
    title: "Gestation & Calf Delivery",
    subtitle: "From conception to thriving calf",
    detail:
      "Trimester mineral supplementation, safe calving supervision, and neonatal care ensure high calf survival and strong weaning weights.",
    metric: "Full Calving Follow-Up",
  },
];

export const PROOF_ITEMS: ProofItem[] = [
  {
    id: "video-ai-ultrasound",
    type: "video",
    category: "breeding",
    caseCode: "VID-AD-2026-01",
    title: "Timed AI, Ultrasound Scan & Verified Calving Reel",
    location: "Yola North & Girei Corridor, Adamawa",
    dateLabel: "Field Case Reel • 2026",
    breed: "Adamawa Gudali & White Fulani (Bunaji)",
    leadSpecialist: "Dr. Yusuf Salihu & Sadiq Umar",
    outcome: "Confirmed 35-day pregnancies & healthy ear-tagged calf crop",
    duration: "00:12",
    imageSrc: "/images/proof-ai-breeding.jpg",
    videoSrc: "/videos/breeding-ai-ultrasound-reel.webm",
    summary:
      "Step-by-step field documentation showing crush restraint, portable ultrasound pregnancy confirmation on an Adamawa Gudali dam, body condition follow-up on Tag NG-210, and thriving calves at 10 weeks.",
  },
  {
    id: "video-bull-herd",
    type: "video",
    category: "herd",
    caseCode: "VID-AD-2026-02",
    title: "Breeding Bull Evaluation & Cold-Chain Herd Protocol",
    location: "Mayo-Belwa & Mubi Ranch Network, Adamawa",
    dateLabel: "Herd Protocol Reel • 2026",
    breed: "Adamawa Gudali, Bunaji & Red Bororo",
    leadSpecialist: "Dr. Yusuf Salihu & Dr. Amina Bello",
    outcome: "Cleared breeding sires & cold-chain herd immunization",
    duration: "00:12",
    imageSrc: "/images/proof-breeding-bull.jpg",
    videoSrc: "/videos/bull-selection-herd-program.webm",
    summary:
      "Field video log covering breeding soundness assessment of a prize Adamawa Gudali sire, chilled vaccine administration at the ranch corral, and resulting herd vigor.",
  },
  {
    id: "photo-ai-ultrasound",
    type: "image",
    category: "breeding",
    caseCode: "IMG-AI-041",
    title: "Portable Ultrasound Pregnancy Check in Crush",
    location: "Girei Livestock Farm, Adamawa",
    dateLabel: "March 2026",
    breed: "Adamawa Gudali",
    leadSpecialist: "Dr. Yusuf Salihu, DVM",
    outcome: "35-day viable pregnancy confirmed on monitor",
    imageSrc: "/images/proof-ai-breeding.jpg",
    summary:
      "Calm cow safely restrained in a galvanized handling crush during a 35-day post-insemination ultrasound scan with live screen verification for the farm manager.",
  },
  {
    id: "photo-healthy-calves",
    type: "image",
    category: "calving",
    caseCode: "IMG-CLV-118",
    title: "Bunaji & Friesian-Bunaji Crossbred Calf Crop",
    location: "Fufore Grazing Reserve, Adamawa",
    dateLabel: "February 2026",
    breed: "White Fulani & F1 Dairy Crossbred",
    leadSpecialist: "Dr. Yusuf Salihu & Dr. Ibrahim Danjuma",
    outcome: "3 healthy tagged calves thriving alongside dams",
    imageSrc: "/images/proof-healthy-calves.jpg",
    summary:
      "Outcome from a synchronized breeding batch: two robust Bunaji calves and one F1 dairy crossbred calf wearing numbered yellow ear tags at 10 weeks post-calving.",
  },
  {
    id: "photo-breeding-bull",
    type: "image",
    category: "breeding",
    caseCode: "IMG-BSE-029",
    title: "Cleared Adamawa Gudali Breeding Sire",
    location: "Mayo-Belwa Breeding Ranch, Adamawa",
    dateLabel: "January 2026",
    breed: "Adamawa Gudali Sire",
    leadSpecialist: "Dr. Yusuf Salihu, DVM",
    outcome: "Passed Breeding Soundness Exam (>80% progressive motility)",
    imageSrc: "/images/proof-breeding-bull.jpg",
    summary:
      "Broad-chested Adamawa Gudali bull certified for natural service after physical, scrotal, and microscopic semen evaluation.",
  },
  {
    id: "photo-herd-vaccine",
    type: "image",
    category: "herd",
    caseCode: "IMG-HRD-074",
    title: "Cold-Chain Herd Vaccination & Fertility Screening",
    location: "Song–Gombi Cattle Corridor, Adamawa",
    dateLabel: "February 2026",
    breed: "Bunaji & Red Bororo Herd (120 Head)",
    leadSpecialist: "Dr. Amina Bello, DVM",
    outcome: "Full dry-season immunization & mineral boost completed",
    imageSrc: "/images/proof-herd-vaccination.jpg",
    summary:
      "Agency mobile veterinary team verifying vaccine vial temperature inside an insulated field cooler before inoculating a pastoral breeding herd.",
  },
];
