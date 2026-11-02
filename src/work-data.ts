export type WorkKind = 'software' | 'design' | 'game'

export type WorkSite = {
  name: string
  tagline: string
  url: string
  shot?: string
}

export type WorkLink = {
  label: string
  url: string
  kind: string
}

export type WorkProject = {
  slug: string
  title: string
  label: string
  kind: WorkKind
  category: string
  year: string
  status: string
  tagline: string
  summary: string
  description: string
  role: string
  client: string
  duration: string
  technologies: string[]
  platform: string[]
  live?: string
  repo?: string
  links: WorkLink[]
  problem?: string
  solution?: string
  highlights: string[]
  shot?: string
  sites?: WorkSite[]
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    "slug": "chale",
    "title": "Chale",
    "label": "Chale",
    "kind": "software",
    "category": "software",
    "year": "2026",
    "status": "in-progress",
    "tagline": "Questions that bring you closer, answered apart.",
    "summary": "A relationship question app with in-person decks and an async answer-and-reveal loop.",
    "description": "Chale is a mobile-first relationship app built around one-on-one connection. Couples, friends, and family can play a deck together on one device or answer the same card apart, with each answer hidden until both people have submitted. Voice answers, relationship-aware question packs, saved favourites, and a growing deck catalogue make the ritual feel personal rather than generic.",
    "role": "Solo designer and developer",
    "client": "Self-initiated",
    "duration": "Ongoing build",
    "technologies": [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "Unistyles",
      "Reanimated"
    ],
    "platform": [
      "iOS",
      "Android",
      "Web"
    ],
    "live": "https://chale.space",
    "links": [],
    "problem": "Most conversation-card apps are built for a single date night: one device, one sitting, then forgotten. They leave out the people who are apart but still want a small shared ritual, and they rarely make the waiting between answers feel intentional.",
    "solution": "A single question-card system with two modes. In-person sessions run from a shared device with shuffled decks and resumable progress. Remote play gives both people the same daily card, keeps each answer hidden until both are in, then reveals them together. Relationship type shapes the content, and voice answers can expire after both people have listened or be saved by the speaker.",
    "highlights": [
      "Async reveal mechanic: answers stay editable and hidden until both people submit",
      "In-person sessions with seeded shuffles, progress that survives app restarts, and guest play",
      "Relationship-aware decks for partners, friends, and family, browsable as a storefront",
      "Walkie-talkie voice answers with listen tracking, expiry, and speaker-only saving"
    ],
    "shot": "/shots/chale.jpg"
  },
  {
    "slug": "dna-studios",
    "title": "DNA-Studios",
    "label": "DNA-Studios",
    "kind": "software",
    "category": "software",
    "year": "2024",
    "status": "in-progress",
    "tagline": "A company site for the studio behind the work",
    "summary": "DNA-Studios — the company site for my software studio",
    "description": "A company site for DNA-Studios, the software development studio I am building. It is a separate front door from my personal portfolio — a focused place to present the practice, the work, and the way I approach software for clients.",
    "role": "Founder, developer & designer",
    "client": "DNA-Studios",
    "duration": "Ongoing",
    "technologies": [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vite",
      "Motion"
    ],
    "platform": [
      "Web"
    ],
    "live": "https://quayedna-portfolio.vercel.app",
    "repo": "https://github.com/QuayeDNA/myportfolio",
    "links": [],
    "problem": "A personal portfolio can show range, but it does not give a new software studio a clear home, a point of view, or an obvious place for prospective clients to start.",
    "solution": "A dedicated company site for DNA-Studios: a confident front door that frames the practice, presents selected work, and keeps the studio brand distinct from the personal portfolio while sharing the same build standards.",
    "highlights": [
      "Established DNA-Studios as the company-facing identity, separate from the personal portfolio",
      "Built a focused studio front door for clients rather than another personal work archive",
      "Carried the same typographic, responsive, and performance standards into the company site"
    ],
    "shot": "/shots/portfolio.jpg"
  },
  {
    "slug": "edunexus",
    "title": "EduNexus",
    "label": "EduNexus",
    "kind": "software",
    "category": "software",
    "year": "2026",
    "status": "in-progress",
    "tagline": "One platform. Every learner. Every school.",
    "summary": "Multi-tenant K-12 school management for West Africa",
    "description": "A production-ready, multi-tenant K-12 school management system built for Ghana and West Africa, configurable for British and American curricula. Next.js on a Turborepo monorepo with a PostgreSQL data layer — attendance, grades, timetables, and parent communication in one tenant-aware codebase.",
    "role": "Founding developer",
    "client": "Commercial — multi-tenant SaaS",
    "duration": "Ongoing",
    "technologies": [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Auth.js",
      "Turborepo"
    ],
    "platform": [
      "Web"
    ],
    "live": "https://edunexus-web-three.vercel.app/",
    "links": [],
    "problem": "West African schools run on a patchwork of paper registers and disconnected spreadsheets, and the single-tenant software that exists forces every school to stand up its own copy — so a district going digital starts from zero per school.",
    "solution": "A multi-tenant platform where every school shares one managed codebase with tenant-scoped data, curriculum configuration per system (British or American), and role-based access for staff, students, and parents — one deployment, many schools.",
    "highlights": [
      "Designed a tenant-scoped data model so schools share infrastructure without sharing records",
      "Curriculum config toggles between British and American systems rather than forking the app",
      "Kept the shared packages and deployments in lockstep with a Turborepo monorepo"
    ],
    "shot": "/shots/edunexus.jpg"
  },
  {
    "slug": "elms-exams-logistic-management-system",
    "title": "ELMS — Exams Logistic Management System",
    "label": "ELMS",
    "kind": "software",
    "category": "software",
    "year": "2024",
    "status": "in-progress",
    "tagline": "Exam season, without the spreadsheet chaos",
    "summary": "Exam logistics management without the spreadsheet chaos",
    "description": "ELMS handles the chaos of exam season. Real-time scheduling, automated notifications, incident reporting, and resource allocation for institutions that need to run an exam period without losing their minds.",
    "role": "Full-stack developer",
    "client": "Academic institution (in development)",
    "duration": "Ongoing",
    "technologies": [
      "React",
      "React Native",
      "Node.js",
      "Socket.IO",
      "PostgreSQL",
      "TypeScript"
    ],
    "platform": [
      "Web",
      "Mobile"
    ],
    "links": [],
    "problem": "Exam periods at institutions are still run on paper — schedules, venue changes, and incident reports chased through corridors and spreadsheets, with no single source of truth for who invigilates where and when.",
    "solution": "A cross-platform system where schedules are real-time, notifications and incidents update over a live connection instead of email chains, and resource allocation is visible to everyone who needs it at once.",
    "highlights": [
      "Built real-time scheduling and incident reporting across web and mobile clients",
      "Automated notification flow replaces manual chasing during exam windows",
      "Resource allocation dashboard gives coordinators one view of the whole period"
    ]
  },
  {
    "slug": "telecom-storefront-system",
    "title": "Telecom Storefront System",
    "label": "Telecom sites",
    "kind": "software",
    "category": "software",
    "year": "2026",
    "status": "in-progress",
    "tagline": "Three telecom brands, one backend",
    "summary": "Multi-brand telecom storefronts on a shared API",
    "description": "A storefront and management dashboard system shipped for three telecom brands — BryteLinks, Directdata, and Caskmaf Datahub. One Express and MongoDB API serves all three storefronts, each a React 19 storefront with its own identity, splash entry flow, and dark-first theming.",
    "role": "Full-stack developer",
    "client": "Telecom brands (BryteLinks, Directdata, Caskmaf)",
    "duration": "Ongoing",
    "technologies": [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Vite",
      "Express 5",
      "MongoDB"
    ],
    "platform": [
      "Web"
    ],
    "live": "https://brytelinks.com",
    "links": [],
    "problem": "Three telecom brands needed storefronts and management dashboards, but running three independent stacks would have tripled the maintenance and drifted their data models apart.",
    "solution": "One Express and MongoDB API shared by all three storefronts, with each brand as a thin React 19 client — its own visual identity and splash flow, but the same contracts, auth, and data layer underneath.",
    "highlights": [
      "Designed a single API contract that three brand storefronts consume unchanged",
      "Per-brand theming and splash entry flows without forking the codebase",
      "Dashboard screens for admin management shared across all three brands"
    ],
    "shot": "/shots/telecom.jpg"
  },
  {
    "slug": "momobridge",
    "title": "MomoBridge",
    "label": "MomoBridge",
    "kind": "software",
    "category": "software",
    "year": "2026",
    "status": "completed",
    "tagline": "On-device mobile money verification",
    "summary": "Android mobile money verification, all on-device",
    "description": "An Android app that verifies mobile money payments without a backend. It intercepts MoMo SMS, parses the transaction locally on the device, and relays verification over a WebSocket — no server, no cloud, no stored messages.",
    "role": "Solo developer",
    "client": "Self-initiated",
    "duration": "",
    "technologies": [
      "Android",
      "Kotlin",
      "SMS Parsing",
      "WebSocket"
    ],
    "platform": [
      "Android"
    ],
    "live": "http://momo-bridge.vercel.app/",
    "links": [],
    "problem": "Verifying a mobile money payment usually means standing up a backend that intercepts and stores people's transaction SMS — a privacy liability, and a whole server to run and secure.",
    "solution": "Keep the parsing on the device: intercept the MoMo SMS, extract the transaction locally, and only relay a verification signal over a WebSocket — no backend, no stored message bodies.",
    "highlights": [
      "Parsed transaction SMS entirely on-device so message content never leaves the phone",
      "WebSocket relay for verification signals without a persistent backend",
      "Zero-server architecture that works with no cloud infrastructure"
    ],
    "shot": "/shots/momobridge.jpg"
  },
  {
    "slug": "cyber-guidance-app",
    "title": "Cyber Guidance App",
    "label": "Cyber Guidance",
    "kind": "software",
    "category": "software",
    "year": "2024",
    "status": "completed",
    "tagline": "Connecting students with counselors",
    "summary": "Student counseling with booking and live sessions",
    "description": "A counseling platform for Takoradi Technical University that connects students with qualified counselors. Session booking, real-time chat, and video and audio calls — built so academic and personal support is one tap away.",
    "role": "Full-stack developer",
    "client": "Takoradi Technical University",
    "duration": "",
    "technologies": [
      "React",
      "TypeScript",
      "WebRTC",
      "Socket.IO",
      "REST API"
    ],
    "platform": [
      "Web"
    ],
    "repo": "https://github.com/QuayeDNA/CyberGuidance",
    "links": [],
    "problem": "Students needing support had to find a counselor through word of mouth and offices, with no way to see availability or talk outside fixed hours.",
    "solution": "A platform where students book sessions with qualified counselors and talk in real time over chat, video, or audio — making the support line a product, not a queue.",
    "highlights": [
      "Session booking flow lets students pick a counselor and a time",
      "Real-time chat, video, and audio calls keep support accessible beyond office hours",
      "Built for Takoradi Technical University's student body"
    ]
  },
  {
    "slug": "skaflo",
    "title": "skaflo",
    "label": "skaflo",
    "kind": "software",
    "category": "software",
    "year": "2026",
    "status": "completed",
    "tagline": "Scaffold folder structures, not boilerplate",
    "summary": "CLI that scaffolds professional directory hierarchies",
    "description": "A CLI tool that generates clean, organized folder structures for modern development projects. No files, no boilerplate — just professional directory hierarchies in seconds.",
    "role": "Solo developer",
    "client": "Self-initiated",
    "duration": "",
    "technologies": [
      "Node.js",
      "TypeScript",
      "CLI"
    ],
    "platform": [
      "CLI"
    ],
    "repo": "https://github.com/QuayeDNA/skaflo",
    "links": [],
    "highlights": []
  },
  {
    "slug": "easel",
    "title": "EASEL",
    "label": "EASEL",
    "kind": "software",
    "category": "software",
    "year": "2025",
    "status": "completed",
    "tagline": "A color palette maker for the browser",
    "summary": "Browser-based color palette maker",
    "description": "A React-based color palette maker app. Build, save, and explore palettes with a clean interface built around the color itself.",
    "role": "Solo developer",
    "client": "Self-initiated",
    "duration": "",
    "technologies": [
      "React",
      "JavaScript"
    ],
    "platform": [
      "Web"
    ],
    "repo": "https://github.com/QuayeDNA/EASEL",
    "links": [],
    "highlights": []
  },
  {
    "slug": "financial-literacy-mobile-app",
    "title": "Financial Literacy Mobile App",
    "label": "Financial app",
    "kind": "software",
    "category": "software",
    "year": "2025",
    "status": "completed",
    "tagline": "Money skills, in your pocket",
    "summary": "Kotlin app for financial education and budgeting",
    "description": "A Kotlin mobile app for improving financial literacy — interactive lessons, budget tracking, investment guidance, and financial goal setting, built with Material Design.",
    "role": "Android developer",
    "client": "Self-initiated",
    "duration": "",
    "technologies": [
      "Kotlin",
      "Android Studio",
      "Firebase",
      "Material Design"
    ],
    "platform": [
      "Android"
    ],
    "repo": "https://github.com/QuayeDNA/Financial-Literacy-Kotlin",
    "links": [],
    "highlights": []
  },
  {
    "slug": "markdown-editor",
    "title": "Markdown Editor",
    "label": "Markdown editor",
    "kind": "software",
    "category": "software",
    "year": "2025",
    "status": "completed",
    "tagline": "Write markdown, preview instantly",
    "summary": "In-browser markdown editor with live preview",
    "description": "An in-browser markdown editor with live preview — no setup, no dependencies beyond the browser.",
    "role": "Solo developer",
    "client": "Self-initiated",
    "duration": "",
    "technologies": [
      "JavaScript",
      "HTML",
      "CSS"
    ],
    "platform": [
      "Web"
    ],
    "repo": "https://github.com/QuayeDNA/Markdown_Editor",
    "links": [],
    "highlights": []
  },
  {
    "slug": "client-websites",
    "title": "Client Websites",
    "label": "Client websites",
    "kind": "software",
    "category": "client-websites",
    "year": "2025–2026",
    "status": "completed",
    "tagline": "Four brands, four stacks, one practice",
    "summary": "Three live client sites, one practice",
    "description": "A collection of client websites built end to end — Shebre (music & dance ensemble), Osuele Ventures (telecom, construction, sports), and GG-Prosperity Ventures (sustainable energy & agriculture). Each is a live product with its own content model, design system, and stack, rendered here as a single body of client work.",
    "role": "Frontend developer",
    "client": "Shebre, Osuele Ventures, GG-Prosperity Ventures, Ritafos Crafts",
    "duration": "2025–2026",
    "technologies": [
      "Next.js",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Sanity"
    ],
    "platform": [
      "Web"
    ],
    "links": [],
    "problem": "Client sites are one-off engagements — each a full brand, content model, and deployment. Listed as separate projects they read as disconnected one-offs, and a detail page built around a single preview can't represent a body of client work.",
    "solution": "One collection entry where every site keeps its own live link, preview frame, and stack, navigable as a carousel. The practice reads as a collection — four brands, four stacks, one way of working — without flattening each site into a thumbnail.",
    "highlights": [
      "Shebre — a print-ephemera design language (kente, stamps, torn paper) over Next.js and Sanity",
      "Osuele Ventures — a six-page corporate site spanning telecom, construction, and a sports club",
      "GG-Prosperity — sustainable energy & agriculture site with a full Sanity content model and analytics",
      "Ritafos Craft — a comprehensive website showcasing the arts and crafts of rich ghanaian culture and heritage."
    ],
    "shot": "/shots/shebre.jpg",
    "sites": [
      {
        "name": "Shebre",
        "tagline": "Music & Dance Ensemble, Accra",
        "url": "https://shebre.org",
        "shot": "/shots/shebre.jpg"
      },
      {
        "name": "Osuele Ventures",
        "tagline": "Telecom, construction, and a sports club in one site",
        "url": "https://osv-web.vercel.app/",
        "shot": "/shots/osuele.jpg"
      },
      {
        "name": "GG-Prosperity Ventures",
        "tagline": "Sustainable energy and agriculture, made presentable",
        "url": "https://gg-prosperity.vercel.app/"
      },
      {
        "name": "Ritafos Crafts",
        "tagline": "Storefront for an arts and crafts business",
        "url": "https://www.ritafoscrafts.com/",
        "shot": "/shots/ritafos.jpg"
      }
    ]
  },
  {
    "slug": "mobile-coffee-shop-ui-design",
    "title": "Mobile Coffee Shop UI Design",
    "label": "Coffee shop UI",
    "kind": "design",
    "category": "design",
    "year": "2024",
    "status": "completed",
    "tagline": "Warm, inviting, built for coffee people",
    "summary": "A warm UI for finding the next great coffee shop",
    "description": "A UI/UX design for a coffee shop discovery app. Location-based discovery, menu browsing, ordering, loyalty rewards, and social features — warm, inviting, and built for coffee people.",
    "role": "UI/UX designer",
    "client": "Self-initiated concept",
    "duration": "2 weeks",
    "technologies": [
      "Figma",
      "Adobe XD",
      "Principle"
    ],
    "platform": [
      "Mobile"
    ],
    "links": [
      {
        "label": "View on Figma",
        "url": "https://figma.com",
        "kind": "design-file"
      }
    ],
    "problem": "Coffee-shop discovery apps default to generic food-delivery chrome — grids of thumbnails, no atmosphere, nothing that feels like the thing it's selling.",
    "solution": "A warmer visual language built around close-up product photography, a terracotta accent, and typography with room to breathe, so the interface itself feels like a place you'd want to sit down in.",
    "highlights": [
      "Designed a full discovery-to-checkout flow across 14 screens",
      "Built a loyalty rewards system with progress states and redemption flow",
      "Established a reusable component library for the rest of the concept"
    ]
  },
  {
    "slug": "nature-inspired-vector-art-collection",
    "title": "Nature-Inspired Vector Art Collection",
    "label": "Nature vectors",
    "kind": "design",
    "category": "design",
    "year": "2024",
    "status": "completed",
    "tagline": "Clean lines from the natural world",
    "summary": "Creative vector art collection inspired by nature",
    "description": "A collection of vector art inspired by natural landscapes and wildlife — clean lines, vibrant colors, and scalable designs for web, print, and branding. Each piece tells a story of environmental beauty and conservation.",
    "role": "Graphic designer",
    "client": "Self-initiated",
    "duration": "",
    "technologies": [
      "Inkscape",
      "Adobe Illustrator",
      "Vector Graphics"
    ],
    "platform": [
      "Print",
      "Web"
    ],
    "links": [],
    "highlights": []
  },
  {
    "slug": "food-restaurant-flyer-design",
    "title": "Food Restaurant Flyer Design",
    "label": "Restaurant flyer",
    "kind": "design",
    "category": "design",
    "year": "2024",
    "status": "completed",
    "tagline": "Appetite by typography",
    "summary": "Vibrant flyer design for food restaurant promotion",
    "description": "A vibrant and enticing flyer design for a food restaurant — menu highlights, special offers, and an inviting atmosphere, carried by mouth-watering imagery, bold typography, and the restaurant's color palette.",
    "role": "Graphic designer",
    "client": "Restaurant client",
    "duration": "",
    "technologies": [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Canva"
    ],
    "platform": [
      "Print"
    ],
    "links": [],
    "highlights": []
  },
  {
    "slug": "music-festival-poster-design",
    "title": "Music Festival Poster Design",
    "label": "Festival poster",
    "kind": "design",
    "category": "design",
    "year": "2024",
    "status": "completed",
    "tagline": "Bold type, big sound",
    "summary": "Bold and vibrant music festival promotional poster",
    "description": "An eye-catching poster for a major music festival — bold typography, vibrant color, and dynamic layouts that capture live-music energy while keeping readability and brand consistency across print and digital sizes.",
    "role": "Graphic designer",
    "client": "Festival client",
    "duration": "",
    "technologies": [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Typography"
    ],
    "platform": [
      "Print",
      "Digital"
    ],
    "links": [],
    "highlights": []
  },
  {
    "slug": "digital-art-composition",
    "title": "Digital Art Composition",
    "label": "Digital art",
    "kind": "design",
    "category": "design",
    "year": "2024",
    "status": "completed",
    "tagline": "Technology and nature, composited",
    "summary": "Advanced Photoshop composition blending technology and nature",
    "description": "A complex Photoshop composition combining photographic elements, digital painting, and advanced compositing. Explores the fusion of technology and nature through intricate layer work and custom brushes.",
    "role": "Digital artist",
    "client": "Self-initiated",
    "duration": "",
    "technologies": [
      "Adobe Photoshop",
      "Digital Painting",
      "Photo Manipulation"
    ],
    "platform": [
      "Digital"
    ],
    "links": [],
    "highlights": []
  },
  {
    "slug": "restaurant-brand-identity",
    "title": "Restaurant Brand Identity",
    "label": "Brand identity",
    "kind": "design",
    "category": "design",
    "year": "2024",
    "status": "completed",
    "tagline": "A cohesive identity, course by course",
    "summary": "Complete brand identity for a restaurant chain",
    "description": "Complete brand identity for a modern restaurant chain — logo, brand guidelines, menu design, packaging, and marketing materials, all built as one cohesive visual system that reflects the restaurant's values and audience.",
    "role": "Brand designer",
    "client": "Restaurant chain",
    "duration": "",
    "technologies": [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "InDesign"
    ],
    "platform": [
      "Print",
      "Digital"
    ],
    "links": [],
    "highlights": []
  },
  {
    "slug": "social-media-campaign",
    "title": "Social Media Campaign",
    "label": "Social campaign",
    "kind": "design",
    "category": "design",
    "year": "2024",
    "status": "completed",
    "tagline": "One voice, every platform",
    "summary": "Social media campaign design assets",
    "description": "Design assets for a comprehensive social media campaign — Instagram posts, Stories, Facebook covers, and promotional materials — held together by one consistent visual language across every platform.",
    "role": "Graphic designer",
    "client": "Campaign client",
    "duration": "",
    "technologies": [
      "Adobe Creative Suite",
      "Canva"
    ],
    "platform": [
      "Social"
    ],
    "links": [],
    "highlights": []
  },
  {
    "slug": "analytics-dashboard-ui-design",
    "title": "Analytics Dashboard UI Design",
    "label": "Analytics UI",
    "kind": "design",
    "category": "design",
    "year": "2024",
    "status": "completed",
    "tagline": "Data, made legible",
    "summary": "Clean and modern analytics dashboard interface",
    "description": "A modern dashboard interface for a business analytics platform — clean layouts, intuitive data visualization, responsive design, and user-friendly navigation that makes complex data understandable through clear visual hierarchy.",
    "role": "UI/UX designer",
    "client": "Self-initiated concept",
    "duration": "",
    "technologies": [
      "Figma",
      "Sketch",
      "Adobe XD"
    ],
    "platform": [
      "Web"
    ],
    "links": [],
    "highlights": []
  },
  {
    "slug": "mobile-app-icon-design-collection",
    "title": "Mobile App Icon Design Collection",
    "label": "App icons",
    "kind": "design",
    "category": "design",
    "year": "2024",
    "status": "completed",
    "tagline": "Recognizable at a glance",
    "summary": "Professional mobile app icon design collection",
    "description": "A collection of mobile app icons for productivity, entertainment, lifestyle, and business categories — each following platform guidelines while keeping its own unique visual identity and brand recognition.",
    "role": "Icon designer",
    "client": "Self-initiated",
    "duration": "",
    "technologies": [
      "Adobe Illustrator",
      "Sketch",
      "Icon Design"
    ],
    "platform": [
      "Mobile"
    ],
    "links": [],
    "highlights": []
  },
  {
    "slug": "irregular",
    "title": "IRREGULAR",
    "label": "IRREGULAR",
    "kind": "game",
    "category": "game",
    "year": "2025",
    "status": "concept",
    "tagline": "A metroidvania where identity is your weapon",
    "summary": "Shape-shifting metroidvania in a world of perfect geometry",
    "description": "A metroidvania · puzzle · exploration game set in Geometria — a world of perfect shapes invaded by chaos. As Hexa, a cartographer who never wanted to be a warrior, you absorb the geometry of other shapes and become them, unlocking new ways to move through a world that is breaking down — and confront an enemy whose grievance is not wrong, only its methods.",
    "role": "Solo game designer & developer",
    "client": "Self-initiated",
    "duration": "In design phase",
    "technologies": [
      "Game Design",
      "Level Design",
      "Systems Design",
      "Narrative Design",
      "Art Direction",
      "Audio Direction"
    ],
    "platform": [
      "PC / Console (TBD)"
    ],
    "live": "https://dna-playground.vercel.app/games/irregular",
    "links": [
      {
        "label": "Read the design doc",
        "url": "https://dna-playground.vercel.app/games/irregular",
        "kind": "live"
      }
    ],
    "problem": "Metroidvania progression is almost always about acquiring powers, never about what it means to become someone else. A story where empathy is the ability to shift form — and where being undefined is a crime — needed its own world and its own rules.",
    "solution": "Geometria: five shape-civilizations, each with its own ruler, territory, and unlock — Circle Plains, Triangle Peaks, Square Citadel, Hexagon Archive, and the fully corrupted Void Core. Hexa's absorbed forms are the movement and puzzle language, and corruption is a visual gradation: pure geometry fragments into chaos as the world breaks down.",
    "highlights": [
      "Five zones, each a distinct shape-civilization with its own ruler and act of the story",
      "Form-shifting core loop — Circle, Triangle, Square, and absorbed Chaos forms — each a new way to engage the world",
      "Dual endings at the Void Core: restore geometric law, or integrate chaos into Geometria's future",
      "Locked lore entries — including why the Irregular leader's body is a record of their trauma — revealed through play"
    ],
    "shot": "/shots/irregular.jpg"
  },
  {
    "slug": "abode",
    "title": "Abɔde",
    "label": "Abɔde",
    "kind": "game",
    "category": "game",
    "year": "2025",
    "status": "concept",
    "tagline": "A Ghanaian zombie survival story",
    "summary": "Survival narrative through a collapsed Ghana, told as a military dossier",
    "description": "Survival · action · narrative. A retired colonel, a collapsed country, and two children somewhere in the wreckage. As Col. Kwame Mensah you cross Tema, Accra, Cape Coast, and Kumasi toward the Northern Interior, while a parallel timeline slowly reveals what his daughter Ama was doing the whole time. Survival was never the mission — family was.",
    "role": "Solo game designer & developer",
    "client": "Self-initiated",
    "duration": "In design phase",
    "technologies": [
      "Game Design",
      "Narrative Design",
      "Systems Design",
      "Art Direction",
      "Audio Direction",
      "Worldbuilding"
    ],
    "platform": [
      "PC / Console (TBD)"
    ],
    "live": "https://dna-playground.vercel.app/games/abode",
    "links": [
      {
        "label": "Read the design doc",
        "url": "https://dna-playground.vercel.app/games/abode",
        "kind": "live"
      }
    ],
    "problem": "Survival horror almost never treats an African city as the subject rather than the backdrop. There is no genre game grounded in Ghana — its real streets, markets, highlife music, and the quiet discipline of a retired soldier.",
    "solution": "Set in a near-future Ghana after the collapse, Abɔde is presented as a classified military dossier — typewriter type, redacted documents, field reports. Kwame's health is his body, not a bar: he breathes heavier, limps, and the world remembers what he did. Zombies look like neighbors; the horror is recognition, not creature design.",
    "highlights": [
      "Dual-track timeline: Kwame's journey and Ama's unseen story, converging on a reunion that reframes the game",
      "Military-dossier presentation — field reports, stamps, capability assessment forms, an annotated operational map of Ghana",
      "Health as a physical state, and silence as a designed element after every encounter",
      "Audio rooted in Ghana: highlife decays into something haunted as the world falls apart"
    ],
    "shot": "/shots/abode.jpg"
  },
  {
    "slug": "gold-and-iron",
    "title": "Gold & Iron",
    "label": "Gold & Iron",
    "kind": "game",
    "category": "game",
    "year": "2025",
    "status": "concept",
    "tagline": "Colonial Gold Coast. A warrior. A legacy.",
    "summary": "Three-part historical action-mythology saga on the colonial Gold Coast",
    "description": "Historical · action · mythology. He was betrayed, enslaved, and broken — and still came back with fire in his hands. A three-part saga on the colonial Gold Coast, where the power doesn't die with the man: Part One — The Warrior, Part Two — The Inheritance, Part Three — The Seed.",
    "role": "Solo game designer & developer",
    "client": "Self-initiated",
    "duration": "In design phase",
    "technologies": [
      "Game Design",
      "Narrative Design",
      "Level Design",
      "Historical Research",
      "Art Direction",
      "Audio Direction"
    ],
    "platform": [
      "PC / Console (TBD)"
    ],
    "live": "https://dna-playground.vercel.app/games/gold-and-iron",
    "links": [
      {
        "label": "Read the chronicle",
        "url": "https://dna-playground.vercel.app/games/gold-and-iron",
        "kind": "live"
      }
    ],
    "problem": "Colonial-era West African history is either absent from games or flattened into one-note villain roles. The Ashanti Confederacy, the coastal forts, and the slave trade deserve the weight of a real story told from the inside — complexity included.",
    "solution": "An illuminated-codex presentation of a three-part saga: Kofi's betrayal and the storming of a coastal fort; the inheritance passing to Abena and Elias in the New World, where ancestral power and colonial faith collide; and a third part seeded by both. Two visual languages — warm Ashanti gold against cold colonial iron — carry the whole story.",
    "highlights": [
      "Three-part structure — The Warrior, The Inheritance, The Seed — a saga across two continents",
      "Two visual languages as the narrative: organic Ashanti gold vs. ordered colonial iron",
      "Kente weave geometry as the UI language, from health bars to section borders",
      "Research-grounded worldbuilding — compound houses, the akrafena forge, Elmina and Cape Coast, and the moral complexity of the trade itself"
    ],
    "shot": "/shots/gold-and-iron.jpg"
  },
  {
    "slug": "game-ui-showcase",
    "title": "Game UI Showcase",
    "label": "Game UI",
    "kind": "game",
    "category": "game ui",
    "year": "2026",
    "status": "in-progress",
    "tagline": "Six style directions, nine interactive elements",
    "summary": "Every core game UI element re-implemented across six visual languages",
    "description": "A live UI design showcase: HUD stat bars, XP rings, skill hotbars, achievement toasts, floating damage numbers, and more — each rendered in six complete style directions, from Geometric Terminal and Intelligence Dossier to Illuminated Chronicle, Neon Void, Stone & Ember, and Pixel Art. The same data, six different systems.",
    "role": "Solo designer & developer",
    "client": "Self-initiated",
    "duration": "Ongoing showcase",
    "technologies": [
      "React",
      "TypeScript",
      "Framer Motion",
      "CSS",
      "UI Systems Design"
    ],
    "platform": [
      "Web"
    ],
    "live": "https://dna-playground.vercel.app/games/ui",
    "links": [
      {
        "label": "Explore UI elements",
        "url": "https://dna-playground.vercel.app/games/ui",
        "kind": "live"
      }
    ],
    "problem": "Game UI is usually designed after the art direction is locked, one style at a time — so a HUD never gets compared across candidates, and the wrong language survives because nothing else was ever built.",
    "solution": "Prototyped every core UI element in six full style directions at once, pixel art through neon void, so a game's interface language can be chosen from working systems rather than static mockups. Each element is interactive: cooldowns tick down, damage numbers float, achievements fire.",
    "highlights": [
      "Six complete style directions, each with its own fonts, palette, borders, and motion language",
      "Nine interactive elements — stat bars, XP rings, skill hotbars, achievement toasts, floating damage numbers, and more",
      "One data set, six renderers: the same element behaves identically while looking completely different"
    ],
    "shot": "/shots/game-ui.jpg"
  },
  {
    "slug": "gamehub-mobile",
    "title": "GameHub Mobile",
    "label": "GameHub Mobile",
    "kind": "game",
    "category": "game",
    "year": "2026",
    "status": "completed",
    "tagline": "A mobile-first web games portal",
    "summary": "Mobile-first portal for 400+ free-to-play games",
    "description": "A cyberpunk-themed, mobile-first games portal — Friv or Y8, rebuilt for phone browsers. Pulls 400+ free-to-play games from the FreeToGame API with real thumbnails, genre filters, search, and detail pages, with an offline mock fallback when the API is unreachable.",
    "role": "Solo developer",
    "client": "Self-initiated",
    "duration": "",
    "technologies": [
      "React",
      "TypeScript",
      "FreeToGame API",
      "CSS"
    ],
    "platform": [
      "Web (mobile-first)"
    ],
    "repo": "https://github.com/QuayeDNA/gamehub-mobile",
    "links": [],
    "problem": "Game portals are built for desktop first and buried in clutter; on a phone they're a wall of thumbnails with no way to filter 400+ titles down to something you actually want to play.",
    "solution": "A mobile-first portal with bottom navigation and touch gestures — genre filters, search, and real metadata from the FreeToGame API, styled in a cyberpunk neon so the portal itself has a personality.",
    "highlights": [
      "400+ free-to-play games with real thumbnails and metadata, no API key required",
      "Genre browsing and search tuned for thumb-driven mobile navigation",
      "Offline mock fallback and a CORS proxy fallback so the portal never hard-fails"
    ]
  }
]

export const WORK_STATUS: Record<string, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  concept: 'Concept',
}
