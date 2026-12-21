export type CoachEducation = {
  credential: string;
  institution: string;
};

export type CoachRole = {
  title: string;
  organisation: string;
  detail?: string;
};

export type CoachPublication = {
  number: string;
  title: string;
  venue: string;
  year?: string;
  links?: readonly { label: string; url: string }[];
};

export type CoachProfile = {
  name: string;
  firstName: string;
  role: string;
  initials: string;
  affiliation: string;
  location: string;
  orcid: string;
  orcidUrl: string;
  /** Leave empty to display the monogram badge; add e.g. "/james-odubia.jpg" when a portrait is ready. */
  photoUrl: string;
  photoAlt: string;
  experienceBadge: string;
  headline: string;
  shortBio: string;
  bio: readonly string[];
  education: readonly CoachEducation[];
  distinctions: readonly string[];
  roles: readonly CoachRole[];
  expertiseAreas: readonly string[];
  coachingLevels: readonly string[];
  coachingSubjects: readonly string[];
  publicationsSummary: string;
  publications: readonly CoachPublication[];
  highlights: readonly { label: string; value: string }[];
  sameAs: readonly { label: string; url: string }[];
};

export const coachContent = {
  seo: {
    title: "James Success Odubia — Research Coach",
    description:
      "Meet James Success Odubia, PhD researcher, published author and UK dissertation adviser leading 1:1 academic coaching at 360 Scholar Research.",
    imageUrl: "/og-about.jpg",
    imageAlt: "James Success Odubia — PhD Researcher & Research Coach at 360 Scholar Research"
  },
  hero: {
    kicker: "COACH PROFILE · 360 SCHOLAR RESEARCH",
    title: "James Success Odubia",
    subtitle: "PhD Researcher & Research Coach",
    lede:
      "Department of Health Promotion & Education, Faculty of Public Health, College of Medicine, University of Ibadan — bringing active doctoral research, UK dissertation advising and published scholarship to every one-to-one coaching session."
  },
  leadCoach: {
    name: "James Success Odubia",
    firstName: "James",
    role: "PHD RESEARCHER & RESEARCH COACH",
    initials: "JO",
    affiliation:
      "Department of Health Promotion & Education, Faculty of Public Health, College of Medicine, University of Ibadan",
    location: "Ibadan, Nigeria · UK Dissertation Adviser",
    orcid: "0000-0002-0924-6133",
    orcidUrl: "https://orcid.org/0000-0002-0924-6133",
    photoUrl: "",
    photoAlt: "James Success Odubia, PhD Researcher and Research Coach at 360 Scholar Research",
    experienceBadge: "PhD Researcher · Published Author (7 Articles + 1 Textbook)",
    headline: "Frontline doctoral research experience, focused on your progress.",
    shortBio:
      "As a PhD researcher in Public Health (University of Ibadan) and Lecturer & Research Adviser supervising final-year UK undergraduate dissertations, James brings active published scholarship directly into one-to-one coaching across methodology, critical writing and thesis development.",
    bio: [
      "James Success Odubia is a dedicated researcher with a strong commitment to advancing public health through health promotion and evidence-based research. His scholarly vision is informed by the conviction that research provides a vital framework for reflecting on the past, sustaining the present, and projecting into the future.",
      "As a PhD researcher at the University of Ibadan's Faculty of Public Health, James brings frontline academic experience to every coaching session—from research design and methodology to academic writing, critical analysis, and thesis development. He has guided undergraduate students through their final dissertations and understands the pressures of studying at every level, from undergraduate to doctoral.",
      "James is an Infectious Diseases activist, health educator, and the founder of Health Tonic. His long-term vision is to become a Professor of Public Health, and he channels that academic passion into every student he supports."
    ],
    education: [
      {
        credential: "PhD (in progress) — Health Promotion & Education",
        institution: "Faculty of Public Health, University of Ibadan, Nigeria"
      },
      {
        credential: "Diploma — Infectious Diseases and Immunity",
        institution: "The Open University"
      },
      {
        credential: "Healthcare Leadership (Alumni)",
        institution: "Duke University"
      }
    ],
    distinctions: [
      "UNHD Scholar",
      "EI (Emerging Issues) Scholar",
      "CAM Scholar",
      "DUM Scholar",
      "OYW (One Young World) Scholar",
      "Infectious Diseases Activist & FGM Advocate",
      "Founder, Health Tonic"
    ],
    roles: [
      {
        title: "PhD Researcher",
        organisation:
          "Department of Health Promotion & Education, Faculty of Public Health, College of Medicine, University of Ibadan, Nigeria"
      },
      {
        title: "Lecturer & Research Adviser",
        organisation: "Dove Francies University (DFICU), England, UK",
        detail: "Supervising final-year undergraduate dissertations"
      },
      {
        title: "Head of Research & Data Analytics",
        organisation: "Expaat.co",
        detail: "Task coordination, progress monitoring, proofreading and research oversight"
      },
      {
        title: "Senior Researcher",
        organisation: "Datagenius Consulting Nigeria Limited, Lagos",
        detail: "Empirical research, analytical reporting and research commentaries"
      },
      {
        title: "Research Assistant (prior)",
        organisation: "MOSET Education Network"
      }
    ],
    expertiseAreas: [
      "Public Health",
      "Health Promotion",
      "Infectious Diseases",
      "Women's Health",
      "Research Methodology",
      "Academic Writing",
      "Mental Health",
      "Epidemiology",
      "Health Education",
      "Evidence-Based Research",
      "Data Analysis",
      "Dissertation Coaching"
    ],
    coachingLevels: [
      "Foundation / Access",
      "Undergraduate",
      "Postgraduate / Master's",
      "Doctoral / PhD",
      "Vocational & Professional"
    ],
    coachingSubjects: [
      "Public Health & Health Sciences",
      "Research Design & Methodology",
      "Thesis & Dissertation Coaching",
      "Academic Writing & Feedback",
      "Data Analysis & Interpretation",
      "Critical Analysis & Argumentation",
      "Citations & Referencing",
      "Social Sciences & Humanities"
    ],
    publicationsSummary: "7 Peer-Reviewed Articles + 1 Textbook",
    publications: [
      {
        number: "01",
        title:
          "Knowledge, Perception, and Intention to Promote Malaria Vaccination Among Students in Southwestern Nigeria: A Cross-Sectional Study",
        venue: "Health Science Reports (Wiley & PMC)",
        year: "2026",
        links: [
          {
            label: "Wiley DOI",
            url: "https://onlinelibrary.wiley.com/doi/10.1002/hsr2.73290"
          },
          {
            label: "PubMed Central (PMC)",
            url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13678115"
          }
        ]
      },
      {
        number: "02",
        title:
          "Cervical Cancer Knowledge, Misinformation Exposure, and Screening Self-Efficacy Among Female Health Technology Students in Ogun State, Nigeria",
        venue: "Journal of Nursing Midwifery and Allied Health Sciences",
        year: "2026"
      },
      {
        number: "03",
        title:
          "Gender Differences in the Prevalence, Manifestation, and Coping Mechanism of Social Anxiety Among University Students in the United Kingdom",
        venue: "Research Article",
        year: "2026"
      },
      {
        number: "04",
        title:
          "Mental Health Dynamics and Emotional Responses Before, During, and After Gambling: A Cross-Sectional Study of Male and Female Bettors in Sagamu, Ogun State",
        venue: "IPS Journal of Global Health and Epidemiology",
        year: "2025"
      },
      {
        number: "05",
        title:
          "Mental Health in Times of Disease Outbreaks: The Case of African University Students under COVID-19 Quarantine",
        venue: "Research Article",
        year: "2025"
      },
      {
        number: "06",
        title:
          "Navigating Menstrual Health: A Study on Hygiene Practices Among Adolescent Girls in Akure North, Nigeria",
        venue: "IPS Journal of Public Health"
      },
      {
        number: "07",
        title: "A Critical Analysis on the Management of Sickle Cell Diseases in Nigeria",
        venue: "ResearchGate",
        year: "2023"
      }
    ],
    highlights: [
      { label: "Doctoral research", value: "PhD (in progress), Faculty of Public Health — University of Ibadan" },
      { label: "UK advising", value: "Lecturer & Research Adviser (DFICU, England, UK)" },
      { label: "Publications", value: "7 peer-reviewed articles (incl. Wiley / PMC) + 1 textbook" }
    ],
    sameAs: [
      { label: "ORCID", url: "https://orcid.org/0000-0002-0924-6133" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/odubiajamessuccess" },
      { label: "ResearchGate", url: "https://www.researchgate.net/profile/James-Odubia" },
      { label: "Academia.edu", url: "https://ibadan.academia.edu/JamesOdubia" },
      { label: "Frontiers Loop", url: "https://loop.frontiersin.org/people/1963078/overview" },
      { label: "PMC Article", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13678115" }
    ]
  } satisfies CoachProfile,
  enquiriesLead: {
    name: "Micheal Alabi",
    role: "SALES MANAGER · ENQUIRIES & BOOKING",
    initials: "MA",
    summary:
      "Your first point of contact for session scheduling, fit checks and transparent pricing—so you know what is included before booking a session with James."
  }
} as const;
