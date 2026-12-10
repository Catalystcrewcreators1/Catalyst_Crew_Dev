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
    title: "आRAMBH",
    tagline: "Early Winter Mornings in Uttar Pradesh • IDEATE • BUILD • IMPACT",
    status: "upcoming",
    statusLabel: "UPCOMING • 10–12 FEB 2027 • KANPUR",
    category: "Hackathon",
    date: "10–12 Feb 2027",
    time: "24-Hour Offline Sprint • Reg Opens 15 Dec 2026",
    mode: "In-Person",
    location: "Kanpur, Uttar Pradesh (Venue TBD)",
    organizer: "Catalyst Crew Dev Community",
    eligibility: "College students, engineering, BCA & CS developers, designers & AI/ML learners across Kanpur & Uttar Pradesh",
    teamSize: "300+ Teams Target (1,200+ Builders)",
    prize: "Up to ₹20,000 Prize Pool",
    registrationUrl: "https://chat.whatsapp.com/JMueST1O52NEmwY7Xji92l",
    registrationLabel: "Reg Opens 15 Dec",
    whatsappUrl: "https://chat.whatsapp.com/JMueST1O52NEmwY7Xji92l",
    brochureUrl: "/aarambh-sponsorship-proposal.pdf",
    image: "/catalyst-hack-offline.png",
    heroSubline: "Early Winter Mornings in Uttar Pradesh — 24 Hours. 300+ Teams. 3 Live Problems.",
    shortBlurb:
      "आRAMBH moves Catalyst Crew's flagship hackathon offline to Kanpur on 10–12 February 2027. On event day, teams receive three problem statements, pick one, build and deploy a live product within 24 hours, prepare their PPT in the same window, and demo live to the jury.",
    description:
      "आRAMBH is Catalyst Crew's offline flagship hackathon in Kanpur (10–12 February 2027), built around the theme 'Early Winter Mornings in Uttar Pradesh'. Designed as a single continuous 24-hour offline build + pitch marathon via Unstop, teams of builders, designers, and AI/ML learners turn event-day problem statements into live, deployed products.",
    about:
      "On event day, organizers reveal three official problem statements—never shared in advance (including partner-proposed tracks from Title / Powered By partners). Teams select one, design, build, and deploy a judge-accessible product within the 24-hour window, craft their PPT on-site, navigate organizer checkpoints and surprise constraints, and pitch + demo live.",
    organizerAbout:
      "Catalyst Crew Dev Community is a student-driven developer community founded by Arpit Bajpai, Ashwin Jauhary, Samriddhi Bansal, and Aviral Mishra—making hands-on building the default way students learn through real problems, real deadlines, and real deployments.",
    whyParticipate: [
      "300+ teams & 1,200+ participants targeted across 50+ colleges in Kanpur & Uttar Pradesh.",
      "24-hour continuous offline build sprint—no advance online PPT elimination round.",
      "Three mystery problem statements revealed live on event day (choose 1 and ship).",
      "Up to ₹20,000 prize pool (subject to final confirmation) + stage & community recognition.",
      "Transparent 100-mark merit rubric evaluated independently by judges & mentors.",
      "Registrations open 15 December 2026 via Unstop & official Catalyst Crew channels.",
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
      { label: "Event Dates (Kanpur)", date: "10–12 Feb 2027" },
      { label: "Post-Event Report", date: "Within 7 Days" },
    ],
    themes: [
      {
        title: "Problem Statement 01",
        description: "Revealed exclusively on event day in Kanpur. Teams scope an MVP and ship live within 24 hours.",
        focusAreas: ["Event-Day Reveal", "24h Build"],
      },
      {
        title: "Problem Statement 02",
        description: "Revealed exclusively on event day. Built around real-world engineering, deployment, and UX.",
        focusAreas: ["Event-Day Reveal", "Live Deploy"],
      },
      {
        title: "Problem Statement 03",
        description: "Revealed exclusively on event day. May feature an approved Title / Powered By partner challenge.",
        focusAreas: ["Event-Day Reveal", "Partner Track"],
      },
    ],
    pptStructure: [
      {
        slideNumber: 1,
        title: "Team & Selected Statement",
        description: "Team name, members, and selected official problem statement.",
      },
      {
        slideNumber: 2,
        title: "Problem Understanding",
        description: "Target users, real-world context, and the core challenge addressed.",
      },
      {
        slideNumber: 3,
        title: "Proposed Solution & Journey",
        description: "Clear explanation of the solution and end-to-end user journey.",
      },
      {
        slideNumber: 4,
        title: "Architecture & Tech Stack",
        description: "Product architecture, chosen stack, and core technical implementation.",
      },
      {
        slideNumber: 5,
        title: "Live Product Demo & Features",
        description: "Live deployed product URL walkthrough and key working features.",
      },
      {
        slideNumber: 6,
        title: "Impact, Feasibility & Scope",
        description: "Innovation, practical real-world impact, limitations, and future scope.",
      },
    ],
    finalDeliverables: [
      "Working solution for 1 of the 3 event-day problem statements",
      "Live, judge-accessible product deployment",
      "Repository link with README, setup & deployment details",
      "PPT created during the 24-hour hackathon window",
      "Live pitch & live demonstration of the deployed product",
      "Disclosure of AI tools, APIs & third-party components used",
    ],
    eliminationCriteria: [
      "Purchased, plagiarized, copied, or previously completed projects.",
      "Failure to submit repository, live deployment URL, or PPT before the deadline.",
      "Failing to disclose AI tools, APIs, datasets, or pre-existing third-party components.",
      "Harassment, discrimination, disruptive behaviour, or attacking/probing other teams' or event systems.",
    ],
    problemStatements: [
      {
        title: "Three Official Statements Revealed on Event Day",
        description: "Statements are never shared in advance. Every team selects one of the three and ships within 24 hours.",
        tags: ["Mystery Prompts", "Choose 1 of 3", "Kanpur Offline"],
      },
    ],
    timeline: [
      {
        phase: "Registrations Open on Unstop",
        date: "15 December 2026",
        description: "Official Unstop registration opens for college teams across Kanpur, Uttar Pradesh, and beyond.",
      },
      {
        phase: "Check-In, Opening & Problem Reveal",
        date: "10–12 Feb 2027 • Kickoff",
        description: "Venue check-in in Kanpur, rules briefing, and live reveal of all three mystery problem statements.",
      },
      {
        phase: "24-Hour Build, Checkpoints & On-Site PPT",
        date: "Continuous 24-Hour Window",
        description: "Teams build and deploy a live solution, navigate organiser checkpoints/constraints, and prepare their PPT.",
      },
      {
        phase: "Live Pitch, Product Demo & Awards",
        date: "Closing Stage",
        description: "Submission freeze followed by live pitches, deployed product demos, independent judging, and awards.",
      },
    ],
    rounds: [
      {
        name: "Single Continuous 24-Hour Offline Hackathon",
        duration: "10–12 Feb 2027 (24 Hours)",
        fee: "TBD",
        description:
          "No advance screening round. Choose 1 of 3 event-day problem statements, build and deploy a working product in 24 hours, prepare your PPT on-site, and demo live to the jury.",
      },
    ],
    prizesBreakdown: [
      {
        rank: "Total Prize Pool",
        amount: "Up to ₹20,000",
        perks: "Cash prizes, awards, and official recognition (exact split and special awards subject to final Core Team confirmation).",
      },
      {
        rank: "Certificates & Recognition",
        amount: "Official E-Certs",
        perks: "Winner, Runner-Up, Finalist, and Participant recognition acknowledged on stage and across Catalyst Crew channels.",
      },
    ],
    judgingCriteria: [
      {
        title: "Technical Implementation",
        weight: "20%",
        description: "Engineering quality, functionality, and solid execution.",
      },
      {
        title: "Problem Alignment",
        weight: "15%",
        description: "How directly and completely the solution solves the chosen statement.",
      },
      {
        title: "Innovation & Originality",
        weight: "15%",
        description: "Novelty, differentiation, and thoughtful problem-solving.",
      },
      {
        title: "Deployment & Working Product",
        weight: "15%",
        description: "Live deployment, reliability, and judge-accessible demonstration.",
      },
      {
        title: "UI/UX & Usability",
        weight: "10%",
        description: "User experience, accessibility, and interface clarity.",
      },
      {
        title: "Impact & Practicality",
        weight: "10%",
        description: "Usefulness, feasibility, and real-world value.",
      },
      {
        title: "PPT & Pitch Communication",
        weight: "10%",
        description: "Clear explanation, structured slides, and confident Q&A.",
      },
      {
        title: "Time Execution",
        weight: "5%",
        description: "Prioritization, completeness, and adherence to constraints.",
      },
    ],
    tieBreakOrder: [
      "Technical implementation",
      "Working prototype",
      "Problem relevance",
      "Innovation",
    ],
    rules: [
      "Registrations open 15 December 2026 via Unstop; event takes place 10–12 February 2027 in Kanpur (exact venue TBD).",
      "One participant may belong to only one team unless organizers explicitly approve an exception.",
      "No team changes after the registration deadline without written organizer approval.",
      "Teams must select exactly one of the three problem statements revealed on event day.",
      "Purchased, plagiarized, copied, or pre-completed projects are strictly prohibited.",
      "Disclosure of AI tools, third-party APIs, datasets, and open-source components is mandatory.",
      "Dates, venue, capacity, fees, prize pool, judges and partner commitments are subject to final approval and written confirmation.",
    ],
    mentors: [
      {
        name: "Judges & Mentors Panel",
        role: "Partners Welcome to Nominate",
        org: "TBD / Catalyst Crew Dev Community",
        avatar: "/catalyst-crew-logo.png",
      },
    ],
    faqs: [
      {
        question: "When and where is आRAMBH happening?",
        answer:
          "आRAMBH runs 10–12 February 2027 as a 24-hour offline hackathon in Kanpur, Uttar Pradesh (exact venue TBD). Registrations open 15 December 2026 via Unstop.",
      },
      {
        question: "Is there an online PPT screening round before Kanpur?",
        answer:
          "No. आRAMBH is a single continuous offline build + pitch hackathon. Three problem statements are revealed live on event day—there is no advance screening round.",
      },
      {
        question: "How big is आRAMBH expected to be?",
        answer:
          "We are targeting 300+ teams and 1,200+ student participants across 50+ colleges in Kanpur and Uttar Pradesh, building on Catalyst Crew's Unstop track record.",
      },
      {
        question: "What must teams deliver within the 24-hour window?",
        answer:
          "A working solution for 1 of the 3 statements, a live judge-accessible deployment URL, repository + README, a PPT built during the event, AI/third-party tool disclosures, and a live pitch + product demo.",
      },
      {
        question: "How can brands sponsor आRAMBH?",
        answer:
          "Four sponsorship packages are available—Community (₹3,000), Associate (₹7,500), Powered By (₹15,000), and Title (₹30,000)—plus custom/in-kind categories (Cloud, Food, Hydration, Swag, Venue, Media, Prize). Partner decisions close 5 Jan 2027.",
      },
      {
        question: "Who are the founders behind आRAMBH?",
        answer:
          "आRAMBH is organised by Catalyst Crew Dev Community—Arpit Bajpai (Founder) and Ashwin Jauhary, Samriddhi Bansal, and Aviral Mishra (Co-Founders).",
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
