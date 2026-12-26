/*
 * Site content and promotion settings live here for easy updates before the CMS is selected.
 * Layout and visual design are controlled in app/globals.css.
 */
export const siteContent = {
  seo: {
    title: "Academic Coaching for Ambitious Students | 360 Scholar",
    description:
      "One-to-one academic coaching, research guidance and focused feedback for students with ambitious goals across every discipline.",
    lastUpdated: "2026-12-26"
  },
  brand: {
    first: "360",
    second: "Scholar",
    division: "Research Support"
  },
  theme: {
    ink: "#0b1f3a",
    brand: "#0b1f3a",
    teal: "#0e8a8a",
    accent: "#d5ae66",
    paper: "#f6f4ed",
    white: "#ffffff"
  },
  promo: {
    enabled: true,
    label: "1:1 advice sessions",
    freeUntil: "2026-12-01T00:00:00Z",
    freeDurationMinutes: 15,
    freeMessage: "Free {duration}-minute one-to-one advice sessions are available through {date}.",
    freeLinkText: "Request your free session",
    hourlyRateGBP: 10,
    paidMessage:
      "One-to-one advice sessions start at £{rate} per hour. If you find no value in a paid conversation, we promise an immediate 50% refund.",
    paidLinkText: "Request a session"
  },
  nav: {
    support: "Our support",
    approach: "How it works",
    faq: "FAQs",
    pricing: "Pricing",
    cta: "Get started"
  },
  hero: {
    kicker: "ACADEMIC COACHING · EVERY DISCIPLINE",
    title: "Aim higher. Submit your strongest work.",
    description:
      "One-to-one academic coaching for ambitious students in every field. Turn your brief and rubric into a sharper plan, strengthen your analysis and submit work that shows what you can do—from coursework to dissertation. We also help you understand AI-use rules, use sources accurately, catch spelling errors and move beyond description into critical analysis.",
    primaryCta: "Get a tailored plan",
    secondaryCta: "Explore our support",
    ctaHint: "Share your subject, goal and deadline. We’ll help you plan the next best step.",
    pointOne: "15+ years supporting academic progress",
    pointTwo: "Your work. Your achievement.",
    noteTitle: "Aiming higher.",
    noteSubtitle: "A clear plan for stronger work.",
    imageCaption: "Built around your goals, your pace and your voice.",
    imageAlt:
      "A researcher working thoughtfully at a laptop in a bright university library",
    bottomOne: "All subjects, all study levels",
    bottomTwo: "Guidance built around your rubric",
    bottomThree: "Your strongest work stays yours"
  },
  support: {
    kicker: "How we can help",
    title: "Focused guidance for the work",
    emphasis: "that stays yours.",
    description:
      "From interpreting briefs and moving beyond description to checking spelling, using sources accurately and understanding your institution’s rules on AI and attribution, we help you strengthen the work you author.",
    integrityTitle: "Academic integrity comes first.",
    integrityDescription:
      "We help you understand and follow your institution’s rules on AI tools, collaboration, attribution and editing. You remain the author of every idea and assessed submission.",
    integrityLink: "Our approach"
  },
  approach: {
    kicker: "A clearer way forward",
    title: "A good plan makes the next step feel possible.",
    description:
      "Focused sessions turn your questions into a practical path forward, with guidance you can put to work straight away.",
    cta: "Find the right support"
  },
  coachingOptions: {
    kicker: "Clear session options",
    title: "Transparent pricing, whether you need one conversation or ongoing coaching.",
    description:
      "Start with a focused hourly advice session or request a clear written quote for assessment and thesis coaching before any paid work begins.",
    options: [
      {
        number: "01",
        status: "From £10 per hour",
        symbol: "✳",
        title: "1:1 advice sessions",
        description:
          "Book focused online guidance to unpack a brief, clarify research methods or plan your next step. If you find no value in a paid conversation, we promise an immediate 50% refund.",
        linkText: "Request a 1:1 session",
        href: "/contact/?support=1%3A1%20advice%20session%20request",
        style: "active"
      },
      {
        number: "02",
        status: "Quote-first scope",
        symbol: "↗",
        title: "Assessment & thesis coaching",
        description:
          "Structured coursework planning, critical writing feedback and chapter-by-chapter dissertation coaching—scoped around your stage and deadline with the total agreed upfront.",
        linkText: "Ask for a tailored quote",
        href: "/contact/",
        style: "publishing"
      }
    ]
  },
  faq: {
    kicker: "Good to know",
    title: "A few helpful answers.",
    description:
      "Still have a question? Tell us what you are working on and we will help you find a sensible next step.",
    cta: "Get in touch"
  },
  contact: {
    kicker: "Let's talk about your goals",
    title: "A stronger result starts with a clearer next step.",
    description:
      "Tell us what you’re studying and where you’re stuck—source use, AI rules, spelling or critical analysis. We’ll suggest a practical next step for your own work.",
    promise: "15+ years of experience. Your progress and academic integrity come first.",
    email: "Info@360scholar.org"
  },
  form: {
    nameLabel: "Your name",
    namePlaceholder: "How should we address you?",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    supportLabel: "What would you like help with?",
    supportPlaceholder: "Not sure yet",
    options: [
      "Coursework & assessment planning",
      "Research planning",
      "Methods or data analysis",
      "Academic writing feedback",
      "Thesis or dissertation coaching",
      "1:1 advice session request"
    ],
    messageLabel: "A little more about your goals",
    optionalLabel: "(optional)",
    messagePlaceholder: "What would you like to make progress on?",
    submit: "Get my tailored plan",
    privacyNote:
      "The website does not save form entries. Continuing opens WhatsApp or your email app; nothing is sent until you press Send there. Those services process information under their own terms.",
    directEmailLabel: "Prefer email? Write to us directly."
  },
  footer: {
    tagline: "Ambitious goals. Clearer next steps.",
    parentLabel: "360Scholar.org",
    copyright: "360 Scholar. All rights reserved.",
    note: "Research support that keeps your voice at the centre.",
    socials: [
      { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/147160385/admin/dashboard/" },
      { id: "facebook", label: "Facebook", url: "https://www.facebook.com/share/1Ex1v9Jm5M/?mibextid=wwXIfr" },
      { id: "instagram", label: "Instagram", url: "https://www.instagram.com/360scholarresearch" },
      { id: "tiktok", label: "Tiktok", url: "https://www.tiktok.com/@360scholarresearch" },
    ]
  },
  subjects: [
    { name: "Business, management & accounting", areas: ["Business", "Management", "Accounting & finance", "Marketing", "Economics"] },
    { name: "Law & social sciences", areas: ["Law", "Politics", "Sociology", "Psychology", "Social work"] },
    { name: "Health & life sciences", areas: ["Nursing", "Public health", "Healthcare", "Biology", "Biomedical science"] },
    { name: "Computing, data & engineering", areas: ["Computer science", "Data science", "Information systems", "Engineering", "Mathematics"] },
    { name: "Arts, humanities & education", areas: ["Education", "English & literature", "History", "Media", "Arts & humanities"] },
    { name: "Other subject", areas: ["Another subject — please describe it"] }
  ],
  studyLevels: ["Foundation or access", "Undergraduate", "Postgraduate taught / Master’s", "Doctoral", "Vocational or professional"],
  pricing: {
    kicker: "Clear before you commit",
    title: "Straightforward session pricing.",
    description: "Start with a one-to-one advice session from £10 per hour, or ask for a quote for wider assessment and thesis coaching. We confirm the scope and total before you agree to proceed.",
    offerTitle: "One-to-one academic advice session",
    timing: "Online · Booked around your schedule",
    fromLabel: "Starting rate",
    rate: "£10",
    rateUnit: "per hour",
    refund: "If you find no value in a paid advice conversation, we promise an immediate 50% refund.",
    quoteNote: "Assessment planning and thesis coaching are priced around the agreed scope. No paid work starts without your agreement."
  },
  services: [
    {
      slug: "coursework-strategy",
      number: "01",
      tag: "START WITH YOUR BRIEF",
      title: "Coursework & assessment strategy",
      description:
        "Break down your brief and rubric, map your work to the marking criteria and plan a clear argument with accurate source use.",
      detail: "Brief · criteria · plan"
    },
    {
      slug: "methods-and-analysis",
      number: "02",
      tag: "MAKE INFORMED CHOICES",
      title: "Methods & analysis",
      description:
        "Understand your options, work through your approach and build confidence interpreting your data.",
      detail: "Methodology · data · interpretation"
    },
    {
      slug: "academic-writing-feedback",
      number: "03",
      tag: "STRENGTHEN YOUR WRITING",
      title: "Academic writing feedback",
      description:
        "Move beyond description into critical analysis. Improve structure, clarity, spelling and citation accuracy while keeping your argument and voice your own.",
      detail: "Analysis · spelling · references"
    },
    {
      slug: "dissertation-coaching",
      number: "04",
      tag: "KEEP YOUR MOMENTUM",
      title: "Thesis & dissertation coaching",
      description:
        "Set achievable milestones, strengthen each chapter and build confidence from proposal to final draft—all while you remain the author.",
      detail: "Planning · chapter feedback · progress"
    }
  ],
  steps: [
    {
      number: "01",
      title: "Tell us what you need",
      description:
        "Choose a support area, then share your subject, study level, question and deadline. A short summary is enough to begin."
    },
    {
      number: "02",
      title: "Check fit, scope and price",
      description:
        "We confirm whether the request fits our available expertise, who would support you, what is included and the cost before you decide."
    },
    {
      number: "03",
      title: "Work through it together",
      description:
        "Meet for focused one-to-one guidance. You remain the author and make the academic decisions about your own work."
    },
    {
      number: "04",
      title: "Leave with next steps",
      description:
        "Agree practical actions and any follow-up before the session ends. Further support is always your choice."
    }
  ],
  faqs: [
    {
      question: "Who is this support for?",
      answer:
        "Whether you are shaping a course project, postgraduate dissertation or doctoral research, we can help you identify a focused next step. Share your stage and goals, and we will confirm whether our support is a fit."
    },
    {
      question: "Can you complete my assignment or thesis for me?",
      answer:
        "No. We offer coaching, research guidance and editing support. You remain responsible for the ideas, decisions and assessed work you submit, in line with your institution's academic integrity rules."
    },
    {
      question: "Can I get help with a project that is already underway?",
      answer:
        "Yes. Bring the stage you are at and the questions you need to resolve. Together, we can identify practical next steps."
    },
    {
      question: "How do online sessions work?",
      answer:
        "One-to-one advice sessions start at £10 per hour, while wider assessment and thesis coaching are quoted upfront once we confirm your scope. We’ll confirm an available time by email or WhatsApp. If you find no value in a paid advice conversation, we promise an immediate 50% refund."
    },
    {
      question: "I’m worried about AI or plagiarism offences. Can you help?",
      answer:
        "Yes. We can help you understand your institution’s AI and source-use rules, cite and paraphrase carefully, and strengthen your own analysis. We cannot promise a detector outcome or disguise copied or prohibited AI-generated work."
    },
    {
      question: "Can you guarantee I will pass or get a particular grade?",
      answer:
        "No one can guarantee a mark: your institution assesses your work. We can help you understand the criteria, improve your approach and catch avoidable issues, while you remain the author of what you submit."
    },
    {
      question: "Can you help if my deadline is close?",
      answer:
        "Tell us the exact deadline and what is still unfinished. We will check availability and say honestly whether there is enough time to help. Please do not assume a rush request is accepted until we confirm it."
    },
    {
      question: "How do revisions or follow-up work?",
      answer:
        "Before paid support begins, we agree what feedback or follow-up is included. Coaching is guidance rather than a rewritten submission. Any extra session or scope is discussed and priced before you choose to continue."
    },
    {
      question: "What happens after I enquire?",
      answer:
        "We review the subject, level, support area and deadline you share, then reply with a fit check and a suggested next step. You can ask questions and decide whether to book; an enquiry does not commit you to paid work."
    }
  ]
} as const;

