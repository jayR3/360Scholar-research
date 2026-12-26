export type ServicePageData = {
  slug: string;
  number: string;
  tag: string;
  title: string;
  shortTitle: string;
  supportOption: string;
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogSubtitle: string;
    imageUrl: string;
    imageAlt: string;
  };
  hero: {
    kicker: string;
    headline: string;
    lede: string;
    primaryCta: string;
    highlights: string[];
  };
  whenToReachOut: {
    heading: string;
    intro: string;
    scenarios: { title: string; description: string }[];
  };
  whatWeCover: {
    heading: string;
    intro: string;
    items: { number: string; title: string; description: string }[];
  };
  workedExample: {
    title: string;
    steps: { label: string; text: string }[];
    note: string;
  };
  integrityBoundary: {
    doList: string[];
    dontList: string[];
  };
  faqs: { question: string; answer: string }[];
};

export const servicePages: readonly ServicePageData[] = [
  {
    slug: "dissertation-coaching",
    number: "04",
    tag: "KEEP YOUR MOMENTUM",
    title: "Thesis & dissertation coaching",
    shortTitle: "Dissertation coaching",
    supportOption: "Thesis or dissertation coaching",
    seo: {
      title: "Dissertation & Thesis Coaching UK",
      description:
        "1:1 undergraduate, Master's and PhD dissertation coaching. Refine your proposal, structure chapters and turn supervisor feedback into steady progress.",
      ogTitle: "Thesis & Dissertation Coaching",
      ogSubtitle: "Steady 1:1 guidance from proposal to final submission.",
      imageUrl: "/og-dissertation-coaching.jpg",
      imageAlt: "360 Scholar — One-to-one thesis and dissertation coaching from proposal to submission"
    },
    hero: {
      kicker: "THESIS & DISSERTATION COACHING",
      headline: "Steady momentum from proposal to final submission.",
      lede:
        "Long research projects stall when the scope feels too wide or supervisor feedback is hard to turn into action. We work with undergraduate, Master's and doctoral students one to one to sharpen research questions, plan chapter milestones and strengthen every draft—while you remain the author.",
      primaryCta: "Plan my dissertation support",
      highlights: [
        "Undergraduate, Master's & PhD / EdD",
        "Works alongside university supervision",
        "Chapter-by-chapter coaching & milestone planning"
      ]
    },
    whenToReachOut: {
      heading: "When dissertation coaching helps most.",
      intro:
        "You do not need a complete draft to start. Most students reach out at one of four turning points.",
      scenarios: [
        {
          title: "Narrowing a broad topic into a proposal",
          description:
            "You know the general area you care about, but turning it into focused, researchable questions and achievable objectives feels overwhelming."
        },
        {
          title: "Untangling a literature review",
          description:
            "You have dozens of papers saved, yet the chapter reads like a list of summaries instead of a thematic synthesis that builds a gap."
        },
        {
          title: "Turning supervisor comments into revisions",
          description:
            "You received brief or critical feedback—such as \"needs deeper critical engagement\" or \"tighten alignment\"—and need a practical plan to fix it."
        },
        {
          title: "Regaining momentum before a deadline",
          description:
            "Chapters feel disconnected or behind schedule and you need realistic weekly milestones and structured accountability."
        }
      ]
    },
    whatWeCover: {
      heading: "What we work through together.",
      intro:
        "Sessions are shaped around your current chapter, study level and university marking criteria.",
      items: [
        {
          number: "01",
          title: "Proposal & research question refinement",
          description:
            "Align your title, problem statement, research questions, objectives and scope so every later chapter pulls in the same direction."
        },
        {
          number: "02",
          title: "Thematic literature review structure",
          description:
            "Group sources by debates, methods and gaps rather than author-by-author summaries, making your conceptual framework clear."
        },
        {
          number: "03",
          title: "Chapter architecture & golden thread",
          description:
            "Check how your literature review, methodology, findings and discussion speak directly to your original research questions."
        },
        {
          number: "04",
          title: "Discussion, contribution & limitations",
          description:
            "Move beyond repeating results into explaining what your findings mean in light of existing scholarship and practical implications."
        },
        {
          number: "05",
          title: "Draft feedback & revision planning",
          description:
            "Receive focused, actionable comments on clarity, academic rigour, coherence and rubric alignment before your next supervisor meeting."
        },
        {
          number: "06",
          title: "Viva & defence preparation",
          description:
            "Practise articulating your methodological choices, original contribution and limitations calmly under questioning."
        }
      ]
    },
    workedExample: {
      title: "Moving a Master's literature review from summary to synthesis",
      steps: [
        {
          label: "01 · Where you start",
          text: "A postgraduate student has 4,000 words of paper-by-paper summaries and supervisor feedback saying the argument lacks a clear gap."
        },
        {
          label: "02 · In session",
          text: "Together we map 25 key studies into three thematic debates, link each theme to a research objective and identify where evidence conflicts."
        },
        {
          label: "03 · What you leave with",
          text: "A revised section-by-section outline, one annotated model paragraph showing how to compare authors, and a two-week drafting plan."
        }
      ],
      note: "Illustrative coaching workflow only—not a client extract or text written for submission."
    },
    integrityBoundary: {
      doList: [
        "Coach you on structure, alignment, critical synthesis and chapter planning",
        "Give structured diagnostic feedback on drafts you have written",
        "Help you interpret supervisor comments and institutional rubric criteria",
        "Support ethical citation, paraphrasing and transparent AI-policy compliance"
      ],
      dontList: [
        "Write, ghostwrite or rewrite chapters of your dissertation or thesis",
        "Fabricate literature, references or empirical research data",
        "Replace your university supervisor or bypass institutional ethics approval"
      ]
    },
    faqs: [
      {
        question: "Can dissertation coaching work alongside my university supervisor?",
        answer:
          "Yes. Coaching complements university supervision rather than replacing it. Supervisors set institutional expectations and approve formal milestones; coaching gives you dedicated one-to-one space to unpack their feedback, strengthen your drafts and prepare better questions for your next supervision meeting."
      },
      {
        question: "What degree levels do you coach?",
        answer:
          "We support undergraduate final-year dissertations, Master's dissertations (MA, MSc, MBA, LLM, MRes) and doctoral theses (PhD, EdD, DBA) across business, social sciences, law, health, computing, education and humanities."
      },
      {
        question: "Can I book help if my dissertation is already halfway written?",
        answer:
          "Yes. Many students get in touch mid-project—after a difficult draft review, while transitioning from literature to methodology, or when pulling findings and discussion together. Bring your current stage and deadline and we will suggest the most useful next step."
      },
      {
        question: "How is ongoing dissertation coaching priced?",
        answer:
          "You can begin with a 1:1 advice session starting at £10 per hour (backed by an immediate 50% refund promise if you find no value in a paid conversation). For multi-chapter thesis coaching or written draft feedback, we agree the exact scope and total fee in writing before any paid work starts."
      }
    ]
  },
  {
    slug: "methods-and-analysis",
    number: "02",
    tag: "MAKE INFORMED CHOICES",
    title: "Methods & analysis",
    shortTitle: "Methods & analysis",
    supportOption: "Methods or data analysis",
    seo: {
      title: "Research Methods & Data Analysis Coaching",
      description:
        "1:1 coaching on qualitative, quantitative and mixed methods, SPSS, R, Excel and NVivo workflows, coding and interpreting results in your own study.",
      ogTitle: "Research Methods & Data Analysis",
      ogSubtitle: "Choose sound methods, analyse data and defend your findings.",
      imageUrl: "/og-methods-and-analysis.jpg",
      imageAlt: "360 Scholar — One-to-one research methods and data analysis coaching"
    },
    hero: {
      kicker: "METHODS & DATA ANALYSIS COACHING",
      headline: "Understand your methodology and interpret your data with confidence.",
      lede:
        "Strong marks in methodology and results chapters come from clear justification, not guesswork. We guide you step by step through research design, sampling, statistical tests, qualitative coding and writing up findings—so you understand every decision and can defend it.",
      primaryCta: "Get methods & analysis help",
      highlights: [
        "Qualitative, quantitative & mixed methods",
        "Guidance for SPSS, R, Excel, Stata & NVivo",
        "Defensible write-ups of methods & limitations"
      ]
    },
    whenToReachOut: {
      heading: "Where students usually get stuck.",
      intro:
        "Whether you are designing a study from scratch or staring at raw survey responses or transcripts, focused guidance saves weeks of trial and error.",
      scenarios: [
        {
          title: "Choosing and justifying a research design",
          description:
            "You need to explain why your paradigm, design, sampling approach and instruments genuinely fit your research questions."
        },
        {
          title: "Selecting the right statistical test",
          description:
            "You have survey or secondary numerical data and are unsure which tests match your variable types, sample size and assumptions."
        },
        {
          title: "Coding qualitative interviews or documents",
          description:
            "You have transcripts or open-ended text and want a transparent thematic or content analysis workflow rather than cherry-picking quotes."
        },
        {
          title: "Interpreting output and writing results",
          description:
            "You have tables, p-values or themes on screen and need to report them accurately without overclaiming or missing key limitations."
        }
      ]
    },
    whatWeCover: {
      heading: "What we work through together.",
      intro:
        "Every session focuses on helping you understand the reasoning behind your method so you can run and explain your own analysis.",
      items: [
        {
          number: "01",
          title: "Research philosophy & design alignment",
          description:
            "Connect your research questions to an appropriate qualitative, quantitative or mixed-methods strategy and justify trade-offs clearly."
        },
        {
          number: "02",
          title: "Sampling, surveys & interview guides",
          description:
            "Review questionnaire items, scales, interview prompts, recruitment plans and ethical considerations before data collection begins."
        },
        {
          number: "03",
          title: "Quantitative analysis coaching",
          description:
            "Walk through data cleaning, descriptive statistics, assumption checks, regression, ANOVA, chi-square or non-parametric tests in SPSS, R, Stata or Excel."
        },
        {
          number: "04",
          title: "Qualitative coding & thematic analysis",
          description:
            "Develop a clear coding framework (such as Braun & Clarke thematic analysis or framework analysis) manually or in NVivo."
        },
        {
          number: "05",
          title: "Systematic & structured literature methods",
          description:
            "Build reproducible search strings, inclusion/exclusion criteria, PRISMA screening flows and quality appraisal tables."
        },
        {
          number: "06",
          title: "Reporting findings, validity & limitations",
          description:
            "Present tables, figures and participant evidence cleanly while addressing reliability, trustworthiness and study boundaries."
        }
      ]
    },
    workedExample: {
      title: "Choosing and interpreting statistical tests for survey data",
      steps: [
        {
          label: "01 · Where you start",
          text: "An undergraduate or Master's student has 120 completed survey responses in SPSS and is unsure whether to run correlations, t-tests or regression."
        },
        {
          label: "02 · In session",
          text: "We map each hypothesis to variable measurement levels, check normality and reliability together on screen, and walk through reading one output table."
        },
        {
          label: "03 · What you leave with",
          text: "A clear analysis checklist, plain-English notes on what each statistic means, and the confidence to run and write up the remaining tests yourself."
        }
      ],
      note: "Illustrative coaching workflow only—you run your own analysis and author your own results chapter."
    },
    integrityBoundary: {
      doList: [
        "Explain methodological choices, test assumptions and coding frameworks live",
        "Walk through software workflows (SPSS, R, Excel, Stata, NVivo) alongside you",
        "Review your drafted methodology and results chapters for clarity and accuracy",
        "Help you discuss validity, reliability, ethics and study limitations honestly"
      ],
      dontList: [
        "Run your entire dataset behind the scenes and hand over a completed results chapter",
        "Manipulate, fabricate or alter data to produce significant results",
        "Complete assessed statistics exams or lab coursework on your behalf"
      ]
    },
    faqs: [
      {
        question: "Will you run my data analysis for me?",
        answer:
          "No. We coach you through choosing methods, checking assumptions, using your software and interpreting output so that you perform the analysis and can explain every step in your write-up or viva."
      },
      {
        question: "Which analysis tools can you guide me on?",
        answer:
          "We regularly coach students using SPSS, R, Excel, Stata and NVivo, as well as manual qualitative coding and PRISMA-based systematic reviews. Mention your software when you enquire so we confirm the right specialist."
      },
      {
        question: "Should I book before or after collecting my data?",
        answer:
          "Ideally before data collection—catching a misaligned survey scale or weak interview prompt early prevents major headaches later. That said, we frequently help students who already have datasets or transcripts ready to analyse."
      },
      {
        question: "Can you help with secondary data or literature-based dissertations?",
        answer:
          "Yes. Many dissertations rely on secondary datasets, policy documents, financial databases or systematic reviews. We help you justify your search strategy, inclusion criteria, appraisal tools and analytical framework."
      }
    ]
  },
  {
    slug: "academic-writing-feedback",
    number: "03",
    tag: "STRENGTHEN YOUR WRITING",
    title: "Academic writing feedback",
    shortTitle: "Academic writing feedback",
    supportOption: "Academic writing feedback",
    seo: {
      title: "Academic Writing & Critical Analysis Coaching",
      description:
        "Move from description to critical analysis with 1:1 academic writing feedback. Sharpen structure, clarity, spelling, citations and AI-rule compliance.",
      ogTitle: "Academic Writing Feedback",
      ogSubtitle: "Move beyond description into clear, critical academic writing.",
      imageUrl: "/og-academic-writing-feedback.jpg",
      imageAlt: "360 Scholar — One-to-one academic writing feedback and critical analysis coaching"
    },
    hero: {
      kicker: "ACADEMIC WRITING FEEDBACK",
      headline: "Move beyond description into sharp, critical analysis.",
      lede:
        "Even well-researched drafts lose marks when arguments feel descriptive, paragraphs drift, or citations and spelling distract the reader. We give clear, honest feedback and one-to-one coaching that strengthens your writing while keeping your ideas and voice unmistakably yours.",
      primaryCta: "Request writing feedback",
      highlights: [
        "Critical analysis & argument structure",
        "Clarity, tone, spelling & flow",
        "Referencing & ethical AI-use guidance"
      ]
    },
    whenToReachOut: {
      heading: "Signs your draft is ready for focused feedback.",
      intro:
        "A fresh, specialist eye can quickly pinpoint why a draft is sitting at a 2:2 or Merit and what will lift it into the next grade band.",
      scenarios: [
        {
          title: "Repeated feedback saying \"too descriptive\"",
          description:
            "You explain theories and studies accurately, yet markers keep asking for deeper evaluation, synthesis and an independent line of argument."
        },
        {
          title: "Ideas feel clear in your head, messy on the page",
          description:
            "Paragraphs jump between points, signposting is weak, or your introduction and conclusion do not match what the middle actually argues."
        },
        {
          title: "Writing in English as an additional language",
          description:
            "You know your subject well and want supportive coaching on academic phrasing, concision, grammar and spelling without losing your authentic voice."
        },
        {
          title: "Uncertainty over citations, paraphrasing or AI rules",
          description:
            "You want to check that your paraphrasing is genuinely in your own words, references follow your style guide and any AI use follows institutional rules."
        }
      ]
    },
    whatWeCover: {
      heading: "What we look at in your writing.",
      intro:
        "Feedback combines margin commentary with practical guidance you can apply immediately across the rest of your work.",
      items: [
        {
          number: "01",
          title: "Critical analysis & source synthesis",
          description:
            "Learn how to weigh evidence, compare competing perspectives, question assumptions and build a reasoned stance rather than summarising sources one by one."
        },
        {
          number: "02",
          title: "Structure, paragraphing & signposting",
          description:
            "Sharpen topic sentences, logical transitions and section flow so a marker can follow your argument effortlessly from start to finish."
        },
        {
          number: "03",
          title: "Academic tone, clarity & concision",
          description:
            "Spot wordiness, informal phrasing, repetition and ambiguous claims—especially useful when trimming a draft to fit a strict word limit."
        },
        {
          number: "04",
          title: "Spelling, grammar & surface accuracy",
          description:
            "Identify recurring spelling, punctuation and tense patterns so you polish your submission and avoid losing easy presentation marks."
        },
        {
          number: "05",
          title: "Referencing & attribution accuracy",
          description:
            "Check consistency across in-text citations and reference lists in Harvard, APA, OSCOLA, Vancouver, Chicago or MHRA styles."
        },
        {
          number: "06",
          title: "University AI-use & plagiarism rules",
          description:
            "Review your institution's guidance on AI tools, proper paraphrasing and source attribution so your submission remains fully compliant."
        }
      ]
    },
    workedExample: {
      title: "Lifting a descriptive essay section into critical analysis",
      steps: [
        {
          label: "01 · Where you start",
          text: "A student brings a 2,500-word draft whose paragraphs summarise one article each and end without linking back to the essay question."
        },
        {
          label: "02 · In session",
          text: "We diagnose two sample paragraphs together—showing where claims need evidence, how to contrast two authors in one paragraph and how to tie back to the rubric."
        },
        {
          label: "03 · What you leave with",
          text: "Clear margin notes, a short personal editing checklist (critical depth, signposting, citations) and a clear plan to revise the rest of the draft in your own words."
        }
      ],
      note: "Illustrative coaching workflow only—we annotate and coach; you make every revision in your own voice."
    },
    integrityBoundary: {
      doList: [
        "Provide structured diagnostic comments on argument, structure, clarity and referencing",
        "Highlight recurring grammar, spelling and phrasing issues for you to fix",
        "Coach you on critical evaluation, paraphrasing and transparent AI-policy compliance",
        "Respect your university's specific proofreading and editing regulations"
      ],
      dontList: [
        "Rewrite essays, ghostwrite sections or substitute our voice for yours",
        "Disguise copied or prohibited AI-generated text to evade detectors",
        "Promise a specific grade, degree classification or similarity-score outcome"
      ]
    },
    faqs: [
      {
        question: "Do you rewrite my draft or give feedback for me to revise?",
        answer:
          "We provide structured feedback, margin comments and live coaching so you remain the author of every sentence you submit. Keeping revisions in your hands protects your academic integrity and builds skills you can reuse on every future assignment."
      },
      {
        question: "Can you help if English is not my first language?",
        answer:
          "Yes. Many of the students we coach study in English as an additional language. We help you express complex academic ideas clearly, spot recurring language and spelling patterns and refine academic tone while preserving your own meaning."
      },
      {
        question: "Can you help me check referencing and AI-policy compliance?",
        answer:
          "Yes. We help you check citation consistency (Harvard, APA, OSCOLA, Vancouver, Chicago and more), improve paraphrasing and understand what your institution allows regarding AI tools and proofreading. We never disguise prohibited AI text."
      },
      {
        question: "How far before my deadline should I share a draft?",
        answer:
          "Ideally at least a few days before submission so you have genuine time to reflect on feedback and revise carefully. If your deadline is closer, tell us your exact date and word count and we will confirm honestly whether we can fit it in."
      }
    ]
  },
  {
    slug: "coursework-strategy",
    number: "01",
    tag: "START WITH YOUR BRIEF",
    title: "Coursework & assessment strategy",
    shortTitle: "Coursework strategy",
    supportOption: "Coursework & assessment planning",
    seo: {
      title: "Coursework & Assignment Planning Coaching",
      description:
        "Decode your assignment brief and marking rubric before drafting. 1:1 coursework coaching for essays, reports, case studies and reflections across all fields.",
      ogTitle: "Coursework & Assessment Strategy",
      ogSubtitle: "Turn your brief and marking rubric into a clear, workable plan.",
      imageUrl: "/og-coursework-strategy.jpg",
      imageAlt: "360 Scholar — Coursework and assessment planning coaching built around your rubric"
    },
    hero: {
      kicker: "COURSEWORK & ASSESSMENT STRATEGY",
      headline: "Turn your brief and marking rubric into a sharper plan.",
      lede:
        "Many assignments lose marks before the first paragraph is even written—because the brief was misread or the rubric weightings were overlooked. We help you unpack what markers are actually rewarding, plan a focused argument and build a realistic timeline before you start drafting.",
      primaryCta: "Plan my coursework",
      highlights: [
        "Brief & marking rubric breakdown",
        "Essays, reports, case studies & reflections",
        "All subjects & UK study levels"
      ]
    },
    whenToReachOut: {
      heading: "When an early planning session pays off.",
      intro:
        "Thirty minutes of structured planning at the start of an assignment often saves hours of rewriting the night before submission.",
      scenarios: [
        {
          title: "Staring at a dense brief or unfamiliar format",
          description:
            "You have been asked for a policy brief, critical reflection, business report or case study and are not sure how the structure differs from a standard essay."
        },
        {
          title: "Unsure how to reach the top rubric band",
          description:
            "You want to understand the practical difference between a 60% and a 70%+ answer on your module's exact marking criteria."
        },
        {
          title: "Juggling multiple deadlines at once",
          description:
            "Two or three assessments fall in the same week and you need a clear priority order, word-count map and achievable milestones."
        },
        {
          title: "Wanting to improve on previous marker feedback",
          description:
            "You received comments on an earlier assignment and want to make sure the same issues do not hold back your next grade."
        }
      ]
    },
    whatWeCover: {
      heading: "What we work through together.",
      intro:
        "Bring your module handbook, assignment prompt and marking rubric—we turn them into a concrete plan you can execute straight away.",
      items: [
        {
          number: "01",
          title: "Unpacking command verbs & criteria",
          description:
            "Break down exactly what terms like \"critically evaluate\", \"synthesise\", \"justify\" or \"reflect\" require against your rubric weightings."
        },
        {
          number: "02",
          title: "Word-count budgeting & section outline",
          description:
            "Allocate word counts proportionally across introduction, core analytical sections and conclusion so no high-value criterion gets squeezed out."
        },
        {
          number: "03",
          title: "Building a clear thesis or central argument",
          description:
            "Formulate a focused line of reasoning before you start writing so every paragraph has a clear job to do."
        },
        {
          number: "04",
          title: "Finding & selecting credible sources",
          description:
            "Plan targeted literature searches using library databases and Google Scholar so you cite authoritative peer-reviewed evidence."
        },
        {
          number: "05",
          title: "Tailoring to the assessment format",
          description:
            "Adapt tone and structure cleanly for academic essays, management reports, legal problem questions, reflective journals or presentations."
        },
        {
          number: "06",
          title: "Translating past feedback into action",
          description:
            "Review comments from previous modules and build a short pre-submission checklist targeting your highest-impact habits."
        }
      ]
    },
    workedExample: {
      title: "Mapping a 3,000-word module essay directly to the marking rubric",
      steps: [
        {
          label: "01 · Where you start",
          text: "A student has a two-page assignment brief, a rubric weighting critical analysis at 40%, and no clear idea how to structure the essay."
        },
        {
          label: "02 · In session",
          text: "We dissect the prompt into three core analytical questions, assign realistic word budgets to each section and map required reading to every point."
        },
        {
          label: "03 · What you leave with",
          text: "A one-page rubric-aligned outline, a targeted source-finding list and a realistic drafting schedule leading up to submission."
        }
      ],
      note: "Illustrative coaching workflow only—you research, draft and submit your own assignment."
    },
    integrityBoundary: {
      doList: [
        "Help you decode assignment briefs, command verbs and marking rubrics",
        "Coach you through outlining, source strategy and time management",
        "Review past tutor feedback to strengthen your approach on new tasks",
        "Explain institutional academic integrity and AI-use expectations clearly"
      ],
      dontList: [
        "Write, complete or submit essays, reports or coursework for you",
        "Supply pre-written model answers intended for submission",
        "Complete timed online tests, quizzes or take-home exams on your behalf"
      ]
    },
    faqs: [
      {
        question: "How early should I book coursework planning support?",
        answer:
          "As soon as you receive the assignment brief. Planning early lets you read with purpose and draft calmly, though we can also help mid-draft if your structure feels off track."
      },
      {
        question: "Do you cover my specific university subject?",
        answer:
          "We coach students across business, management, accounting, law, social sciences, health and life sciences, computing, engineering, arts, humanities and education—from foundation and undergraduate through postgraduate levels. Share your subject when you enquire and we will confirm fit before you book."
      },
      {
        question: "Can you help if my deadline is only a few days away?",
        answer:
          "Tell us your exact deadline, word count and what is already done. We will check specialist availability and let you know honestly whether there is enough time for a useful session."
      },
      {
        question: "What should I bring to a coursework strategy session?",
        answer:
          "Bring your assignment brief, marking rubric, any module reading list and—if you have it—feedback from a previous assignment. Even a short summary of where you feel stuck is enough to get started."
      }
    ]
  }
] as const;

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return servicePages.find((service) => service.slug === slug);
}
