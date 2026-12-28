export interface EventTheme {
  title: string;
  description: string;
  focusAreas?: string[];
}

export interface PptSlide {
  slideNumber: number;
  title: string;
  description: string;
}

export interface EventSponsor {
  name: string;
  logo: string;
  category: string;
  url?: string;
}

export interface EventPerk {
  badge: string;
  title: string;
  description: string;
  highlight: string;
  iconKey: "trophy" | "cloud" | "mentors" | "certificate" | "network" | "rocket" | "shield" | "sparkles";
}

export interface EventImpactStats {
  headlineStats: {
    label: string;
    value: string;
    subtext: string;
  }[];
  registrationSummary: {
    totalParticipants: number;
    completeRegistrations: number;
    completionRate: string;
    incompleteRegistrations: number;
    totalTeams: number;
    fullyCompleteTeams: number;
    interCollegeTeams: number;
    teamLeaders: number;
    teamMembers: number;
    peakDay: string;
    peakSignups: number;
    registrationWindow: string;
  };
  teamSizeDistribution: {
    size: string;
    teams: number;
  }[];
  genderSplit: {
    male: number;
    maleShare: string;
    female: number;
    femaleShare: string;
    maleLeaders: number;
    femaleLeaders: number;
  };
  academicProfile: {
    courses: { name: string; count: number; share?: string }[];
    domains: { name: string; count: number }[];
    topSpecializations: { name: string; count: number }[];
    graduationYears: { year: string; count: number }[];
  };
  topStates: { name: string; count: number }[];
  topCities: { name: string; count: number }[];
  topInstitutions: { name: string; count: number }[];
}

export interface Event {
  slug: string;
  title: string;
  tagline: string;
  status: "upcoming" | "live" | "ended";
  statusLabel?: string;
  category: "Hackathon" | "Workshop" | "Challenge" | "Competition";
  date: string;
  time: string;
  mode: "Online" | "In-Person" | "Hybrid";
  location: string;
  organizer: string;
  institutionalHost?: string;
  collaborators?: string[];
  eligibility: string;
  teamSize: string;
  round2Fee?: string;
  teamFinderUrl?: string;
  prize: string;
  registrationUrl: string;
  registrationLabel?: string;
  whatsappUrl: string;
  brochureUrl?: string;
  tieBreakOrder?: string[];
  sponsorPackages?: {
    tier: string;
    price: string;
    type: string;
    highlights: string[];
    featured?: boolean;
  }[];
  sponsorKeyDates?: {
    label: string;
    date: string;
  }[];
  image: string;
  heroSubline?: string;
  shortBlurb?: string;
  description: string;
  about: string;
  organizerAbout: string;
  whyParticipate: string[];
  perks?: EventPerk[];
  sponsors: EventSponsor[];
  themes: EventTheme[];
  pptStructure: PptSlide[];
  finalDeliverables?: string[];
  eliminationCriteria: string[];
  problemStatements: {
    title: string;
    description: string;
    tags: string[];
  }[];
  timeline: {
    phase: string;
    date: string;
    description: string;
  }[];
  rounds: {
    name: string;
    duration: string;
    fee?: string;
    description: string;
  }[];
  prizesBreakdown: {
    rank: string;
    amount: string;
    perks: string;
  }[];
  judgingCriteria: {
    title: string;
    weight: string;
    description: string;
  }[];
  rules: string[];
  mentors: {
    name: string;
    role: string;
    org: string;
    avatar: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  contacts?: {
    name: string;
    email: string;
    phone: string;
  }[];
  impactStats?: EventImpactStats;
}

export const eventsData: Event[] = [
  {
    slug: "aarambh-2027",
    title: "आRAMBH 2027",
    tagline: "From कल्पना to Creation • THINK. ADAPT. BUILD.",
    status: "upcoming",
    statusLabel: "UPCOMING • 10–12 FEB 2027 • 100% ONLINE",
    category: "Hackathon",
    date: "10–12 Feb 2027 (Proposed)",
    time: "3 Rounds • 24-Hour Build Storm Finale",
    mode: "Online",
    location: "100% Online / Virtual (Pan-India)",
    organizer: "Catalyst Crew Dev Community",
    eligibility: "College & university students (Engineering, BCA, CS & related), developers, designers & AI/ML learners across India",
    teamSize: "2–4 Members (No Solo)",
    prize: "Prizes, Certs & Recognition (Confirming)",
    registrationUrl: "https://unstop.com/hackathons/aarambh-catalyst-crew-dev-community-1877113",
    registrationLabel: "Register on Unstop",
    whatsappUrl: "https://chat.whatsapp.com/JMueST1O52NEmwY7Xji92l",
    brochureUrl: "/aarambh-sponsorship-proposal.pdf",
    image: "/catalyst-hack-offline.png",
    heroSubline: "From कल्पना to Creation — 100% Online • 3 Rounds • 5 Tracks • Team Size: 2–4",
    shortBlurb:
      "आRAMBH 2027 is Catalyst Crew Dev Community's national-level 100% online hackathon ('From कल्पना to Creation'). Teams of 2–4 compete across 3 stages: The Idea Arena (Free), The Unlock Chamber (Online Mentorship + Surprise Feature Unlock), and The Build Storm (24-Hour Online Finale).",
    description:
      "आRAMBH 2027 is a national-level 100% online hackathon organised by Catalyst Crew Dev Community under the theme 'From कल्पना to Creation'. Following three stages—Idea Arena, Unlock Chamber, and Build Storm—teams of 2–4 students present an idea, receive online mentorship and a surprise Feature Unlock, and build a working, deployed solution during a 24-hour online finale.",
    about:
      "Registrations, announcements, mentorship, submissions, development, judging, demonstrations, and result declarations are conducted 100% virtually with zero offline activities. Round 1 (The Idea Arena) is free with a 6–8 slide PPT/PDF across 5 tracks. Shortlisted teams enter Round 2 (The Unlock Chamber, ₹49/participant) for mentorship and a surprise Feature Unlock, then compete in Round 3 (The Build Storm) — a 24-hour online finale.",
    organizerAbout:
      "Catalyst Crew Dev Community is a student-driven developer community founded by Arpit Bajpai, Ashwin Jauhary, Samriddhi Bansal, and Aviral Mishra—making hands-on building the default way students learn through real problems, real deadlines, and real deployments.",
    whyParticipate: [
      "100% online national-level hackathon via Unstop — participate remotely from anywhere in India.",
      "Three structured stages: The Idea Arena (Free) → The Unlock Chamber (₹49/member) → The Build Storm (24h Finale, no extra fee).",
      "Five official tracks: LearnLoop, Civic Impact, FinSmart, HealthHive, and DevForge.",
      "Surprise Feature Unlock in Round 2 tests real-world adaptability and product thinking.",
      "100-mark transparent judging rubric focused on deployment, GitHub, and live demos.",
      "Teams of 2–4 members — register now on Unstop and join the official WhatsApp group.",
    ],
    sponsors: [],
    sponsorPackages: [
      {
        tier: "Community",
        price: "₹3,000",
        type: "In-kind / promotional",
        highlights: [
          "Logo on main poster, stage screen & sponsor wall",
          "One social acknowledgement",
          "Post-event delivery report within 7 days",
        ],
      },
      {
        tier: "Associate",
        price: "₹7,500",
        type: "Cash or in-kind",
        highlights: [
          "Everything in Community + Unstop listing & certificate logo",
          "1 dedicated sponsor post + story",
          "Opening/closing stage acknowledgement",
        ],
      },
      {
        tier: "Powered By",
        price: "₹15,000",
        type: "Cash or major in-kind",
        highlights: [
          "Everything in Associate + prominent branding",
          "2 dedicated posts, reel & stories",
          "Eligible to propose a problem statement / track",
        ],
      },
      {
        tier: "Title",
        price: "₹30,000",
        type: "Cash or major in-kind",
        featured: true,
        highlights: [
          "Naming lockup & primary campaign visibility",
          "3+ dedicated posts, dedicated reel & stories",
          "Prominent stage presence + partner challenge track",
        ],
      },
    ],
    sponsorKeyDates: [
      { label: "Registrations Open", date: "15 Dec 2026" },
      { label: "Partner Decision By", date: "5 Jan 2027" },
      { label: "Partner Assets Due", date: "10 Jan 2027" },
      { label: "Event Dates (Online)", date: "10–12 Feb 2027" },
      { label: "Post-Event Report", date: "Within 7 Days" },
    ],
    themes: [
      {
        title: "01 // LearnLoop",
        description: "EdTech & Student Life — Learning access, student productivity, campus services, peer learning, and academic planning.",
        focusAreas: ["EdTech", "Student Life"],
      },
      {
        title: "02 // Civic Impact",
        description: "Community Solutions — Local civic challenges, public services, accessibility, waste management, and citizen support.",
        focusAreas: ["Civic Tech", "Accessibility"],
      },
      {
        title: "03 // FinSmart",
        description: "Finance & Productivity — Budgeting, financial literacy, personal finance awareness, and small-business productivity.",
        focusAreas: ["FinTech", "Productivity"],
      },
      {
        title: "04 // HealthHive",
        description: "Health & Accessibility — Wellness support, accessibility, health awareness, and assistive solutions.",
        focusAreas: ["HealthTech", "Wellness"],
      },
      {
        title: "05 // DevForge",
        description: "Developer Tools & Automation — Developer productivity, testing, workflow automation, APIs, debugging, and software tools.",
        focusAreas: ["DevTools", "Automation"],
      },
    ],
    pptStructure: [
      {
        slideNumber: 1,
        title: "Title, Track & Team",
        description: "Project title, team name, selected track, and 2–4 members.",
      },
      {
        slideNumber: 2,
        title: "Problem & Target Users",
        description: "Problem statement and target users.",
      },
      {
        slideNumber: 3,
        title: "Proposed Solution",
        description: "Proposed solution and how it addresses the problem.",
      },
      {
        slideNumber: 4,
        title: "Key Features & Journey",
        description: "Key features and end-to-end user journey.",
      },
      {
        slideNumber: 5,
        title: "Tech Stack & Tools",
        description: "Technology stack, APIs, and tools.",
      },
      {
        slideNumber: 6,
        title: "Architecture & Design",
        description: "System architecture, workflow, or design.",
      },
      {
        slideNumber: 7,
        title: "Impact & Differentiation",
        description: "Expected impact, feasibility, and differentiation.",
      },
      {
        slideNumber: 8,
        title: "Implementation Plan",
        description: "Implementation plan and next steps.",
      },
    ],
    finalDeliverables: [
      "Working, judge-accessible live deployment URL (or approved APK/demo environment)",
      "Public GitHub repository containing project source code",
      "README with overview, problem, features, tech stack, setup & deployment instructions",
      "2–3 minute demo video demonstrating the working solution and Feature Unlock",
      "Completed official final submission form with all requested links and team details",
      "Mandatory disclosure of material third-party libraries, APIs, and AI-assisted tools",
    ],
    eliminationCriteria: [
      "False registration details, solo entries, or misrepresentation of team members.",
      "Plagiarism, pre-built projects represented as new work, or false authorship claims.",
      "Failure to complete mandatory Round 2 confirmation/payment within the deadline.",
      "Failure to integrate the assigned Round 2 Feature Unlock or meet Round 3 deadlines.",
      "Violation of the Code of Conduct or attempts to disrupt/manipulate judging or systems.",
    ],
    problemStatements: [
      {
        title: "5 Official Tracks + Round 2 Surprise Feature Unlock",
        description: "Choose 1 of 5 tracks in Round 1 (Idea Arena). Shortlisted teams receive a surprise Feature Unlock in Round 2 (Unlock Chamber) to integrate in the 24-hour Build Storm finale.",
        tags: ["5 Tracks", "Feature Unlock", "100% Online"],
      },
    ],
    timeline: [
      {
        phase: "Registrations Open on Unstop",
        date: "Unstop • Open",
        description: "Form a 2–4 member team, nominate a Team Leader, choose 1 of 5 tracks, and register on Unstop.",
      },
      {
        phase: "Round 1 – The Idea Arena",
        date: "FREE • 6–8 Slide PPT/PDF",
        description: "Submit a 6–8 slide PPT/PDF using the official template covering problem, solution, tech stack, and architecture.",
      },
      {
        phase: "Round 2 – The Unlock Chamber",
        date: "₹49/Member • Mentorship + Unlock",
        description: "Shortlisted teams confirm entry (₹49/participant), attend online mentorship, and receive a surprise Feature Unlock.",
      },
      {
        phase: "Round 3 – The Build Storm",
        date: "24-Hour Online Finale • 10–12 Feb 2027",
        description: "Build and deploy a working solution integrating your Feature Unlock, plus GitHub repo, README, and 2–3 min demo video.",
      },
    ],
    rounds: [
      {
        name: "Round 1 – The Idea Arena",
        duration: "6–8 Slide PPT/PDF",
        fee: "FREE",
        description:
          "Evaluate problem understanding, originality, feasibility, and proposed solution across 1 of 5 official tracks.",
      },
      {
        name: "Round 2 – The Unlock Chamber",
        duration: "Online Mentorship + Feature Unlock",
        fee: "₹49 / participant (₹98 / ₹147 / ₹196)",
        description:
          "Shortlisted teams receive virtual mentor feedback and a surprise Feature Unlock requirement to integrate in Round 3.",
      },
      {
        name: "Round 3 – The Build Storm",
        duration: "24-Hour Online Finale (10–12 Feb 2027)",
        fee: "No additional fee",
        description:
          "Qualified teams build and deploy a working solution integrating the assigned Feature Unlock, and submit GitHub repo, README, and 2–3 min demo video.",
      },
    ],
    prizesBreakdown: [
      {
        rank: "Prizes & Awards",
        amount: "Confirming Soon",
        perks: "Prize pool, digital rewards, and award categories are subject to final Organising Committee confirmation.",
      },
      {
        rank: "Certificates & Recognition",
        amount: "Official E-Certs",
        perks: "Winner, Runner-Up, Finalist, and Participant recognition across Catalyst Crew digital channels.",
      },
    ],
    judgingCriteria: [
      {
        title: "Technical Implementation",
        weight: "20%",
        description: "Functionality, technical depth, architecture, and implementation quality.",
      },
      {
        title: "Problem Statement Alignment",
        weight: "15%",
        description: "How directly the solution addresses the selected problem and track.",
      },
      {
        title: "Innovation & Originality",
        weight: "15%",
        description: "Novelty, creativity, and meaningful differentiation.",
      },
      {
        title: "Deployment & Working Product",
        weight: "15%",
        description: "Accessibility, reliability, and product completeness.",
      },
      {
        title: "UI/UX & Usability",
        weight: "10%",
        description: "Ease of use, clarity, accessibility, and user experience.",
      },
      {
        title: "Impact & Practicality",
        weight: "10%",
        description: "Potential usefulness, feasibility, and real-world value.",
      },
      {
        title: "Feature Unlock Integration",
        weight: "10%",
        description: "Quality and relevance of assigned Round 2 Feature Unlock integration.",
      },
      {
        title: "Documentation & Demo",
        weight: "5%",
        description: "README quality, 2–3 minute demo clarity, and completeness.",
      },
    ],
    tieBreakOrder: [
      "Technical implementation",
      "Working deployment",
      "Feature Unlock integration",
      "Innovation",
    ],
    rules: [
      "Each team must have 2–4 registered members; individual participation is not permitted.",
      "Joining and monitoring the official WhatsApp group is mandatory for updates.",
      "Each team must select exactly one of the 5 official tracks and retain it throughout.",
      "Round 1 is completely free; Round 2 requires ₹49/participant confirmation fee only after selection.",
      "The Round 2 Feature Unlock must be meaningfully integrated into the Round 3 project.",
      "Pre-built or plagiarized projects are prohibited; AI tools and third-party APIs must be disclosed.",
      "All deadlines use IST (UTC+5:30). Dates, capacities, and prize details are subject to Organising Committee confirmation.",
    ],
    mentors: [
      {
        name: "Judges & Mentors Panel",
        role: "Online Mentorship & Remote Evaluation",
        org: "TBD / Catalyst Crew Dev Community",
        avatar: "/catalyst-crew-logo.png",
      },
    ],
    faqs: [
      {
        question: "Is आRAMBH 2027 offline?",
        answer:
          "No. It is a 100% online hackathon—registrations, mentorship, development, judging, and results are all conducted virtually.",
      },
      {
        question: "Can I participate individually?",
        answer:
          "No. Teams must have 2–4 members, with one nominated Team Leader.",
      },
      {
        question: "How many tracks can we choose?",
        answer:
          "Exactly one of the five official tracks: LearnLoop, Civic Impact, FinSmart, HealthHive, or DevForge.",
      },
      {
        question: "What is the fee structure?",
        answer:
          "Round 1 is completely FREE. Only shortlisted teams pay ₹49 per participant for Round 2 (₹98 for 2, ₹147 for 3, ₹196 for 4). Round 3 has no additional fee.",
      },
      {
        question: "What is Feature Unlock?",
        answer:
          "A surprise technical feature or requirement assigned in Round 2 (The Unlock Chamber) that must be integrated into your Round 3 Build Storm project.",
      },
      {
        question: "What is required in the Round 3 finale?",
        answer:
          "A working live deployment URL, public GitHub repository, complete README, 2–3 minute demo video, and the official final submission form.",
      },
      {
        question: "Who are the founders behind आRAMBH?",
        answer:
          "आRAMBH 2027 is organised by Catalyst Crew Dev Community—Arpit Bajpai (Founder) and Ashwin Jauhary, Samriddhi Bansal, and Aviral Mishra (Co-Founders).",
      },
    ],
    contacts: [
      { name: "Catalyst Crew (आRAMBH Desk)", email: "Contact@catalystxcrew.in", phone: "+919277273411" },
      { name: "Catalyst Crew Community", email: "catalystcrewcreators@gmail.com", phone: "+919235823255" },
    ],
  },
  {
    slug: "catalyst-hack-2026",
    title: "Catalyst Hack 2026",
    tagline: "IDEATE • BUILD • IMPACT",
    status: "ended",
    statusLabel: "2026 EDITION • CONCLUDED",
    category: "Hackathon",
    date: "Sep 25 – Nov 1, 2026",
    time: "3 Stages • 10-Hour Grand Finale",
    mode: "Online",
    location: "Pan-India • Hosted with PSIT, Kanpur (NAAC A+)",
    organizer: "Catalyst Crew Dev Community",
    institutionalHost: "PSIT, Kanpur (NAAC A+)",
    collaborators: ["Posterwa", "AWS SBG PSIT", "PSIT Kanpur (NAAC A+)"],
    eligibility:
      "Undergraduate, postgraduate, engineering, management, arts/commerce/science, law & medical students across all branches, years & colleges",
    teamSize: "2 – 5 Members",
    round2Fee: "₹50 / member (shortlisted teams only)",
    teamFinderUrl: "https://formstuff.in/f/catalyst-hack-2026-p092v",
    prize: "Up to ₹20,000 Cash Pool + Verified E-Certificates",
    registrationUrl: "https://unstop.com/p/catalyst-hack-2026-catalyst-crew-dev-community-1760000",
    whatsappUrl: "https://chat.whatsapp.com/JMueST1O52NEmwY7Xji92l",
    image: "/poster1x1.png",
    heroSubline: "571+ innovators. 199 teams. 165 colleges. One mission.",
    shortBlurb:
      "Catalyst Hack 2026 is a fully online hackathon by Catalyst Crew Dev Community, in collaboration with Posterwa and AWS SBG PSIT. Hundreds of student builders from colleges across India pitched ideas, faced mentor screening and competed in a 10-hour build sprint to turn real problems into working prototypes. Ideate. Build. Impact.",
    description:
      "Catalyst Hack 2026 is a fully online pan-India technology and innovation hackathon organised by Catalyst Crew Dev Community, in collaboration with Posterwa and AWS SBG PSIT, with institutional host PSIT, Kanpur (NAAC A+). Bringing together 571+ student developers, designers, and innovators across 199 teams, 165 institutions, 96 cities, and 18 states & UTs, the event turns meaningful ideas into practical, scalable prototypes.",
    about:
      "The hackathon follows a structured 5-step builder journey: Ideation → Screening → Mentorship → Development → Final Demonstration. Teams first pitch their concept in a concise 7-slide PPT round (100% Free), shortlisted squads face live mentor screening in Round 2 (₹50 per member only after Round 1 shortlisting), and selected finalists battle through an intensive 10-hour online build sprint to deliver a working prototype, repository, documentation, and live jury demo.",
    organizerAbout:
      "Catalyst Crew Dev Community is the student developer community behind Catalyst Hack 2026, focused on collaborative learning, technical activities, community initiatives, and innovation-driven events. Delivered in collaboration with Posterwa and AWS SBG PSIT alongside institutional host PSIT, Kanpur (NAAC A+).",
    whyParticipate: [
      "Up to ₹20,000 Direct Cash Bounty Pool (₹12,000 Winner + ₹8,000 Runner-Up) disbursed within 15 days.",
      "Cloud Innovation & Architecture Edge in collaboration with AWS SBG PSIT and PSIT Kanpur (NAAC A+).",
      "1-on-1 Live Mentor Screening & Technical Teardowns to sharpen your architecture before the finale.",
      "Official Verified E-Certificates for Winners, Runner-Ups, Finalists, Semi-Finalists, and all Participants.",
      "Pan-India Squad Networking across 571+ builders, 160+ colleges, 96 cities, and 18 states & UTs.",
      "100% Builder-Owned IP — turn your 10-hour sprint MVP into a real-world startup or flagship portfolio project.",
    ],
    perks: [
      {
        badge: "CASH BOUNTIES",
        title: "Up to ₹20,000 Cash Prize Vault",
        description:
          "Compete for high-stakes direct cash rewards — ₹12,000 for the Grand Champion and ₹8,000 for the Runner-Up — transferred straight to winning squads within 15 days of event wrap-up.",
        highlight: "₹12K Winner • ₹8K Runner-Up",
        iconKey: "trophy",
      },
      {
        badge: "CLOUD EDGE",
        title: "AWS Cloud Innovation & Builder Exposure",
        description:
          "Built in collaboration with AWS SBG PSIT and institutional host PSIT, Kanpur (NAAC A+), giving student builders real-world cloud architecture exposure and scalable deployment mindset.",
        highlight: "AWS SBG PSIT Collab",
        iconKey: "cloud",
      },
      {
        badge: "1-ON-1 FEEDBACK",
        title: "Live Mentor Screening & Stack Teardowns",
        description:
          "Semi-finalist squads don't just get a score — they pitch live to an evaluation panel of engineers and mentors, defending technical choices and unlocking actionable architectural feedback.",
        highlight: "Round 2 Live Panel",
        iconKey: "mentors",
      },
      {
        badge: "VERIFIED CREDENTIALS",
        title: "Official Recognition & E-Certificates",
        description:
          "Stand out to recruiters with official Winner, Runner-Up, Finalist, Semi-Finalist, and Participation E-Certificates co-branded across the Catalyst Crew & partner ecosystem.",
        highlight: "Released Within 15 Days",
        iconKey: "certificate",
      },
      {
        badge: "PAN-INDIA REACH",
        title: "Cross-College Squads & Team-Finder Engine",
        description:
          "Network beyond campus boundaries with 571+ developers across 160+ colleges, 96 cities, and 18 states/UTs — with 59 inter-college teams formed and solo builders matched via Team-Finder.",
        highlight: "59 Inter-College Squads",
        iconKey: "network",
      },
      {
        badge: "PROOF OF WORK",
        title: "10-Hour High-Velocity MVP Build Sprint",
        description:
          "No fluff, no vaporware. Ship a real working prototype, public GitHub repo, clean docs, and a live jury demo in 10 intense hours — walking away with an interview-ready flagship artifact.",
        highlight: "Working Prototype + Live Demo",
        iconKey: "rocket",
      },
      {
        badge: "BUILDER FIRST",
        title: "100% IP Ownership & Zero Equity",
        description:
          "Your code, your architecture, your startup vision. Catalyst Crew claims zero equity or IP over what you build — keep shipping your finale MVP long after the closing ceremony.",
        highlight: "0% Equity • 100% Yours",
        iconKey: "shield",
      },
      {
        badge: "ECOSYSTEM SPOTLIGHT",
        title: "Partner Visibility & Community Fast-Track",
        description:
          "Top builders earn community-wide spotlights across Catalyst Crew channels, exposure across partners (Posterwa, Unstop, Enginow, Sulax Solar, Tribex Esports, Shekun JP), and priority access to upcoming editions.",
        highlight: "Community & Partner Radar",
        iconKey: "sparkles",
      },
    ],
    sponsors: [
      { name: "AWS Student Builder Groups", logo: "/awssbg.jpeg", category: "Cloud & Builder Partner" },
      { name: "Posterwa", logo: "/porsterwaP.jpeg", category: "Official Collaboration Partner" },
      { name: "Unstop", logo: "/unstopp.jpeg", category: "Platform Partner" },
      { name: "Shekun JP", logo: "/Shekunjp.jpeg", category: "Community Partner" },
      { name: "Enginow", logo: "/Enginow.png", category: "Tech Partner" },
      { name: "Sulax Solar", logo: "/Sulax_Solar.png", category: "Energy Partner" },
      { name: "Tribex Esports", logo: "/Tribex%20Esports.jpeg", category: "Gaming Partner" },
    ],
    themes: [
      {
        title: "AI for Humanity",
        description:
          "Ethical AI, healthcare accessibility, disaster relief, assistive tech for differently-abled individuals, and social welfare systems.",
        focusAreas: ["Ethical AI", "Healthcare", "Disaster Relief", "Accessibility"],
      },
      {
        title: "ClimateTech & Sustainability",
        description:
          "Renewable energy optimization, carbon footprint tracking, waste management, circular economy, biodiversity, and sustainable resource use.",
        focusAreas: ["Renewables", "Carbon Tracking", "Circular Economy", "CleanTech"],
      },
      {
        title: "Future of Education",
        description:
          "Personalized adaptive learning, gamified education, accessibility in remote regions, skill-based training, and next-gen educator tools.",
        focusAreas: ["Personalized Learning", "Gamification", "Remote Access", "Skill Tech"],
      },
      {
        title: "FinTech & Financial Inclusion",
        description:
          "Banking the unbanked, micro-loans, secure digital payments, financial literacy, decentralized finance, and real-time fraud detection.",
        focusAreas: ["Micro-Loans", "Digital Payments", "DeFi", "Fraud Detection"],
      },
      {
        title: "Cybersecurity & Digital Trust",
        description:
          "Data privacy, threat intelligence, secure zero-trust authentication, blockchain-backed security, and critical infrastructure defense.",
        focusAreas: ["Zero-Trust", "Data Privacy", "Threat Intel", "Infrastructure Defense"],
      },
      {
        title: "Smart Cities & CivicTech",
        description:
          "Smart urban mobility, waste & water management, public safety infrastructure, transparent e-governance, and citizen engagement.",
        focusAreas: ["Smart Mobility", "Water & Waste", "E-Governance", "Public Safety"],
      },
      {
        title: "AgriTech & Rural Innovation",
        description:
          "Precision agriculture, AI crop monitoring, supply chain transparency, direct farmer market linkage, and rural resource optimization.",
        focusAreas: ["Precision Ag", "Crop Monitoring", "Market Linkage", "Supply Chain"],
      },
      {
        title: "AI Agents & Autonomous Systems",
        description:
          "Multi-agent orchestration swarms, autonomous workflows, robotics, task-automating developer copilots, and self-learning systems.",
        focusAreas: ["Multi-Agent", "Autonomous Workflows", "Robotics", "Copilots"],
      },
      {
        title: "Blockchain for Real-World Impact",
        description:
          "Supply chain traceability, verifiable digital credentials, decentralized governance, tokenized assets, and tamper-proof public records.",
        focusAreas: ["Traceability", "Verifiable Credentials", "DAO Governance", "Public Records"],
      },
      {
        title: "Open Innovation",
        description:
          "Cross-domain breakthroughs without boundaries — build any ambitious, high-impact technology solution across disciplines.",
        focusAreas: ["Cross-Domain", "DeepTech", "Developer Tools", "Wildcard"],
      },
    ],
    pptStructure: [
      {
        slideNumber: 1,
        title: "Team Introduction & Project Title",
        description:
          "Event name, project title, team name, member names, roles, college/branch details, and contact info.",
      },
      {
        slideNumber: 2,
        title: "Problem Statement & Target Users",
        description:
          "Clear articulation of the real-world pain point, affected target users, and why current solutions fall short.",
      },
      {
        slideNumber: 3,
        title: "Proposed Solution",
        description:
          "High-level overview of your technology-driven solution, core value proposition, and how it solves the problem.",
      },
      {
        slideNumber: 4,
        title: "Key Features & Innovation",
        description:
          "Breakdown of primary features, technical novelty, unique angle, and competitive differentiation.",
      },
      {
        slideNumber: 5,
        title: "Technology Stack & Architecture",
        description:
          "Frontend, backend, database, AI/ML models, cloud services, external APIs, and system architecture diagram.",
      },
      {
        slideNumber: 6,
        title: "Impact, Feasibility & Scalability",
        description:
          "Practical utility, measurable social or industry impact, technical feasibility, and path to scale.",
      },
      {
        slideNumber: 7,
        title: "Prototype, Future Roadmap & Conclusion",
        description:
          "Working demo/mockup previews, what you will build during the 10-hour final sprint, future roadmap, and conclusion.",
      },
    ],
    finalDeliverables: [
      "Working Prototype (deployed or runnable MVP)",
      "Source Code & Version-Controlled Repository",
      "Comprehensive Project Documentation",
      "Final Jury Presentation Deck",
      "Live Demonstration of the Developed Solution",
    ],
    eliminationCriteria: [
      "Failing to submit required deliverables (PPT, prototype, repository, docs) on time.",
      "Plagiarism or code copying of any form.",
      "Using unauthorized or undisclosed reused solutions.",
      "Engaging in unfair practices during any round.",
      "Violating event rules or the Catalyst Crew Code of Conduct.",
      "Missing mandatory presentations, the Round 2 mentor screening, or required live demonstrations.",
      "Providing false, inaccurate, or misleading registration or team information.",
    ],
    problemStatements: [
      {
        title: "AI for Humanity & Autonomous Agents",
        description:
          "Deploy ethical AI, assistive healthcare systems, or autonomous multi-agent copilots that solve urgent real-world challenges.",
        tags: ["AI/ML", "AI Agents", "Healthcare", "Accessibility"],
      },
      {
        title: "ClimateTech, AgriTech & Smart Cities",
        description:
          "Design scalable systems for clean energy, precision agriculture, rural market linkage, or sustainable civic infrastructure.",
        tags: ["Sustainability", "AgriTech", "CivicTech", "IoT"],
      },
      {
        title: "FinTech, Cybersecurity & Blockchain Trust",
        description:
          "Build inclusive financial tools, fraud-resistant payment rails, zero-trust security systems, or tamper-proof public records.",
        tags: ["FinTech", "Zero-Trust", "Blockchain", "Digital Trust"],
      },
      {
        title: "Future of Education & Open Innovation",
        description:
          "Reimagine gamified, accessible learning for remote regions or pioneer cross-domain breakthroughs without limits.",
        tags: ["EdTech", "Open Innovation", "Cross-Domain", "Impact"],
      },
    ],
    timeline: [
      {
        phase: "Registrations Open on Unstop",
        date: "25 Sep 2026, 10:00 AM IST",
        description:
          "Official registration portal launched on Unstop. Squads of 2–5 members formed across colleges and joined the official WhatsApp community (89 peak sign-ups on 26 Sep alone).",
      },
      {
        phase: "Round 1: Idea & PPT Submission Window",
        date: "25 Sep – 26 Oct 2026",
        description:
          "Teams across 165 colleges selected from 10 innovation tracks and crafted their maximum 7-slide architecture pitch.",
      },
      {
        phase: "Registration & Round 1 PPT Deadline",
        date: "26 Oct 2026, 11:59 PM IST",
        description:
          "Final cutoff on Unstop with 571 verified participant registrations across 199 teams from 96 cities and 18 states & UTs.",
      },
      {
        phase: "Round 2: Semi-Final (Online Mentor Screening)",
        date: "31 Oct 2026, 10:00 AM – 7:00 PM IST",
        description:
          "Shortlisted teams pitched live before the evaluation panel to defend technical feasibility, scalability, and execution readiness (₹50/member fee for shortlisted squads only).",
      },
      {
        phase: "Round 3: Grand Finale (10-Hour Online Build Sprint)",
        date: "1 Nov 2026, 10:00 AM – 8:00 PM IST",
        description:
          "Selected finalists built working prototypes over 10 intense hours and delivered source code, docs, decks, and live MVP demonstrations to the judging jury.",
      },
      {
        phase: "Prize Money & Certificates Release",
        date: "Within 15 Days Post-Event",
        description:
          "Cash prizes (up to ₹20,000) and official Winner, Runner-Up, Finalist, Semi-Finalist, and Participation E-Certificates disbursed.",
      },
    ],
    rounds: [
      {
        name: "Round 1: Idea & 7-Slide PPT Submission",
        duration: "25 Sep – 26 Oct 2026",
        fee: "100% Free",
        description:
          "Identify a real-world problem in any of the 10 official tracks and submit a maximum 7-slide deck covering problem understanding, target users, proposed solution, innovation, tech stack, impact, and prototype roadmap.",
      },
      {
        name: "Round 2: Semi-Final (Online Mentor Screening)",
        duration: "31 Oct 2026 • 10 AM – 7 PM IST",
        fee: "₹50 / member (Shortlisted Only)",
        description:
          "Shortlisted teams present and defend their solution before an evaluation panel on solution pitch, technical understanding, feasibility, scalability, and execution readiness.",
      },
      {
        name: "Round 3: The Grand Finale (10-Hour Build Sprint)",
        duration: "1 Nov 2026 • 10 AM – 8 PM IST",
        fee: "Qualified Finalists",
        description:
          "A high-intensity 10-hour online build sprint. Finalists engineer core features and submit a working prototype, source repository, documentation, final deck, and live demo to judges.",
      },
    ],
    prizesBreakdown: [
      {
        rank: "Winner (1st Place)",
        amount: "Up to ₹12,000",
        perks:
          "Direct Cash Bounty + Official Winner E-Certificate + Featured Community Spotlight + Partner Ecosystem Recognition.",
      },
      {
        rank: "Runner-Up (2nd Place)",
        amount: "Up to ₹8,000",
        perks:
          "Direct Cash Bounty + Official Runner-Up E-Certificate + Builder Showcase Highlight + Priority Radar for Upcoming Quests.",
      },
      {
        rank: "Semi-Finalists & Finalists",
        amount: "Verified E-Certificates",
        perks:
          "Official Semi-Finalist / Finalist E-Certificates + Live Mentor Panel Technical Feedback + Portfolio Proof-of-Work.",
      },
      {
        rank: "All Participants",
        amount: "Participation Certificate",
        perks:
          "Official Participation E-Certificate + Pan-India Builder Network Access + AWS Cloud Innovation Exposure (released within 15 days).",
      },
    ],
    judgingCriteria: [
      {
        title: "Innovation & Originality",
        weight: "20%",
        description:
          "Uniqueness of idea, creative problem-solving approach, and distinctive technological differentiation.",
      },
      {
        title: "Solution Quality",
        weight: "20%",
        description:
          "Depth of the proposed solution, user experience, architectural robustness, and implementation completeness.",
      },
      {
        title: "Problem Understanding",
        weight: "15%",
        description:
          "Clear grasp of the real-world pain point, target users, relevance, and authenticity of the challenge.",
      },
      {
        title: "Technical Feasibility",
        weight: "15%",
        description:
          "Viability of the chosen tech stack, sound engineering design, and realistic execution capability.",
      },
      {
        title: "Impact / Usefulness",
        weight: "10%",
        description:
          "Measurable practical value delivered to end-users, communities, or industry workflows.",
      },
      {
        title: "Scalability",
        weight: "10%",
        description:
          "Potential of the prototype to handle real-world load and evolve into a sustainable production solution.",
      },
      {
        title: "Presentation Clarity",
        weight: "10%",
        description:
          "Slide clarity, live MVP demo delivery, storytelling structure, and confident defense during Q&A.",
      },
    ],
    rules: [
      "Each team must consist of 2 to 5 members.",
      "Open to undergraduate, postgraduate, engineering, management, arts/commerce/science, law, and medical students.",
      "Members may belong to different branches, years, specializations, or institutions — inter-college, inter-branch, and inter-year teams are fully allowed.",
      "The team leader initiates registration on Unstop, and every member must verify themselves through the consent link sent by the leader.",
      "No team member changes are allowed after registration without prior organizer approval.",
      "Participants must provide accurate registration and contact details throughout the event.",
      "All submissions (PPT, repositories, prototypes, documentation) must be completed strictly within the specified deadlines.",
      "Plagiarism, code copying, and unauthorized reuse of existing solutions are strictly prohibited and result in disqualification.",
      "AI tools, development frameworks, APIs, and open-source resources are permitted subject to event policies and required disclosure — teams must demonstrate genuine understanding and contribution.",
      "Participants must maintain professional conduct and follow all event instructions throughout all 3 rounds.",
    ],
    mentors: [
      {
        name: "Catalyst Crew Technical Jury",
        role: "Evaluators & Systems Mentors",
        org: "Catalyst Crew Dev Community",
        avatar: "/Riddhima.jpg",
      },
      {
        name: "Industry Innovation Panel",
        role: "Senior Architects & Founders",
        org: "PSIT Kanpur & Partner Network",
        avatar: "/Aviral.jpg",
      },
      {
        name: "Cloud & Full-Stack Leads",
        role: "AWS & Engineering Specialists",
        org: "AWS SBG PSIT & Catalyst Crew",
        avatar: "/Manikant.jpg",
      },
    ],
    faqs: [
      {
        question: "Is participation free?",
        answer:
          "Yes! Registration and Round 1 (Idea & 7-Slide PPT submission) were 100% FREE. Only teams shortlisted after Round 1 paid a nominal Round 2 fee of ₹50 per member.",
      },
      {
        question: "Does every member have to register individually?",
        answer:
          "The team leader initiates registration on Unstop, and every team member must verify themselves through the consent verification link sent by the team lead.",
      },
      {
        question: "I filled all details but see 'consent needed'. What now?",
        answer:
          "All team members must complete the consent step and fill every required detail accurately. If the issue persists, send a screenshot of the error directly to the organizers.",
      },
      {
        question: "Can we form a team across colleges and years?",
        answer:
          "Yes! Inter-college, inter-branch, and inter-year teams of 2 to 5 members were fully allowed — 59 inter-college teams participated in Catalyst Hack 2026!",
      },
      {
        question: "I don't have a team. Can I still join?",
        answer:
          "Yes! Solo participants could use the dedicated team-finder form (formstuff.in/f/catalyst-hack-2026-p092v) to match with teammates based on skills, interests, and project ideas.",
      },
      {
        question: "Were AI tools and open-source libraries allowed?",
        answer:
          "Yes, AI tools, frameworks, APIs, and open-source resources were permitted with required disclosure, provided teams demonstrated genuine understanding and original contribution to their solution.",
      },
      {
        question: "What did the final round require?",
        answer:
          "Round 3 was a 10-hour live online build sprint requiring 5 final deliverables: a working prototype, source code/repository, project documentation, final presentation, and live demonstration to judges.",
      },
      {
        question: "When were prizes and certificates released?",
        answer:
          "All cash prizes (up to ₹20,000 total pool) and official E-Certificates are released within 15 days after the event.",
      },
    ],
    contacts: [
      { name: "Catalyst Crew", email: "catalystcrewcreators@gmail.com", phone: "+919235823255" },
      { name: "Aviral Mishra", email: "aviral18m@gmail.com", phone: "+919170252358" },
      { name: "Aryan Pandey", email: "aryanp24.comm24@gmail.com", phone: "+919559287755" },
    ],
    impactStats: {
      headlineStats: [
        { label: "Total Participants", value: "571+", subtext: "571 verified registrations" },
        { label: "Team Registrations", value: "199", subtext: "59 inter-college squads" },
        { label: "Colleges Reached", value: "165", subtext: "160+ institutions nationwide" },
        { label: "Cities Represented", value: "96", subtext: "Across 18 states & UTs" },
        { label: "Women Builders", value: "31.2%", subtext: "178 women • 48 female leads" },
        { label: "Innovation Tracks", value: "10", subtext: "AI, Climate, FinTech & more" },
        { label: "Grand Finale Sprint", value: "10 Hrs", subtext: "Live online MVP build" },
        { label: "Cash Prize Pool", value: "₹20,000", subtext: "₹12K Winner + ₹8K Runner-Up" },
      ],
      registrationSummary: {
        totalParticipants: 571,
        completeRegistrations: 495,
        completionRate: "86.7%",
        incompleteRegistrations: 76,
        totalTeams: 199,
        fullyCompleteTeams: 137,
        interCollegeTeams: 59,
        teamLeaders: 199,
        teamMembers: 372,
        peakDay: "26 September 2026",
        peakSignups: 89,
        registrationWindow: "25 Sep – 26 Oct 2026",
      },
      teamSizeDistribution: [
        { size: "1 Member (Forming)", teams: 51 },
        { size: "2 Members", teams: 45 },
        { size: "3 Members", teams: 25 },
        { size: "4 Members", teams: 35 },
        { size: "5 Members", teams: 43 },
      ],
      genderSplit: {
        male: 393,
        maleShare: "68.8%",
        female: 178,
        femaleShare: "31.2%",
        maleLeaders: 151,
        femaleLeaders: 48,
      },
      academicProfile: {
        courses: [
          { name: "B.Tech / BE", count: 466, share: "81.6%" },
          { name: "BCA", count: 89, share: "15.6%" },
          { name: "Diploma in Engineering", count: 4, share: "0.7%" },
          { name: "M.Tech / ME", count: 2, share: "0.4%" },
          { name: "MCA (2-year)", count: 2, share: "0.4%" },
        ],
        domains: [
          { name: "Engineering", count: 565 },
          { name: "Arts & Science", count: 3 },
          { name: "Management", count: 3 },
        ],
        topSpecializations: [
          { name: "Computer Science & Engineering", count: 242 },
          { name: "AI & Machine Learning", count: 98 },
          { name: "Computer Applications / CS", count: 78 },
          { name: "Data Science", count: 35 },
          { name: "Information Technology", count: 23 },
          { name: "Electronics & Communication", count: 19 },
          { name: "Artificial Intelligence", count: 17 },
          { name: "Cyber Security", count: 8 },
        ],
        graduationYears: [
          { year: "2027", count: 85 },
          { year: "2028", count: 143 },
          { year: "2029", count: 306 },
          { year: "2030", count: 35 },
          { year: "2031", count: 2 },
        ],
      },
      topStates: [
        { name: "Uttar Pradesh", count: 332 },
        { name: "Maharashtra", count: 67 },
        { name: "Tamil Nadu", count: 47 },
        { name: "Karnataka", count: 31 },
        { name: "Madhya Pradesh", count: 26 },
        { name: "Telangana", count: 13 },
        { name: "West Bengal", count: 10 },
        { name: "Delhi", count: 9 },
        { name: "Punjab", count: 8 },
        { name: "Gujarat", count: 7 },
        { name: "Rajasthan", count: 5 },
        { name: "Andhra Pradesh", count: 3 },
      ],
      topCities: [
        { name: "Kanpur", count: 206 },
        { name: "Greater Noida", count: 27 },
        { name: "Pune", count: 25 },
        { name: "Lucknow", count: 20 },
        { name: "Bangalore", count: 17 },
        { name: "Coimbatore", count: 17 },
        { name: "Kalyanpur", count: 15 },
        { name: "Ghaziabad", count: 13 },
        { name: "Indore", count: 13 },
        { name: "Nagpur", count: 13 },
        { name: "Chennai", count: 13 },
        { name: "Binaur", count: 12 },
        { name: "Hyderabad", count: 12 },
        { name: "Kanpur Dehat", count: 9 },
        { name: "Noida", count: 8 },
      ],
      topInstitutions: [
        { name: "Pranveer Singh Institute of Technology (PSIT), Kanpur", count: 151 },
        { name: "PSIT College of Higher Education (PSITche), Kanpur", count: 53 },
        { name: "GL Bajaj Institute of Technology & Management", count: 16 },
        { name: "Vishwakarma Institute of Technology, Pune", count: 11 },
        { name: "Babu Banarasi Das University (BBDU), Lucknow", count: 8 },
        { name: "Chameli Devi Group of Institutions (CDGI), Indore", count: 8 },
        { name: "ABES Engineering College", count: 7 },
        { name: "Dr. Virendra Swarup Institute of Computer Studies, Kanpur", count: 6 },
        { name: "Dhanalakshmi Srinivasan College of Engineering", count: 6 },
        { name: "Chandigarh University", count: 6 },
        { name: "KCC Institute of Management & Technology, Greater Noida", count: 6 },
        { name: "G. Narayanamma Institute of Technology & Science (GNITS), Hyderabad", count: 6 },
        { name: "IMS Engineering College, Ghaziabad", count: 5 },
        { name: "Maharana Pratap Group of Institutions (MPGI), Kanpur", count: 5 },
      ],
    },
  },
];
