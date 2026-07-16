/**
  Rifshin Technologies | Core Application & Routing Logic
  Author: Antigravity AI
  Version: 1.0.0
*/

// =========================================================================
// 1. Data Stores (Services, Portfolio, Blog, Careers)
// =========================================================================

const SERVICES_DATA = [
  {
    id: "web-dev",
    name: "Website Development",
    icon: "bx-code-alt",
    tagline: "Corporate Portals & High-Conversion Marketing Sites",
    shortDesc: "Beautiful, lightning-fast marketing websites designed to convert visitors into clients, built with SEO and performance first.",
    overview: "At Rifshin Technologies, we build next-generation marketing and corporate websites that represent your brand globally. Our custom websites are engineered with search engine optimization, peak core web vitals, and accessibility at their core, ensuring that your international clients experience a premium, professional interaction from the first second.",
    benefits: [
      { title: "SEO-Optimized Architecture", desc: "Rank higher on Google and search engines with semantic markup and blazing-fast loading speeds." },
      { title: "Fully Responsive Layouts", desc: "Flawless rendering across ultra-wide monitors, laptops, tablets, and smartphones." },
      { title: "Robust CMS Integrations", desc: "Easy-to-use editor workspaces so your marketing team can update articles, landing pages, and news instantly." }
    ],
    techStack: ["Next.js", "React", "Vanilla CSS", "Tailwind CSS", "WordPress (Headless)", "Vercel"],
    process: [
      { step: "1. Brand Discovery", desc: "Aligning on styling guidelines, site navigation structure, and brand messaging targets." },
      { step: "2. High-Fidelity UI/UX", desc: "Interactive Figma prototyping to establish a premium look and user navigation flows." },
      { step: "3. Clean Coding", desc: "Transforming layouts into production-ready, ultra-optimized code with clean animations." },
      { step: "4. Global Deployment", desc: "Staging deployment, SEO audits, cross-browser compatibility checks, and production launch." }
    ],
    faqs: [
      { q: "Will my website be mobile friendly?", a: "Yes, absolutely. We use a mobile-first responsive grid system that adapts perfectly to all modern screens." },
      { q: "How long does a standard marketing website build take?", a: "A standard high-fidelity website takes between 4 to 8 weeks depending on layout complexity and asset readiness." }
    ]
  },
  {
    id: "custom-web-apps",
    name: "Custom Web Applications",
    icon: "bx-window-alt",
    tagline: "High-Performance Cloud Portals & SaaS Frameworks",
    shortDesc: "Scalable, feature-rich custom web apps that solve complex business challenges and support thousands of concurrent users.",
    overview: "We architect custom web applications that streamline complex business processes, secure proprietary operations, and enable global scaling. From multi-tenant SaaS dashboards to complex operations interfaces, we design architectures that handle data-intensive tasks cleanly and scale fluidly as your client base expands.",
    benefits: [
      { title: "Enterprise Reliability", desc: "Fault-tolerant systems utilizing load balancers, caching layers, and redundant databases." },
      { title: "Premium Security Protocols", desc: "Equipped with secure cookie management, CSRF prevention, rate limiters, and end-to-end data encryption." },
      { title: "Interactive Dashboards", desc: "Real-time charts, advanced tables, CSV exporting, and comprehensive data controls." }
    ],
    techStack: ["React", "Node.js", "Express.js", "PostgreSQL", "Docker", "AWS", "Socket.io"],
    process: [
      { step: "1. System Analysis", desc: "Mapping relational databases, structural components, access roles, and API requirements." },
      { step: "2. Architecture Design", desc: "Setting up database schemas, security layers, and interactive UI blueprints." },
      { step: "3. Full-Stack Dev", desc: "Coding responsive frontends coupled with secure backends, web sockets, and server routines." },
      { step: "4. Rigorous QA", desc: "Unit testing, system integration testing, performance stress tests, and server staging." }
    ],
    faqs: [
      { q: "Can you scale the server infrastructure as my company grows?", a: "Yes. We build using Docker containers and cloud infrastructure (like AWS and Google Cloud) to enable automated horizontal and vertical scaling." },
      { q: "Can my app run offline?", a: "We can design your application as a Progressive Web App (PWA) with client-side caching to support offline access for key workflows." }
    ]
  },
  {
    id: "mobile-apps",
    name: "Mobile App Development",
    icon: "bx-mobile-alt",
    tagline: "Cross-Platform iOS & Android Masterpieces",
    shortDesc: "Stunning mobile applications built using Flutter and React Native for unified codebases, premium responsiveness, and native speeds.",
    overview: "In a mobile-first world, we craft applications that users love to open. Our mobile engineers specialize in cross-platform development (React Native & Flutter) to deliver beautiful native experiences for both iOS and Android simultaneously, reducing project costs and timeline delays while maintaining high-end frame rates and responsive interfaces.",
    benefits: [
      { title: "Unified Codebase", desc: "Deploy to Apple App Store and Google Play Store with a single, highly maintainable codebase." },
      { title: "Native UI Feel", desc: "Subtle haptic feedbacks, smooth screen-to-screen animations, and high-performance native rendering." },
      { title: "Offline Synchronization", desc: "Seamless database synchronization when users reconnect to the network." }
    ],
    techStack: ["Flutter", "React Native", "Firebase", "Node.js", "SQLite", "App Store Connect", "Play Console"],
    process: [
      { step: "1. App Logic Mapping", desc: "Defining user journey maps, screen transitions, and essential API links." },
      { step: "2. Visual Layouts", desc: "UI design emphasizing thumb-friendly actions, crisp typography, and dark-mode defaults." },
      { step: "3. Hybrid Coding", desc: "Implementing screens, local databases, device sensor integrations, and backend push handlers." },
      { step: "4. Store Audits & Launch", desc: "Running test sessions on TestFlight and Google Play Console, verifying guidelines, and store publication." }
    ],
    faqs: [
      { q: "Do you publish our app to the stores?", a: "Yes, we handle the entire deployment and publishing process on App Store Connect and Google Play Store, managing metadata, screenshots, and guidelines compliance." },
      { q: "Will the app work offline?", a: "Yes. We implement local SQLite/Realm data caching so that the app starts up and displays critical data even in offline situations." }
    ]
  },
  {
    id: "ui-ux",
    name: "UI/UX Design",
    icon: "bx-palette",
    tagline: "Interactive Prototyping & Intuitive User Experiences",
    shortDesc: "User-centric interface layouts, wireframes, style assets, and high-fidelity interactive prototypes designed to delight.",
    overview: "Every successful system starts with elegant, intentional design. Our UI/UX team focuses on cognitive ergonomics, user psychology, and premium brand aesthetics. We produce highly detailed interactive prototypes, brand asset kits, and detailed design specs that make engineering smooth and ensure user onboarding friction is zero.",
    benefits: [
      { title: "Interactive Figma Prototypes", desc: "Clickable visual mockups that allow you to click, scroll, and test transitions before writing code." },
      { title: "Modern Design Assets", desc: "Bespoke icons, responsive design grids, high-end color systems, and modern font pairings." },
      { title: "User Persona Research", desc: "Aesthetic directions backed by targeted user research, usability reports, and client interviews." }
    ],
    techStack: ["Figma", "Adobe Creative Suite", "Spline (3D)", "Framer"],
    process: [
      { step: "1. User Research", desc: "Understanding the ideal target audience, competitor analysis, and creating system layout maps." },
      { step: "2. Wireframing", desc: "Assembling low-fidelity skeletons to test navigation simplicity and core layout logic." },
      { step: "3. Visual Design System", desc: "Defining color tokens, typography scales, glassmorphism layers, and button guidelines." },
      { step: "4. Clickable Prototypes", desc: "Linking screens to construct a clickable visual application demo ready for validation." }
    ],
    faqs: [
      { q: "Can we hire you for UI/UX design only?", a: "Yes, absolutely. We regularly deliver fully documented Figma design systems and production-ready visual specs to external development teams." },
      { q: "Do you support responsive designs for tablet and mobile?", a: "Yes. All design layouts are delivered with specific responsive adaptations for desktop, tablet, and mobile devices." }
    ]
  },
  {
    id: "e-commerce",
    name: "E-commerce Solutions",
    icon: "bx-shopping-bag",
    tagline: "High-Volume Checkout Architectures & Headless Commerce",
    shortDesc: "Scalable online stores, custom shopping carts, secure international payment gateways, and backend inventory linkages.",
    overview: "We develop high-performance e-commerce experiences that increase average order values and minimize shopping cart abandonment. Whether you need a headless Shopify setup, a custom commerce engine, or a marketplace database, we integrate international credit cards, mobile wallets, and localized tax systems seamlessly.",
    benefits: [
      { title: "One-Click Checkout", desc: "Ultra-optimized, step-free checkout routes integrated with Apple Pay, Google Pay, and Stripe." },
      { title: "Inventory & CRM Sync", desc: "Automated warehouse, tracking, inventory level, and customer profile updates." },
      { title: "Global Scaling", desc: "Support for multi-currency processing, dynamic local tax integrations, and multi-language portals." }
    ],
    techStack: ["Shopify Plus", "React", "Next.js", "Laravel", "MySQL", "Stripe API", "Algolia Search"],
    process: [
      { step: "1. Store Mapping", desc: "Structuring product taxonomies, search parameters, checkout paths, and fulfillment linkages." },
      { step: "2. Checkout UX Optimization", desc: "Eliminating design friction in the billing, payment, and coupon workflows." },
      { step: "3. Commerce Coding", desc: "Building the custom store interface and syncing products, payment gateways, and webhooks." },
      { step: "4. Load Testing & Launch", desc: "Verifying secure SSL layers, stress testing simultaneous checkouts, and publishing the live store." }
    ],
    faqs: [
      { q: "Which payment processors do you support?", a: "We integrate Stripe, PayPal, Adyen, Apple Pay, Google Pay, and localized bank integrations depending on your target markets." },
      { q: "Can your system manage thousands of daily products?", a: "Yes. Our databases are indexed and cache-optimized, supported by search index solutions like Algolia, to deliver fast searches over huge catalogs." }
    ]
  },
  {
    id: "saas-dev",
    name: "SaaS Development",
    icon: "bx-cloud-lightning",
    tagline: "Multi-Tenant Platforms & Automated Billing Engines",
    shortDesc: "End-to-end design, development, and scaling of software-as-a-service (SaaS) applications with clean subscriber routing.",
    overview: "Turn your unique software ideas into high-margin revenue streams. We build secure, multi-tenant SaaS structures equipped with modern workspace management, tiered plan controllers, automated Stripe subscription billing, and rich usage analytics dashboards.",
    benefits: [
      { title: "Multi-Tenant Isolation", desc: "Safeguard data with secure workspace partitioning, unique tenant keys, and robust API boundaries." },
      { title: "Automated Billing & Plans", desc: "Integrate recurring subscriptions, metered usage plans, invoices, and self-service billing portals." },
      { title: "Admin Management Panels", desc: "Deep analytics tracking subscriber signups, monthly recurring revenue (MRR), and feature utilization." }
    ],
    techStack: ["Next.js", "Node.js", "Supabase", "Prisma", "Stripe Billing", "Tailwind CSS", "Redis"],
    process: [
      { step: "1. SaaS Planning", desc: "Defining user roles, team workspaces, plan tiers, limits, and database partitioning structures." },
      { step: "2. Tenant Core Engine", desc: "Building tenant middlewares, auth states, database queries, and secure API routing." },
      { step: "3. Stripe & Features Sync", desc: "Coding subscription checkouts, invoice webhooks, dynamic dashboard tools, and settings panels." },
      { step: "4. Staged Launch", desc: "Deploying beta testers, validating billing actions, and launching public SaaS signups." }
    ],
    faqs: [
      { q: "How do you secure tenant data in a shared database?", a: "We implement Row-Level Security (RLS) policies at the database engine level (e.g. PostgreSQL) to guarantee that tenants can only read and write data belonging to their workspace ID." },
      { q: "Can we support monthly and annual subscription plans?", a: "Yes. The billing engine is designed to support custom monthly, annual, lifetime, or usage-based billing models." }
    ]
  },
  {
    id: "api-integration",
    name: "API Development & Integration",
    icon: "bx-git-pull-request",
    tagline: "Secure, Fast, & Scalable Backend Data Bridges",
    shortDesc: "Custom RESTful & GraphQL API creation, documentation, and seamless integration of third-party business services.",
    overview: "Connect your enterprise tools, automate business data sharing, and feed data to multiple apps smoothly. We develop high-speed REST and GraphQL APIs using strict security policies, detailed documentation, and low-latency databases, making integration simple for internally and externally authorized teams.",
    benefits: [
      { title: "High-Performance Endpoints", desc: "Cached endpoints using Redis memory layers to deliver responses in under 50ms." },
      { title: "Comprehensive Documentation", desc: "Clean, interactive Swagger/Postman portals allowing engineering teams to test endpoints immediately." },
      { title: "Strict Access Credentials", desc: "Secure OAuth2 tokens, rate limiters, IP boundaries, and SSL certificates." }
    ],
    techStack: ["Node.js", "Express.js", "Django REST Framework", "GraphQL", "Redis", "Swagger", "Postman"],
    process: [
      { step: "1. Schema Design", desc: "Mapping data resources, relations, HTTP methods, authorization protocols, and response payloads." },
      { step: "2. API Development", desc: "Coding controller logic, integrating databases, adding cache routines, and implementing security controls." },
      { step: "3. Documentation Creation", desc: "Generating interactive Swagger portals and integration test guides." },
      { step: "4. Deployment & Testing", desc: "Deploying to production, running security audit suites, and load testing query rates." }
    ],
    faqs: [
      { q: "Do you supply SDKs for our custom API?", a: "Yes. We can generate TypeScript, Python, or Go SDK clients to help external engineers interact with your API endpoints." },
      { q: "How do you prevent API abuse?", a: "We integrate strict rate limiters, API key validations, and web application firewalls (WAF) to isolate and block malicious traffic." }
    ]
  },
  {
    id: "erp-crm",
    name: "ERP/CRM Systems",
    icon: "bx-data",
    tagline: "Automated Enterprise Workflows & Centralized Operations",
    shortDesc: "Custom enterprise resource planning and customer relationship managers that automate operations and unify records.",
    overview: "Unify isolated software silos. We build tailored ERP and CRM frameworks that align with your custom business workflows, combining inventory control, customer pipelines, HR management, invoicing, and reporting systems in a single cloud dashboard.",
    benefits: [
      { title: "Operational Cohesion", desc: "Eliminate manual data entries by unifying finance, inventory, client, and support departments." },
      { title: "Data-Driven Reports", desc: "Generate exportable PDF reports, automated email digests, and real-time operations dashboards." },
      { title: "Role-Based Access Control", desc: "Manage detailed database access boundaries for personnel, managers, and executives." }
    ],
    techStack: ["Python", "Django", "PostgreSQL", "React", "Docker", "AWS S3", "Celery Task Queue"],
    process: [
      { step: "1. Operations Analysis", desc: "Documenting company processes, database fields, manual reports, and operational bottlenecks." },
      { step: "2. Workspace Blueprinting", desc: "Designing user dashboards, inventory logs, pipeline flows, and notification templates." },
      { step: "3. Database & Dev Core", desc: "Constructing scalable database relations, automation tasks, and custom admin views." },
      { step: "4. Staff Integration & Launch", desc: "Running training sandboxes, migrating legacy data, and pushing live ERP systems." }
    ],
    faqs: [
      { q: "Can you migrate data from our old Salesforce or Excel files?", a: "Yes. We design custom ETL (Extract, Transform, Load) pipelines to scrub, validate, and migrate your legacy files safely into the new system." },
      { q: "Can we access the ERP/CRM on tablets while in the field?", a: "Absolutely. Our design is 100% responsive, optimized for field engineers using iPads or mobile phones on the go." }
    ]
  },
  {
    id: "ai-integration",
    name: "AI Integration",
    icon: "bx-chip",
    tagline: "Large Language Models & Smart Automation Interfaces",
    shortDesc: "Embed advanced artificial intelligence, LLM connections, smart support agents, and NLP data pipelines into your application.",
    overview: "Elevate your application's capability with custom AI modules. We integrate OpenAI, Anthropic, and custom machine learning pipelines to automate support channels, classify unstructured data, provide smart search capabilities, and generate automated content summaries.",
    benefits: [
      { title: "Interactive Chat Agents", desc: "Deploy smart support chatbots that crawl your documentation databases and answer users contextually." },
      { title: "Automated Data Processing", desc: "Automate user review analysis, support ticket classification, and document summarization." },
      { title: "Semantic Document Search", desc: "Integrate vector databases to search for items based on conceptual meaning rather than exact keywords." }
    ],
    techStack: ["Python", "LangChain", "OpenAI API", "Pinecone (Vector DB)", "FastAPI", "TensorFlow"],
    process: [
      { step: "1. AI Feasibility Study", desc: "Evaluating LLM costs, response times, model selections, and security boundaries." },
      { step: "2. Prompt Engineering", desc: "Configuring model system messages, setting up semantic datasets, and vectorizing files." },
      { step: "3. Middleware Programming", desc: "Connecting model integrations to your database tables, chat components, and dashboards." },
      { step: "4. Token & Cost Optimization", desc: "Implementing chat-history limiters and query caches to minimize model consumption costs." }
    ],
    faqs: [
      { q: "How do you control AI API consumption costs?", a: "We use caching systems, limit context window lengths, enforce user request limits, and route simple questions to cheaper models (like GPT-4o-mini)." },
      { q: "Is our client data safe when using external AI APIs?", a: "Yes. We configure model pipelines to operate via API contracts that explicitly prevent OpenAI or Anthropic from utilizing your data to train public models." }
    ]
  },
  {
    id: "maintenance",
    name: "Website Maintenance & Support",
    icon: "bx-wrench",
    tagline: "Proactive Security Patches, Backups, & Audits",
    shortDesc: "Continuous application maintenance, weekly server backups, security audits, database cleanups, and visual updates.",
    overview: "Keep your application secure, healthy, and fast. We provide monthly software maintenance agreements covering framework dependency upgrades, hourly backup protocols, database health optimization, malware scans, and dedicated content updates.",
    benefits: [
      { title: "Weekly Security Audits", desc: "Proactive dependency updates, SSL checks, and firewall logs reviews." },
      { title: "Daily Cloud Backups", desc: "Automated, isolated database backups allowing immediate rollback recovery in emergency situations." },
      { title: "Dedicated Support Ticket SLA", desc: "Guaranteed development support response within 12 hours for critical incidents." }
    ],
    techStack: ["Docker", "Git & GitHub Actions", "Sentry", "New Relic", "AWS Backups", "Linux Servers"],
    process: [
      { step: "1. Performance Auditing", desc: "Setting up speed trackers, error catchers (Sentry), and log collectors." },
      { step: "2. Automation Configuration", desc: "Configuring daily offsite database backups and server resource alerts." },
      { step: "3. Routine Maintenance Cycles", desc: "Applying security patches, verifying database disk size, and optimizing tables." },
      { step: "4. Ongoing Ticket Audits", desc: "Addressing content edit tickets, code refinements, and performance updates." }
    ],
    faqs: [
      { q: "What is your support response SLA?", a: "For critical server-down issues, we provide a 2-hour SLA. For standard updates, we resolve requests within 24 to 48 hours." },
      { q: "Do you check for broken links and database errors?", a: "Yes. We set up automated web crawlers and Sentry error catchers to alert our team the moment a user encounters a broken link or database warning." }
    ]
  }
];

const PORTFOLIO_DATA = [
  {
    id: "nexus-saas",
    title: "Nexus Project Management",
    category: "saas",
    client: "Nexus LLC (USA)",
    results: "+240% User Collaboration Speed",
    tech: ["Next.js", "Supabase", "Tailwind CSS", "Redis"],
    desc: "A premium project management dashboard built for remote design teams, featuring drag-and-drop workflow interfaces, real-time comment synchronization, and automated workspace invoicing.",
    longDesc: "Nexus LLC approached us to build a lightning-fast collaboration tool to compete with Trello and Monday. We designed a clean, dark-first user experience that incorporates drag-and-drop kanban boards, real-time Slack-like comments via WebSockets, and complex billing schedules. The client reported a massive increase in team activity and subscriber conversions in the first quarter post-launch.",
    image: "./portfolio_nexus.png"
  },
  {
    id: "apex-commerce",
    title: "Apex Apparel Storefront",
    category: "ecommerce",
    client: "Apex Group (UK)",
    results: "+45% Checkout Conversion Rate",
    tech: ["React", "Shopify Headless", "Stripe API", "Node.js"],
    desc: "A high-performance, headless e-commerce store built to showcase apparel collections with instant search indexing and seamless checkout integrations.",
    longDesc: "Apex Apparel needed an e-commerce platform that loaded instantly and offered a customized layout that shopify templates couldn't achieve. We developed a headless Next.js frontend linked to Shopify's backend API, using Stripe to manage multi-currency checkouts. The resulting website achieves sub-second page loads and has driven a significant uplift in sales.",
    image: "./portfolio_apex.png"
  },
  {
    id: "fitpulse-app",
    title: "FitPulse Mobile Coach",
    category: "mobile",
    client: "FitPulse AB (Sweden)",
    results: "1.2M App Store Downloads",
    tech: ["Flutter", "Firebase", "Node.js", "MongoDB"],
    desc: "An elegant, feature-rich fitness companion application providing custom workout programs, smart sensor analytics, and social community feeds.",
    longDesc: "FitPulse wanted to launch a global fitness application to support their new wearables. We engineered a cross-platform mobile application using Flutter, featuring local offline databases, animated step-by-step training guides, and an AI chat coach. The app is featured on the iOS App Store and is rated 4.8 stars by users.",
    image: "./portfolio_fitpulse.png"
  },
  {
    id: "mediconnect-portal",
    title: "MediConnect Patient Platform",
    category: "custom-apps",
    client: "MediConnect Inc. (Germany)",
    results: "100% HIPAA/GDPR Compliance",
    tech: ["React", "Django REST", "PostgreSQL", "Docker"],
    desc: "A secure patient management portal allowing remote consult scheduling, encrypted file sharing, and prescription updates.",
    longDesc: "MediConnect needed a custom EHR portal to coordinate consultations between patients and specialists. We built a secure dashboard adhering to strict GDPR and HIPAA requirements, utilizing end-to-end PDF prescription encryption and custom calendar integrations. Staff scheduling errors dropped to zero in the first month.",
    image: "./portfolio_mediconnect.png"
  },
  {
    id: "fintech-api",
    title: "FinSafe Ledger API",
    category: "custom-apps",
    client: "FinSafe Tech (Singapore)",
    results: "99.999% Service Uptime",
    tech: ["Go", "GraphQL", "PostgreSQL", "AWS ECS"],
    desc: "A high-speed ledger API handling secure international payment validation, real-time exchange rates, and transaction logging.",
    longDesc: "FinSafe requested a high-performance accounting ledger API to coordinate operations between payment terminals. We developed a lightweight API in Go, running on AWS ECS Docker containers, utilizing Redis clusters to support huge query volumes with zero performance lag.",
    image: "./portfolio_finsafe.png"
  }
];

const BLOG_DATA = [
  {
    id: "modern-saas-architecture",
    title: "Architecting a Modern SaaS Application in 2026",
    category: "Tech Stack",
    date: "June 28, 2026",
    author: "Rifshin Tech Lead",
    authorImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    excerpt: "Discover the exact technology stack, server layouts, database choices, and caching layers to scale your next SaaS platform to millions of page views.",
    content: "Building a SaaS application in 2026 requires more than just launching an API. It demands strict database row isolation, sub-50ms data load times, global edge routing, and simple subscription management. In this comprehensive guide, we explore why combining Next.js Server Components with Supabase RLS and Stripe webhooks has become the industry standard for high-growth software startups looking to minimize overhead and scale fast...",
    image: "images/blog_saas.png"
  },
  {
    id: "headless-commerce-conversion",
    title: "Why Headless Commerce is Boosting Checkouts by 40%",
    category: "E-Commerce",
    date: "May 14, 2026",
    author: "UI/UX Director",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    excerpt: "Slow mobile loads destroy checkouts. Learn how splitting your presentation layout from the commerce engine increases conversion rates.",
    content: "Page load latency is the single biggest conversion killer for modern online storefronts. Standard shopping templates rely on heavy script bundles that delay interactive elements. By switching to a headless commerce architecture—separating the frontend layout using React/Vite from the backend catalog via APIs—brands deliver immediate page navigation. Here, we outline the exact performance optimizations we applied to Apex Apparel to achieve a 45% increase in purchase completions...",
    image: "images/blog_commerce.png"
  },
  {
    id: "ai-support-integration",
    title: "Integrating LLM Support Agents Without Burning Tokens",
    category: "AI Integration",
    date: "April 09, 2026",
    author: "AI Specialist",
    authorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    excerpt: "A practical guide to implementing support chatbots using vector databases, RAG systems, and cost-controlled API setups.",
    content: "AI support chatbots can address up to 70% of standard customer tickets, but misconfigured prompts and retrieval paths can lead to massive API bills. In this article, we demonstrate how to set up Retrieval-Augmented Generation (RAG) using Pinecone and LangChain. We show how to cache popular replies inside Redis and restrict context token lengths to reduce monthly LLM API consumption by up to 60% while maintaining accurate support responses...",
    image: "images/blog_ai.png"
  }
];

const CAREERS_DATA = [
  {
    id: "senior-frontend",
    title: "Senior Frontend Engineer (React/Next.js)",
    type: "Full-Time",
    location: "Remote (Global)",
    experience: "5+ Years",
    desc: "We are seeking a talented Senior Frontend Developer with an eye for exceptional UI design, smooth animations, and top-tier core web vitals optimization.",
    requirements: [
      "Expert knowledge of React, Next.js, and TypeScript.",
      "Experience writing custom CSS design systems, animations, and keyframes.",
      "Track record of achieving 95+ lighthouse scores on large web systems.",
      "Strong communication skills for collaborating with global clients."
    ],
    benefits: [
      "Competitive salary paid in USD/EUR.",
      "100% remote workspace with flexible working hours.",
      "Annual learning stipend ($1,500 USD) for courses and events.",
      "Co-working space allowance & modern hardware upgrades."
    ]
  },
  {
    id: "fullstack-node",
    title: "Full-Stack Node.js Developer",
    type: "Full-Time",
    location: "Remote (GMT-3 to GMT+6)",
    experience: "3+ Years",
    desc: "Join our core backend team to architect secure REST/GraphQL APIs, manage PostgreSQL tables, and scale cloud apps on AWS.",
    requirements: [
      "Strong experience with Node.js, Express, and databases (PostgreSQL/MongoDB).",
      "Deep understanding of authentication flows, security protocols, and session cookies.",
      "Experience setting up CI/CD pipelines and Docker containers.",
      "Familiarity with serverless runtimes and Redis caching."
    ],
    benefits: [
      "Performance-based bonuses paid twice a year.",
      "Comprehensive medical coverage allowance.",
      "Unlimited paid time off (PTO) policy.",
      "Company retreats in premium resort locations."
    ]
  },
  {
    id: "lead-uiux-designer",
    title: "Lead UI/UX Designer",
    type: "Full-Time",
    location: "Remote (Global)",
    experience: "4+ Years",
    desc: "We are looking for a design visionary who can craft Stripe-level visual components, interactive wireframes, and modern branding systems.",
    requirements: [
      "Stunning portfolio showcasing modern SaaS layouts, dark modes, and animations.",
      "Mastery of Figma, interactive prototyping, and component variables.",
      "Experience organizing user research workshops and usability testing sessions.",
      "Familiarity with basic HTML/CSS layouts to align with developers."
    ],
    benefits: [
      "Competitive base salary plus design project bonuses.",
      "Work directly with exciting international startups.",
      "Paid subscriptions to top design utilities (Figma, Spline, Adobe).",
      "Flexible schedule with mandatory core overlap hours."
    ]
  }
];

// =========================================================================
// 2. Client-Side Router System
// =========================================================================

const routes = {
  home: homeView,
  about: aboutView,
  services: servicesHubView,
  portfolio: portfolioView,
  pricing: pricingView,
  blog: blogView,
  careers: careersView,
  contact: contactView,
  privacy: privacyView,
  terms: termsView,
  cookies: cookiesView,
  sitemap: sitemapView,
  faq: faqView
};

function updateSlidingPill(targetLink = null) {
  const slidingPill = document.getElementById("nav-sliding-pill");
  const activeLink = document.querySelector(".nav-link.active");
  const navList = document.getElementById("nav-menu");
  
  if (!slidingPill || !navList || window.innerWidth <= 1200) {
    if (slidingPill) slidingPill.style.opacity = "0";
    return;
  }
  
  const link = targetLink || activeLink;
  
  if (link) {
    const ulRect = navList.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    
    // Calculate exact pixel offset from the padding-box left edge of the UL
    const ulStyle = window.getComputedStyle(navList);
    const padLeft = parseFloat(ulStyle.paddingLeft) || 0;
    const borderLeft = parseFloat(ulStyle.borderLeftWidth) || 0;
    
    const exactLeft = (linkRect.left - ulRect.left) - padLeft - borderLeft;
    
    slidingPill.style.width = `${linkRect.width}px`;
    slidingPill.style.left = `${exactLeft}px`;
    slidingPill.style.opacity = "1";
  } else {
    slidingPill.style.opacity = "0";
  }
}

// Ensure it recalculates when fonts finish loading to prevent misalignment
if (document.fonts) {
  document.fonts.ready.then(() => updateSlidingPill());
}
window.addEventListener("load", () => updateSlidingPill());

function router() {
  const contentOutlet = document.getElementById("app-content");
  let rawHash = window.location.hash.slice(1) || "home";
  
  // Dynamic Route Parsing (e.g. #services/web-dev or #blog/article-id)
  let routePath = rawHash;
  let routeParams = "";
  
  if (rawHash.includes("/")) {
    const parts = rawHash.split("/");
    routePath = parts[0];
    routeParams = parts[1];
  }
  
  // Transition Fade Effect
  contentOutlet.classList.add("view-enter");
  contentOutlet.classList.remove("view-enter-active");
  
  setTimeout(() => {
    // Render proper view function
    if (routePath === "services" && routeParams) {
      contentOutlet.innerHTML = serviceDetailView(routeParams);
    } else if (routePath === "portfolio" && routeParams) {
      contentOutlet.innerHTML = projectDetailView(routeParams);
    } else if (routes[routePath]) {
      contentOutlet.innerHTML = routes[routePath]();
    } else {
      contentOutlet.innerHTML = `<section class="section"><div class="container text-center"><h2>404 - Page Not Found</h2><p>The page you are looking for does not exist.</p><a href="#home" class="btn btn-primary" style="margin-top: 2rem;">Back to Home</a></div></section>`;
    }
    
    // Highlight Active Link
    document.querySelectorAll(".nav-link").forEach(link => {
      const href = link.getAttribute("href");
      if (href === `#${routePath}` || (routePath === "home" && href === "#home")) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // Update sliding pill position
    updateSlidingPill();

    // Initialize Interactive Event Listeners for the current view
    initViewListeners(routePath, routeParams);
    
    // Scroll window to top
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    // Animate enter
    contentOutlet.classList.remove("view-enter");
    contentOutlet.classList.add("view-enter-active");
    
    // Initialize icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, 100);
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", () => {
  router();
  initGlobalControls();
});

// Close Mobile Drawer on Link click
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    const navMenu = document.getElementById("nav-menu");
    if (navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
    }
  });
});

// =========================================================================
// 3. Views Template Generators
// =========================================================================

// --- HOME VIEW ---
function homeView() {
  // Render featured services (first 3)
  let servicesCardsHTML = SERVICES_DATA.slice(0, 3).map((s, idx) => `
    <div class="modern-service-card animate-slide-up" style="animation-delay: ${idx * 0.15}s">
      <i class="bx ${s.icon} modern-service-watermark"></i>
      <div class="modern-service-icon">
        <i class="bx ${s.icon}"></i>
      </div>
      <h4 class="modern-service-title">${s.name}</h4>
      <p class="modern-service-desc">${s.shortDesc}</p>
      <a href="#services/${s.id}" class="modern-service-link">
        <span>Explore Service</span>
        <div class="modern-service-link-icon">
          <i class="bx bx-right-arrow-alt"></i>
        </div>
      </a>
    </div>
  `).join("");

  // Render featured projects (first 3)
  let projectsCardsHTML = PORTFOLIO_DATA.slice(0, 3).map((p, idx) => `
    <div class="liquid-portfolio-card animate-slide-up" style="animation-delay: ${(idx % 3) * 0.15}s" data-cat="${p.category}" onclick="window.location.hash = 'portfolio/${p.id}'">
      <!-- Full-bleed background image -->
      <img src="${p.image}" class="liquid-portfolio-image" alt="${p.title}" loading="lazy">
      
      <!-- Gradient overlay -->
      <div class="liquid-portfolio-overlay-gradient"></div>

      <!-- Result Badge at Top -->
      <div class="liquid-result-badge">
        <span class="pulse-dot"></span>
        ${p.results}
      </div>

      <!-- Glass Content Panel at Bottom -->
      <div class="liquid-content-panel">
        <span class="portfolio-cat">${p.category}</span>
        <h3>${p.title}</h3>
        <div class="desc-container">
          <p>${p.desc}</p>
          <button class="liquid-btn">
            View Case Study <i class="bx bx-right-arrow-alt" style="font-size: 1.2rem; margin-left: 4px;"></i>
          </button>
        </div>
      </div>
    </div>
  `).join("");

  return `
    <!-- Hero Section -->
    <section class="section hero-sec">
      <div class="hero-overlay"></div>
      
      <div class="hero-slider-container">
        <div class="hero-slider-track" id="hero-slider-track">
          
          <!-- Slide 1: Premium Software -->
          <div class="hero-slide">
            <div class="container hero-layout">
              <div class="hero-content">
                <span class="section-tag">Empowering Digital Evolution</span>
                <h1>Build <span class="text-gradient">Premium Software</span> with Global Standards</h1>
                <p>We design and engineer state-of-the-art web applications, mobile apps, UI/UX systems, and custom integrations for leading international startups and scaling enterprises.</p>
                <div class="hero-ctas">
                  <a href="#contact" class="btn btn-primary">Get a Free Quote <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i></a>
                  <a href="#about" class="btn btn-secondary">Explore Our Approach</a>
                </div>
              </div>
              <div class="hero-graphic" id="interactive-hero-graphic">
                <!-- Multi-blob background -->
                <div class="glowing-blob blob-blue"></div>
                <div class="glowing-blob blob-purple"></div>
                <div class="glowing-blob blob-cyan"></div>
                <div class="glowing-blob cursor-follower" id="blob-follower"></div>

                <!-- Glass Card -->
                <div class="uptime-glass-card" id="uptime-tilt-card">
                  <!-- Glass glare overlay -->
                  <div class="card-glare"></div>

                  <!-- Card Header -->
                  <div class="card-header-pulse">
                    <span class="live-dot-pulse"></span>
                    <span class="live-text">OPERATIONAL</span>
                  </div>

                  <!-- Main Stat -->
                  <div class="uptime-main-stat">
                    <span class="uptime-number">99.9%</span>
                    <span class="uptime-label">Uptime Guaranteed</span>
                  </div>

                  <!-- SVG Tech Line Chart -->
                  <div class="uptime-chart-container">
                    <svg class="uptime-svg-chart" viewBox="0 0 240 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <!-- Grid lines -->
                      <line x1="0" y1="10" x2="240" y2="10" stroke="rgba(255,255,255,0.05)" stroke-dasharray="2 2" />
                      <line x1="0" y1="30" x2="240" y2="30" stroke="rgba(255,255,255,0.05)" stroke-dasharray="2 2" />
                      <line x1="0" y1="50" x2="240" y2="50" stroke="rgba(255,255,255,0.05)" stroke-dasharray="2 2" />
                      
                      <!-- Glow Path -->
                      <path d="M 0 35 Q 30 25 60 30 T 120 20 T 180 30 T 240 15" stroke="rgba(99, 102, 241, 0.4)" stroke-width="4" stroke-linecap="round" class="chart-glow-line" />
                      
                      <!-- Main Path -->
                      <path d="M 0 35 Q 30 25 60 30 T 120 20 T 180 30 T 240 15" stroke="url(#chart-grad)" stroke-width="2" stroke-linecap="round" class="chart-main-line" />
                      
                      <!-- Area Fill -->
                      <path d="M 0 35 Q 30 25 60 30 T 120 20 T 180 30 T 240 15 L 240 60 L 0 60 Z" fill="url(#chart-area-grad)" class="chart-area-fill" />
                      
                      <!-- Pulsing point on final node -->
                      <circle cx="240" cy="15" r="4" fill="#10b981" class="chart-pulse-node" />
                      <circle cx="240" cy="15" r="8" fill="none" stroke="#10b981" stroke-width="1.5" class="chart-pulse-ring" />

                      <!-- Gradients -->
                      <defs>
                        <linearGradient id="chart-grad" x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stop-color="#6366f1" />
                          <stop offset="50%" stop-color="#3b82f6" />
                          <stop offset="100%" stop-color="#10b981" />
                        </linearGradient>
                        <linearGradient id="chart-area-grad" x1="0" y1="0" x2="0" y2="60" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.15" />
                          <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>

                  <!-- Footer Details -->
                  <div class="uptime-card-footer">
                    <span class="scale-label">SaaS / Web / Mobile App Scale</span>
                    <div class="metrics-grid">
                      <div class="metric-mini">
                        <span class="metric-val">30d</span>
                        <span class="metric-lbl">History</span>
                      </div>
                      <div class="metric-mini">
                        <span class="metric-val">100%</span>
                        <span class="metric-lbl">API</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Slide 2: Next-Gen AI Integration -->
          <div class="hero-slide">
            <div class="container hero-layout">
              <div class="hero-content">
                <span class="section-tag">Next-Gen Automation</span>
                <h1>Embed <span class="text-gradient">Intelligent AI</span> into Core Systems</h1>
                <p>Supercharge your operational capabilities with Large Language Model connections, context-aware cognitive agents, semantic database search, and automated data pipelines.</p>
                <div class="hero-ctas">
                  <a href="#services/ai-integration" class="btn btn-primary">Explore AI Services <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i></a>
                  <a href="#contact" class="btn btn-secondary">Request Consultation</a>
                </div>
              </div>
              <div class="hero-graphic" id="interactive-ai-graphic">
                <div class="glowing-blob blob-purple"></div>
                <div class="glowing-blob blob-cyan"></div>
                <div class="glowing-blob cursor-follower" id="ai-blob-follower"></div>
                <div class="neural-network-mockup glass-panel" id="ai-tilt-card">
                  <div class="card-glare"></div>
                  <div class="neural-header">
                    <i class="bx bx-chip"></i>
                    <span>LLM Connection Pipeline</span>
                  </div>
                  <div class="neural-nodes">
                    <div class="data-packet"></div>
                    <div class="n-node active" id="node-prompt"><i class="bx bx-terminal" style="margin-right: 6px; color: #a5b4fc;"></i> Prompt</div>
                    <div class="n-node active" id="node-vectordb"><i class="bx bx-server" style="margin-right: 6px; color: #60a5fa;"></i> Vector DB</div>
                    <div class="n-node active" id="node-llmapi"><i class="bx bx-bot" style="margin-right: 6px; color: #818cf8;"></i> LLM API</div>
                    <div class="n-node active" id="node-json"><i class="bx bx-code-alt" style="margin-right: 6px; color: #34d399;"></i> JSON</div>
                  </div>
                  <div class="neural-metrics">
                    <div class="n-metric">
                      <span class="m-title">Tokens/Sec</span>
                      <span class="m-val text-gradient" id="ai-tokens-val">120 t/s</span>
                    </div>
                    <div class="n-metric">
                      <span class="m-title">Accuracy</span>
                      <span class="m-val" style="color: #10b981;" id="ai-accuracy-val">99.4%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Slide 3: Cross-Platform Mobile Apps -->
          <div class="hero-slide">
            <div class="container hero-layout">
              <div class="hero-content">
                <span class="section-tag">Unified Mobile Solutions</span>
                <h1>Deploy <span class="text-gradient">Native Mobile</span> Masterpieces</h1>
                <p>We build beautiful cross-platform iOS & Android mobile applications using Flutter and React Native, delivering native performance and thumb-friendly responsive interfaces.</p>
                <div class="hero-ctas">
                  <a href="#services/mobile-apps" class="btn btn-primary">See App Portfolio <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i></a>
                  <a href="#contact" class="btn btn-secondary">Scope Mobile App</a>
                </div>
              </div>
              <div class="hero-graphic phone-graphic-container">
                <div class="glowing-blob blob-blue"></div>
                
                <!-- Floating 3D elements -->
                <div class="floating-element float-card glass-panel">
                  <i class="bx bx-credit-card" style="color: #3b82f6; font-size: 1.4rem;"></i>
                  <div style="text-align: left;">
                    <span style="font-size: 0.6rem; color: var(--text-muted); display: block; font-weight: 700; text-transform: uppercase;">Payment</span>
                    <strong style="font-size: 0.8rem; color: var(--text-main);">$1,450.00</strong>
                  </div>
                </div>
                
                <div class="floating-element float-badge glass-panel">
                  <span class="pulse-green-dot"></span>
                  <span style="font-size: 0.7rem; font-weight: 700; color: var(--text-main); white-space: nowrap;">12 New Signups</span>
                </div>

                <div class="phone-mockup-frame glass-panel">
                  <div class="phone-screen">
                    <div class="phone-header">
                      <span class="time">9:41</span>
                      <div class="icons">
                        <i class="bx bx-wifi"></i>
                        <i class="bx bx-battery"></i>
                      </div>
                    </div>
                    <div class="phone-body">
                      <div class="widget-balance">
                        <span class="label">Total Analytics Balance</span>
                        <span class="balance">$14,250.80</span>
                        <span class="trend"><i class="bx bx-trending-up"></i> +12.4% this week</span>
                      </div>
                      <div class="recent-list">
                        <span class="title">Active Clients</span>
                        <div class="client-row">
                          <div class="avatar">SC</div>
                          <div class="info">
                            <span class="name">Sarah Connor</span>
                            <span class="time">Active Now</span>
                          </div>
                        </div>
                        <div class="client-row">
                          <div class="avatar">ME</div>
                          <div class="info">
                            <span class="name">Marcus Evans</span>
                            <span class="time">2m ago</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      <!-- Hero Slider Dots -->
      <div class="hero-slider-dots" id="hero-slider-dots">
        <span class="hero-dot active" data-slide="0"></span>
        <span class="hero-dot" data-slide="1"></span>
        <span class="hero-dot" data-slide="2"></span>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="stats-section">
      <div class="container stats-grid">
        <div class="stat-card card-indigo">
          <div class="stat-icon-wrapper"><i class="bx bx-folder-open"></i></div>
          <h3 class="stat-counter" data-target="250" data-suffix="+">0+</h3>
          <p>Projects Completed</p>
        </div>
        <div class="stat-card card-green">
          <div class="stat-icon-wrapper"><i class="bx bx-user-check"></i></div>
          <h3 class="stat-counter" data-target="98" data-suffix="%">0%</h3>
          <p>Happy Clients</p>
        </div>
        <div class="stat-card card-cyan">
          <div class="stat-icon-wrapper"><i class="bx bx-globe"></i></div>
          <h3 class="stat-counter" data-target="24" data-suffix="+">0+</h3>
          <p>Countries Served</p>
        </div>
        <div class="stat-card card-purple">
          <div class="stat-icon-wrapper"><i class="bx bx-trophy"></i></div>
          <h3 class="stat-counter" data-target="15" data-suffix="+">0+</h3>
          <p>Industry Awards</p>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="section">
      <div class="container">
        <div class="section-title-wrapper">
          <span class="section-tag">Value Proposition</span>
          <h2 class="section-title">Why Global Brands Choose Us</h2>
          <p>We blend high-fidelity premium design aesthetics with strict database security, clean coding, and global communication standards.</p>
        </div>
        
        <div class="bento-why-grid">
          <!-- Card 1: Stripe-Level Security -->
          <div class="bento-why-card card-security glass-panel">
            <div class="bento-glow-bg"></div>
            <div class="why-graphic-wrapper">
              <div class="secure-db-mockup">
                <div class="db-header flex-between">
                  <span><i class="bx bx-shield-quarter"></i> Encrypted Core</span>
                  <span class="pulse-green-dot"></span>
                </div>
                <div class="db-body">
                  <div class="db-row active"><span class="db-indicator"></span><code>AES_256_GCM_ENCRYPT</code></div>
                  <div class="db-row active"><span class="db-indicator"></span><code>ROW_LEVEL_SECURITY</code></div>
                  <div class="db-row"><span class="db-indicator"></span><code>SESSION_GUARD_AUTH</code></div>
                </div>
                <div class="db-lock-icon"><i class="bx bxs-lock-alt"></i></div>
              </div>
            </div>
            <div class="why-card-text">
              <h4>Stripe-Level Security</h4>
              <p>Our code structures pass rigorous compliance audits. We utilize strict RLS database layers, encryption keys, and session guards.</p>
            </div>
          </div>

          <!-- Card 2: Vercel-Level Speeds -->
          <div class="bento-why-card card-speed glass-panel">
            <div class="bento-glow-bg"></div>
            <div class="why-graphic-wrapper">
              <div class="speed-gauge-mockup">
                <div class="gauge-circle">
                  <svg viewBox="0 0 100 100">
                    <defs>
                      <linearGradient id="speed-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="#3b82f6" />
                        <stop offset="100%" stop-color="#06b6d4" />
                      </linearGradient>
                    </defs>
                    <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.05)" stroke-width="6" fill="none"></circle>
                    <circle class="gauge-progress" cx="50" cy="50" r="42" stroke="url(#speed-grad)" stroke-width="6" stroke-dasharray="264" stroke-dashoffset="264" fill="none" stroke-linecap="round"></circle>
                  </svg>
                  <div class="gauge-text">
                    <span class="number">100</span>
                    <span class="lbl">Perf</span>
                  </div>
                </div>
                <div class="metrics-grid-mini">
                  <div class="metric-box"><span>LCP</span><strong>0.4s</strong></div>
                  <div class="metric-box"><span>FCP</span><strong>0.1s</strong></div>
                </div>
              </div>
            </div>
            <div class="why-card-text">
              <h4>Vercel-Level Speeds</h4>
              <p>We optimize compile size, leverage edge caching networks, and index databases for instantaneous response metrics.</p>
            </div>
          </div>

          <!-- Card 3: International Standards -->
          <div class="bento-why-card card-standards glass-panel">
            <div class="bento-glow-bg"></div>
            <div class="why-graphic-wrapper">
              <div class="pr-mockup">
                <div class="pr-header flex-between">
                  <span><i class="bx bx-git-pull-request"></i> PR #82 Approved</span>
                  <span class="pr-badge">Checked</span>
                </div>
                <div class="pr-checks">
                  <div class="pr-check"><i class="bx bx-check-circle"></i> <code>Lint compliance: 100%</code></div>
                  <div class="pr-check"><i class="bx bx-check-circle"></i> <code>E2E Integration Passed</code></div>
                  <div class="pr-check"><i class="bx bx-check-circle"></i> <code>Timezone overlap confirmed</code></div>
                </div>
              </div>
            </div>
            <div class="why-card-text">
              <h4>International Standards</h4>
              <p>Clear, responsive, documentation-centric developers who match your timezone overlaps and code review cycles.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Services -->
    <section class="section" style="position: relative; overflow: hidden; background: rgba(255, 255, 255, 0.01); border-top: 1px solid var(--border-color); padding: 6rem 0;">
      <!-- Decorative Background -->
      <div class="glowing-blob blob-purple" style="top: 20%; right: -10%; width: 400px; height: 400px; opacity: 0.15;"></div>
      <div class="glowing-blob blob-cyan" style="bottom: -10%; left: -10%; width: 500px; height: 500px; opacity: 0.15;"></div>
      
      <div class="container relative z-10">
        <div class="flex-between align-end" style="margin-bottom: 4rem; flex-wrap: wrap; gap: 2rem;">
          <div class="section-title-wrapper animate-slide-up" style="margin-bottom: 0; max-width: 600px; text-align: left;">
            <span class="section-tag">Core Offerings</span>
            <h2 class="section-title" style="font-size: 3rem; margin-bottom: 1rem;">Professional Software Services</h2>
            <p style="font-size: 1.1rem; color: var(--text-muted);">Explore the specialized engineering services we offer to help companies launch products and digitize workflows.</p>
          </div>
          <div class="animate-slide-up" style="animation-delay: 0.2s;">
            <a href="#services" class="btn btn-primary" style="padding: 1rem 2.5rem; border-radius: 30px;">
              View All 10 Services <i class="bx bx-right-arrow-alt" style="margin-left: 8px;"></i>
            </a>
          </div>
        </div>
        
        <div class="modern-services-grid">
          ${servicesCardsHTML}
        </div>
      </div>
    </section>

    <!-- Featured Portfolio -->
    <!-- Featured Portfolio -->
    <section class="section" style="padding: 6rem 0; position: relative;">
      <div class="glowing-blob blob-purple" style="top: 10%; right: 10%; width: 500px; height: 500px; opacity: 0.1;"></div>
      <div class="container relative z-10">
        <div class="flex-between align-end" style="margin-bottom: 4rem; flex-wrap: wrap; gap: 2rem;">
          <div class="section-title-wrapper animate-slide-up" style="margin-bottom: 0; max-width: 600px; text-align: left;">
            <span class="section-tag">Success Stories</span>
            <h2 class="section-title" style="font-size: 3rem; margin-bottom: 1rem;">Featured Engagements</h2>
            <p style="font-size: 1.1rem; color: var(--text-muted);">Discover how we helped global companies rebuild slow tools, launch new SaaS offerings, and scale online stores.</p>
          </div>
          <div class="animate-slide-up" style="animation-delay: 0.2s;">
            <a href="#portfolio" class="btn btn-secondary glass-btn" style="padding: 1rem 2.5rem; border-radius: 30px;">
              View All Case Studies <i class="bx bx-right-arrow-alt" style="margin-left: 8px;"></i>
            </a>
          </div>
        </div>
        
        <div class="grid-3" style="margin-bottom: 3rem;">
          ${projectsCardsHTML}
        </div>
      </div>
    </section>
    <section class="section testimonials-section">
      <div class="container">
        <div class="section-title-wrapper">
          <span class="section-tag">Testimonials</span>
          <h2 class="section-title">Trusted by Tech Leaders</h2>
        </div>
        
        <div class="testimonials-slider-card glass-panel" id="testimonials-slider-card">
          <div class="testimonials-slider-glow"></div>
          <div class="quote-icon-decor"><i class="bx bxs-quote-left"></i></div>
          <div class="testimonials-slider">
            <div class="testimonial-track" id="testimonial-track">
              <div class="testimonial-slide">
                <p class="testimonial-content">"Rifshin Technologies built our SaaS product from scratch. Their clean architecture and fast database structuring allowed us to scale to 50k users in 3 months without a single outage. Outstanding communication."</p>
                <div class="testimonial-user">
                  <div class="user-avatar-wrapper">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Sarah Connor" class="testimonial-user-img" loading="lazy">
                  </div>
                  <div class="testimonial-user-info">
                    <h5>Sarah Connor</h5>
                    <p>CTO, Nexus SaaS Solutions</p>
                  </div>
                </div>
              </div>
              
              <div class="testimonial-slide">
                <p class="testimonial-content">"Our checkout conversions spiked 45% after Rifshin Technologies transformed our old WordPress shop into a Headless Next.js storefront. Their attention to performance, SEO, and visual excellence is Stripe-level."</p>
                <div class="testimonial-user">
                  <div class="user-avatar-wrapper">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Marcus Evans" class="testimonial-user-img" loading="lazy">
                  </div>
                  <div class="testimonial-user-info">
                    <h5>Marcus Evans</h5>
                    <p>Operations Lead, Apex Apparel</p>
                  </div>
                </div>
              </div>

              <div class="testimonial-slide">
                <p class="testimonial-content">"The ledger API and secure Django gateways delivered by Rifshin Tech are incredibly robust. Our transaction processing speed doubled, and we achieved a flawless 99.999% SLA uptime."</p>
                <div class="testimonial-user">
                  <div class="user-avatar-wrapper">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" alt="Chen Wei" class="testimonial-user-img" loading="lazy">
                  </div>
                  <div class="testimonial-user-info">
                    <h5>Chen Wei</h5>
                    <p>CTO, FinSafe Tech</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="testimonials-nav">
              <button class="btn-icon" id="prev-testimonial"><i class="bx bx-chevron-left"></i></button>
              <button class="btn-icon" id="next-testimonial"><i class="bx bx-chevron-right"></i></button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Technology Stack Grid -->
    <section class="section">
      <div class="container">
        <div class="section-title-wrapper">
          <span class="section-tag">Our Technology Stack</span>
          <h2 class="section-title">Engineered Ecosystem</h2>
          <p>We work with state-of-the-art frameworks to deliver secure, responsive, and performance-optimized digital platforms.</p>
        </div>
        
        <div class="tech-grid">
          <div class="tech-card tech-brand-react"><div class="tech-card-glow"></div><i class="bx bxl-react"></i><span>React</span></div>
          <div class="tech-card tech-brand-node"><div class="tech-card-glow"></div><i class="bx bxl-nodejs"></i><span>Node.js</span></div>
          <div class="tech-card tech-brand-postgres"><div class="tech-card-glow"></div><i class="bx bxl-postgresql"></i><span>PostgreSQL</span></div>
          <div class="tech-card tech-brand-aws"><div class="tech-card-glow"></div><i class="bx bxl-aws"></i><span>AWS Cloud</span></div>
          <div class="tech-card tech-brand-flutter"><div class="tech-card-glow"></div><i class="bx bxl-flutter"></i><span>Flutter</span></div>
          <div class="tech-card tech-brand-docker"><div class="tech-card-glow"></div><i class="bx bxl-docker"></i><span>Docker</span></div>
          <div class="tech-card tech-brand-mongodb"><div class="tech-card-glow"></div><i class="bx bxl-mongodb"></i><span>MongoDB</span></div>
          <div class="tech-card tech-brand-git"><div class="tech-card-glow"></div><i class="bx bxl-git"></i><span>Git & GitHub</span></div>
          <div class="tech-card tech-brand-django"><div class="tech-card-glow"></div><i class="bx bxl-django"></i><span>Django</span></div>
          <div class="tech-card tech-brand-firebase"><div class="tech-card-glow"></div><i class="bx bxl-firebase"></i><span>Firebase</span></div>
          <div class="tech-card tech-brand-laravel"><div class="tech-card-glow"></div><i class="bx bxl-laravel"></i><span>Laravel</span></div>
          <div class="tech-card tech-brand-typescript"><div class="tech-card-glow"></div><i class="bx bxl-typescript"></i><span>TypeScript</span></div>
        </div>
      </div>
    </section>

    <!-- Contact CTA Section -->
    <section class="cta-section-card" id="cta-section-card">
      <div class="cta-glow-follower" id="cta-glow-follower"></div>
      <div class="container flex-column flex-center cta-card-inner">
        <h2>Ready to Launch Your Next Software Project?</h2>
        <p>Connect with our solutions engineers to scope your project. Get a complete execution plan and free cost estimation within 48 hours.</p>
        <div class="hero-ctas" style="margin-top: 1rem;">
          <a href="#contact" class="btn btn-primary" style="box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);">Book a Consultation</a>
          <a href="https://wa.me/8801700000000" target="_blank" class="btn btn-secondary" style="background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.15); color: var(--text-main);"><i class="bx bxl-whatsapp"></i> Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  `;
}

// --- ABOUT US VIEW ---
function aboutView() {
  return `
    <!-- About Hero with Floating Orbs & Glassmorphism -->
    <section class="section about-hero" style="position: relative; overflow: hidden; padding: 6rem 0; min-height: 80vh; display: flex; align-items: center;">
      <div class="glowing-blob blob-purple" style="top: -10%; left: 10%; width: 400px; height: 400px; opacity: 0.5;"></div>
      <div class="glowing-blob blob-cyan" style="bottom: 10%; right: -5%; width: 500px; height: 500px; opacity: 0.4;"></div>
      
      <div class="container relative z-10">
        <div class="grid-2 align-center gap-4">
          <div class="about-hero-text stagger-animate-group">
            <span class="section-tag animate-slide-up" style="animation-delay: 0.1s;">Who We Are</span>
            <h1 class="animate-slide-up" style="animation-delay: 0.2s; font-size: 3.5rem; line-height: 1.1; margin-bottom: 1.5rem;">
              Redefining <br> <span class="text-gradient" style="background-image: linear-gradient(135deg, #a855f7 0%, #3b82f6 100%);">Digital Excellence</span>
            </h1>
            <p class="animate-slide-up" style="animation-delay: 0.3s; font-size: 1.2rem; color: var(--text-muted); margin-bottom: 2rem;">
              We are a premier boutique software agency. We transform technical complexity into intuitive, high-performance digital experiences that empower global organizations to scale.
            </p>
            <div class="animate-slide-up" style="animation-delay: 0.4s;">
              <a href="#portfolio" class="btn btn-primary" style="margin-right: 1rem;">View Our Work</a>
              <a href="#contact" class="btn btn-secondary glass-btn">Let's Talk</a>
            </div>
          </div>
          
          <div class="about-hero-graphic animate-fade-in-scale" style="animation-delay: 0.3s; position: relative; perspective: 1000px;">
             <!-- Animated 3D Graphic -->
             <div class="floating-glass-card" style="position: relative; z-index: 2; padding: 2.5rem; border-radius: 24px; background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(20px); border: 1px solid rgba(255, 255, 255, 0.1); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); transform-style: preserve-3d; animation: float3D 6s ease-in-out infinite;">
               <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; border-radius: 24px; background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0)); pointer-events: none;"></div>
               <div class="flex-between" style="margin-bottom: 2rem;">
                 <div class="pulse-ring-wrapper">
                    <div class="pulse-ring-inner" style="width: 48px; height: 48px; border-radius: 50%; background: var(--color-primary); display: flex; align-items: center; justify-content: center; position: relative;">
                       <i class="bx bx-globe" style="color: #fff; font-size: 1.5rem; z-index: 2;"></i>
                       <span style="position: absolute; width: 100%; height: 100%; border-radius: 50%; background: var(--color-primary); animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite; opacity: 0.7;"></span>
                    </div>
                 </div>
                 <span class="badge" style="background: rgba(16, 185, 129, 0.1); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.2);">Global Reach</span>
               </div>
               <h3 style="font-size: 2rem; margin-bottom: 0.5rem;">50+ Countries</h3>
               <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">Our robust software solutions drive business growth across continents, maintaining strict SLA uptime and premium quality.</p>
               
               <div class="tech-stack-row" style="display: flex; gap: 0.75rem; margin-top: 2rem;">
                  <div class="tech-icon-glass"><i class="bx bxl-react"></i></div>
                  <div class="tech-icon-glass"><i class="bx bxl-nodejs"></i></div>
                  <div class="tech-icon-glass"><i class="bx bxl-aws"></i></div>
                  <div class="tech-icon-glass"><i class="bx bxl-postgresql"></i></div>
               </div>
             </div>
             
             <!-- Decorative elements behind the card -->
             <div style="position: absolute; top: -20px; right: -20px; width: 100px; height: 100px; background: var(--color-primary); filter: blur(50px); opacity: 0.5; z-index: 1;"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision with Hover Reveal -->
    <section class="section" style="background: var(--bg-surface); position: relative;">
      <div class="container">
        <div class="grid-2 gap-4">
          <div class="mission-card glass-panel hover-glow-effect animate-slide-up" style="padding: 4rem 3rem; animation-delay: 0.2s;">
            <div class="icon-wrapper" style="width: 70px; height: 70px; background: rgba(59, 130, 246, 0.1); border-radius: 20px; display: flex; align-items: center; justify-content: center; margin-bottom: 2rem; border: 1px solid rgba(59, 130, 246, 0.2); transition: all 0.3s ease;">
              <i class="bx bx-target-lock" style="font-size: 2.5rem; color: #3b82f6;"></i>
            </div>
            <h2 style="font-size: 2.2rem; margin-bottom: 1.5rem;">Our Mission</h2>
            <p style="font-size: 1.1rem; color: var(--text-muted); line-height: 1.7;">To empower startups and established enterprises globally by engineering premium, secure, and blazing-fast digital platforms. We eliminate technical friction so our clients can focus entirely on scaling their impact.</p>
          </div>
          
          <div class="vision-card glass-panel hover-glow-effect animate-slide-up" style="padding: 4rem 3rem; animation-delay: 0.4s;">
            <div class="icon-wrapper" style="width: 70px; height: 70px; background: rgba(168, 85, 247, 0.1); border-radius: 20px; display: flex; align-items: center; justify-content: center; margin-bottom: 2rem; border: 1px solid rgba(168, 85, 247, 0.2); transition: all 0.3s ease;">
              <i class="bx bx-compass" style="font-size: 2.5rem; color: #a855f7;"></i>
            </div>
            <h2 style="font-size: 2.2rem; margin-bottom: 1.5rem;">Our Vision</h2>
            <p style="font-size: 1.1rem; color: var(--text-muted); line-height: 1.7;">To be universally recognized as the premier boutique software partner. We aim to set the benchmark for modern software aesthetics, system security, and operational reliability in the digital age.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values - 3D Interactive Grid -->
    <section class="section" style="position: relative; overflow: hidden;">
      <div class="container">
        <div class="section-title-wrapper text-center animate-slide-up">
          <span class="section-tag">Guiding Principles</span>
          <h2 style="font-size: 3rem; margin-bottom: 1rem;">Core Values</h2>
          <p style="max-width: 600px; margin: 0 auto; color: var(--text-muted);">The unwavering standards that dictate every line of code we write and every design we craft.</p>
        </div>
        
        <div class="grid-3 gap-3" style="margin-top: 4rem;">
          <div class="value-card glass-panel hover-tilt animate-slide-up" style="animation-delay: 0.1s; position: relative; overflow: hidden;">
            <div class="card-bg-gradient" style="position: absolute; top: 0; left: 0; width: 100%; height: 4px; background: linear-gradient(90deg, #3b82f6, #60a5fa);"></div>
            <h1 style="font-size: 4rem; opacity: 0.05; position: absolute; right: 20px; top: 20px; font-weight: 800; pointer-events: none;">01</h1>
            <h4 style="font-size: 1.5rem; margin-bottom: 1rem; color: #fff;">Technical Integrity</h4>
            <p style="color: var(--text-muted); line-height: 1.6;">We write clean, documented code and perform thorough automated tests. We don't ship placeholders, avoid shortcuts, and ensure database structures are safe.</p>
          </div>
          
          <div class="value-card glass-panel hover-tilt animate-slide-up" style="animation-delay: 0.3s; position: relative; overflow: hidden;">
            <div class="card-bg-gradient" style="position: absolute; top: 0; left: 0; width: 100%; height: 4px; background: linear-gradient(90deg, #a855f7, #d8b4fe);"></div>
            <h1 style="font-size: 4rem; opacity: 0.05; position: absolute; right: 20px; top: 20px; font-weight: 800; pointer-events: none;">02</h1>
            <h4 style="font-size: 1.5rem; margin-bottom: 1rem; color: #fff;">Design Obsession</h4>
            <p style="color: var(--text-muted); line-height: 1.6;">Every interface we construct must look premium, polished, and modern. We emphasize typography, visual balance, smooth transition animations, and dark modes.</p>
          </div>
          
          <div class="value-card glass-panel hover-tilt animate-slide-up" style="animation-delay: 0.5s; position: relative; overflow: hidden;">
            <div class="card-bg-gradient" style="position: absolute; top: 0; left: 0; width: 100%; height: 4px; background: linear-gradient(90deg, #10b981, #34d399);"></div>
            <h1 style="font-size: 4rem; opacity: 0.05; position: absolute; right: 20px; top: 20px; font-weight: 800; pointer-events: none;">03</h1>
            <h4 style="font-size: 1.5rem; margin-bottom: 1rem; color: #fff;">Radical Honesty</h4>
            <p style="color: var(--text-muted); line-height: 1.6;">We keep communication direct and transparent. You have constant access to real-time project updates, GitHub logs, staging builds, and hourly scope tracking.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Leadership - Animated Profile Cards -->
    <section class="section" style="background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.02)); border-top: 1px solid var(--border-color);">
      <div class="container">
        <div class="section-title-wrapper text-center mb-4 animate-slide-up">
          <span class="section-tag">The Specialists</span>
          <h2 style="font-size: 3rem;">Leadership Team</h2>
        </div>
        
        <div style="margin-top: 3rem; display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: center;">
          <div class="profile-card group animate-slide-up" style="animation-delay: 0.1s; position: relative; width: calc(25% - 1.125rem); min-width: 250px;">
            <div class="profile-img-wrapper" style="overflow: hidden; border-radius: 24px; position: relative; margin-bottom: 1.5rem; aspect-ratio: 1/1;">
              <div class="overlay" style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); z-index: 1; opacity: 0.6; transition: opacity 0.3s ease;"></div>
              <img src="ceo.jpeg" alt="Md. Rahimul Islam Rifat" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s ease; filter: grayscale(20%);" class="profile-img">
              <div class="social-links" style="position: absolute; bottom: -50px; left: 0; right: 0; display: flex; justify-content: center; gap: 1rem; z-index: 2; transition: bottom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
                 <a href="mailto:riftdxb@gmail.com" class="social-icon" title="Email"><i class="bx bx-envelope"></i></a>
                 <a href="https://wa.me/8801521204485" target="_blank" rel="noopener" class="social-icon" title="WhatsApp"><i class="bx bxl-whatsapp"></i></a>
              </div>
            </div>
            <h3 style="font-size: 1.35rem; margin-bottom: 0.25rem;">Md. Rahimul Islam Rifat</h3>
            <p style="color: var(--color-primary); font-weight: 600; margin-bottom: 1rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px;">Founder & CEO</p>
            <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">Drives the company's vision, strategy, and client partnerships — ensuring every project delivers real business impact.</p>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 0.5rem;">
              <a href="mailto:riftdxb@gmail.com" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bx-envelope" style="color: var(--color-primary);"></i> riftdxb@gmail.com</a>
              <a href="https://wa.me/8801521204485" target="_blank" rel="noopener" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bxl-whatsapp" style="color: #25D366;"></i> +880 1521 204485</a>
            </div>
          </div>

          <div class="profile-card group animate-slide-up" style="animation-delay: 0.2s; position: relative; width: calc(25% - 1.125rem); min-width: 250px;">
            <div class="profile-img-wrapper" style="overflow: hidden; border-radius: 24px; position: relative; margin-bottom: 1.5rem; aspect-ratio: 1/1;">
              <div class="overlay" style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); z-index: 1; opacity: 0.6; transition: opacity 0.3s ease;"></div>
              <img src="h.jpeg" alt="Samiul Alam Himel" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s ease; filter: grayscale(20%);" class="profile-img">
              <div class="social-links" style="position: absolute; bottom: -50px; left: 0; right: 0; display: flex; justify-content: center; gap: 1rem; z-index: 2; transition: bottom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
                 <a href="mailto:alamhpl11@gmail.com" class="social-icon" title="Email"><i class="bx bx-envelope"></i></a>
                 <a href="https://wa.me/8801706636599" target="_blank" rel="noopener" class="social-icon" title="WhatsApp"><i class="bx bxl-whatsapp"></i></a>
              </div>
            </div>
            <h3 style="font-size: 1.35rem; margin-bottom: 0.25rem;">Samiul Alam Himel</h3>
            <p style="color: var(--color-primary); font-weight: 600; margin-bottom: 1rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px;">Project Manager & Team Lead</p>
            <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">Owns project planning and delivery end-to-end, leading the team and keeping every milestone on schedule and on scope.</p>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 0.5rem;">
              <a href="mailto:alamhpl11@gmail.com" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bx-envelope" style="color: var(--color-primary);"></i> alamhpl11@gmail.com</a>
              <a href="https://wa.me/8801706636599" target="_blank" rel="noopener" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bxl-whatsapp" style="color: #25D366;"></i> +880 1706 636599</a>
            </div>
          </div>

          <div class="profile-card group animate-slide-up" style="animation-delay: 0.3s; position: relative; width: calc(25% - 1.125rem); min-width: 250px;">
            <div class="profile-img-wrapper" style="overflow: hidden; border-radius: 24px; position: relative; margin-bottom: 1.5rem; aspect-ratio: 1/1;">
              <div class="overlay" style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); z-index: 1; opacity: 0.6; transition: opacity 0.3s ease;"></div>
              <img src="images/team/jubair-islam-daief.jpg" onerror="this.onerror=null;this.src='https://ui-avatars.com/api/?name=Jubair+Islam+Daief&size=400&background=1e293b&color=34d399&bold=true';" alt="Jubair Islam Daief" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s ease; filter: grayscale(20%);" class="profile-img">
              <div class="social-links" style="position: absolute; bottom: -50px; left: 0; right: 0; display: flex; justify-content: center; gap: 1rem; z-index: 2; transition: bottom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
                 <a href="mailto:daief20103948@gmail.com" class="social-icon" title="Email"><i class="bx bx-envelope"></i></a>
                 <a href="https://wa.me/8801924529986" target="_blank" rel="noopener" class="social-icon" title="WhatsApp"><i class="bx bxl-whatsapp"></i></a>
              </div>
            </div>
            <h3 style="font-size: 1.35rem; margin-bottom: 0.25rem;">Jubair Islam Daief</h3>
            <p style="color: var(--color-primary); font-weight: 600; margin-bottom: 1rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px;">Lead Developer — Web & Mobile</p>
            <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">Main developer behind our web and mobile applications, also managing the engineering team and technical direction.</p>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 0.5rem;">
              <a href="mailto:daief20103948@gmail.com" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bx-envelope" style="color: var(--color-primary);"></i> daief20103948@gmail.com</a>
              <a href="https://wa.me/8801924529986" target="_blank" rel="noopener" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bxl-whatsapp" style="color: #25D366;"></i> +880 1924 529986</a>
            </div>
          </div>

          <div class="profile-card group animate-slide-up" style="animation-delay: 0.4s; position: relative; width: calc(25% - 1.125rem); min-width: 250px;">
            <div class="profile-img-wrapper" style="overflow: hidden; border-radius: 24px; position: relative; margin-bottom: 1.5rem; aspect-ratio: 1/1;">
              <div class="overlay" style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); z-index: 1; opacity: 0.6; transition: opacity 0.3s ease;"></div>
              <img src="images/team/rabita-bhuiyan-oyshi.jpg" onerror="this.onerror=null;this.src='https://ui-avatars.com/api/?name=Rabita+Bhuiyan+Oyshi&size=400&background=1e293b&color=f472b6&bold=true';" alt="Rabita Bhuiyan Oyshi" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s ease; filter: grayscale(20%);" class="profile-img">
              <div class="social-links" style="position: absolute; bottom: -50px; left: 0; right: 0; display: flex; justify-content: center; gap: 1rem; z-index: 2; transition: bottom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
                 <a href="mailto:rabitabhuiyan38@gmail.com" class="social-icon" title="Email"><i class="bx bx-envelope"></i></a>
                 <a href="https://wa.me/8801971644093" target="_blank" rel="noopener" class="social-icon" title="WhatsApp"><i class="bx bxl-whatsapp"></i></a>
              </div>
            </div>
            <h3 style="font-size: 1.35rem; margin-bottom: 0.25rem;">Rabita Bhuiyan Oyshi</h3>
            <p style="color: var(--color-primary); font-weight: 600; margin-bottom: 1rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px;">HR & Operations</p>
            <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">Manages people operations, recruitment, and internal coordination — keeping the team organized and running smoothly.</p>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 0.5rem;">
              <a href="mailto:rabitabhuiyan38@gmail.com" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bx-envelope" style="color: var(--color-primary);"></i> rabitabhuiyan38@gmail.com</a>
              <a href="https://wa.me/8801971644093" target="_blank" rel="noopener" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bxl-whatsapp" style="color: #25D366;"></i> +880 1971 644093</a>
            </div>
          </div>

          <div class="profile-card group animate-slide-up" style="animation-delay: 0.5s; position: relative; width: calc(25% - 1.125rem); min-width: 250px;">
            <div class="profile-img-wrapper" style="overflow: hidden; border-radius: 24px; position: relative; margin-bottom: 1.5rem; aspect-ratio: 1/1;">
              <div class="overlay" style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); z-index: 1; opacity: 0.6; transition: opacity 0.3s ease;"></div>
              <img src="team.png" alt="Razin Bin Robbany" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s ease; filter: grayscale(20%);" class="profile-img">
              <div class="social-links" style="position: absolute; bottom: -50px; left: 0; right: 0; display: flex; justify-content: center; gap: 1rem; z-index: 2; transition: bottom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
                 <a href="mailto:razinmahmud200@gmail.com" class="social-icon" title="Email"><i class="bx bx-envelope"></i></a>
                 <a href="https://wa.me/8801640910545" target="_blank" rel="noopener" class="social-icon" title="WhatsApp"><i class="bx bxl-whatsapp"></i></a>
              </div>
            </div>
            <h3 style="font-size: 1.35rem; margin-bottom: 0.25rem;">Razin Bin Robbany</h3>
            <p style="color: var(--color-primary); font-weight: 600; margin-bottom: 1rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 1px;">Software Developer</p>
            <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">Builds and maintains product features across our projects, supporting the engineering team with clean, reliable code.</p>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color); display: flex; flex-direction: column; gap: 0.5rem;">
              <a href="mailto:razinmahmud200@gmail.com" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bx-envelope" style="color: var(--color-primary);"></i> razinmahmud200@gmail.com</a>
              <a href="https://wa.me/8801640910545" target="_blank" rel="noopener" style="color: var(--text-muted); font-size: 0.85rem; display: flex; align-items: center; gap: 0.5rem; text-decoration: none;"><i class="bx bxl-whatsapp" style="color: #25D366;"></i> +880 1640 910545</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Animated Milestones -->
    <section class="section" style="border-top: 1px solid var(--border-color); padding: 5rem 0; overflow: hidden; position: relative;">
      <div class="container relative z-10">
        <div class="grid-4 gap-3">
          <div class="stat-card glass-panel animate-slide-up" style="animation-delay: 0.1s; text-align: center; padding: 3rem 1rem;">
            <div class="stat-value text-gradient" style="font-size: 3.5rem; font-weight: 800; line-height: 1; margin-bottom: 0.5rem; font-family: 'Space Grotesk', sans-serif;">5+</div>
            <div class="stat-label" style="text-transform: uppercase; letter-spacing: 1px; font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">Years Experience</div>
          </div>
          <div class="stat-card glass-panel animate-slide-up" style="animation-delay: 0.3s; text-align: center; padding: 3rem 1rem;">
            <div class="stat-value text-gradient" style="font-size: 3.5rem; font-weight: 800; line-height: 1; margin-bottom: 0.5rem; font-family: 'Space Grotesk', sans-serif; background-image: linear-gradient(135deg, #a855f7, #ec4899);">100%</div>
            <div class="stat-label" style="text-transform: uppercase; letter-spacing: 1px; font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">SLA Uptime</div>
          </div>
          <div class="stat-card glass-panel animate-slide-up" style="animation-delay: 0.5s; text-align: center; padding: 3rem 1rem;">
            <div class="stat-value text-gradient" style="font-size: 3.5rem; font-weight: 800; line-height: 1; margin-bottom: 0.5rem; font-family: 'Space Grotesk', sans-serif; background-image: linear-gradient(135deg, #10b981, #34d399);">50+</div>
            <div class="stat-label" style="text-transform: uppercase; letter-spacing: 1px; font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">Enterprise Clients</div>
          </div>
          <div class="stat-card glass-panel animate-slide-up" style="animation-delay: 0.7s; text-align: center; padding: 3rem 1rem;">
            <div class="stat-value text-gradient" style="font-size: 3.5rem; font-weight: 800; line-height: 1; margin-bottom: 0.5rem; font-family: 'Space Grotesk', sans-serif; background-image: linear-gradient(135deg, #f59e0b, #fcd34d);">15M+</div>
            <div class="stat-label" style="text-transform: uppercase; letter-spacing: 1px; font-size: 0.85rem; font-weight: 600; color: var(--text-muted);">Funding Raised</div>
          </div>
        </div>
      </div>
      <div class="scroll-marquee-bg" style="position: absolute; top: 50%; left: 0; width: 200%; transform: translateY(-50%); display: flex; font-size: 10rem; font-weight: 900; color: rgba(255,255,255,0.02); white-space: nowrap; pointer-events: none; z-index: 1; animation: marqueeScroll 40s linear infinite;">
        ENGINEERING EXCELLENCE • DESIGN OBSESSION • RADICAL HONESTY • ENGINEERING EXCELLENCE • DESIGN OBSESSION • RADICAL HONESTY •
      </div>
    </section>
  `;
}

// --- SERVICES HUB VIEW ---
function servicesHubView() {
  let listHTML = SERVICES_DATA.map((s, idx) => {
    let delay = 0.1 * (idx % 3 + 1);
    return `
    <div class="glass-card hover-glow-effect animate-slide-up flex-column" style="justify-content: space-between; animation-delay: ${delay}s; padding: 2.5rem; position: relative; overflow: hidden; border-radius: 20px;">
      <div class="card-bg-gradient" style="position: absolute; top: 0; left: 0; width: 100%; height: 4px; background: linear-gradient(90deg, var(--color-primary), #a855f7);"></div>
      <div style="position: relative; z-index: 2;">
        <div class="service-icon" style="width: 60px; height: 60px; background: var(--bg-surface); border-radius: 16px; display: flex; align-items: center; justify-content: center; font-size: 2rem; color: var(--color-primary); margin-bottom: 1.5rem; border: 1px solid var(--border-color); transition: all 0.3s ease;"><i class="bx ${s.icon}"></i></div>
        <h3 style="margin-bottom: 1rem; font-size: 1.5rem; color: var(--text-main);">${s.name}</h3>
        <p style="color: var(--text-muted); line-height: 1.6; margin-bottom: 2rem;">${s.shortDesc}</p>
      </div>
      <a href="#services/${s.id}" class="btn btn-secondary glass-btn" style="width: 100%; text-align: center; border-radius: 12px; z-index: 2;">
        <span>Explore Details</span> <i class="bx bx-right-arrow-alt" style="margin-left: 8px;"></i>
      </a>
      <div style="position: absolute; bottom: -20px; right: -20px; font-size: 8rem; opacity: 0.03; z-index: 1; pointer-events: none; color: var(--text-main);"><i class="bx ${s.icon}"></i></div>
    </div>
  `}).join("");

  return `
    <!-- Services Hub Hero -->
    <section class="section about-hero" style="position: relative; overflow: hidden; padding: 6rem 0; min-height: 50vh; display: flex; align-items: center; justify-content: center; text-align: center;">
      <div class="glowing-blob blob-purple" style="top: -20%; left: 20%; width: 500px; height: 500px; opacity: 0.4;"></div>
      <div class="glowing-blob blob-cyan" style="bottom: -20%; right: 20%; width: 500px; height: 500px; opacity: 0.3;"></div>
      
      <div class="container relative z-10">
        <div class="section-title-wrapper animate-slide-up" style="max-width: 800px; margin: 0 auto; animation-delay: 0.1s;">
          <span class="section-tag" style="margin-bottom: 1rem; display: inline-block;">Expert Capabilities</span>
          <h1 style="font-size: 3.5rem; line-height: 1.2; margin-bottom: 1.5rem;">
            Engineering <span class="text-gradient" style="background-image: linear-gradient(135deg, #3b82f6 0%, #10b981 100%);">Digital Infrastructure</span>
          </h1>
          <p style="font-size: 1.2rem; color: var(--text-muted);">We provide full-lifecycle product development, UI/UX design, and continuous cloud support to scale operations and convert global visitors.</p>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="section" style="padding-top: 2rem; position: relative; z-index: 2;">
      <div class="container">
        <div class="grid-3 gap-4">
          ${listHTML}
        </div>
      </div>
    </section>
  `;
}

// --- SERVICE DETAIL VIEW ---
function serviceDetailView(id) {
  const service = SERVICES_DATA.find(s => s.id === id);
  if (!service) {
    return `<section class="section"><div class="container text-center"><h2>Service not found</h2><a href="#services" class="btn btn-primary" style="margin-top: 2rem;">Back to Services</a></div></section>`;
  }

  let benefitsHTML = service.benefits.map((b, idx) => `
    <div class="service-benefit-card animate-slide-up hover-glow-effect glass-panel" style="animation-delay: ${0.2 + idx * 0.1}s; padding: 2rem; border-radius: 16px; margin-bottom: 1rem; display: flex; gap: 1.5rem; align-items: flex-start; border: 1px solid var(--border-color);">
      <div style="flex-shrink: 0; width: 48px; height: 48px; background: rgba(59,130,246,0.1); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--color-primary); font-size: 1.5rem;">
        <i class="bx bx-check-shield"></i>
      </div>
      <div>
        <h4 style="font-size: 1.2rem; margin-bottom: 0.5rem; color: var(--text-main);">${b.title}</h4>
        <p style="color: var(--text-muted); line-height: 1.6;">${b.desc}</p>
      </div>
    </div>
  `).join("");

  let techHTML = service.techStack.map((t, idx) => `
    <span class="project-tag animate-fade-in-scale" style="animation-delay: ${0.3 + idx * 0.05}s; padding: 0.6rem 1.2rem; font-size: 0.95rem; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 30px; display: inline-flex; align-items: center; gap: 0.5rem; box-shadow: 0 4px 6px rgba(0,0,0,0.05); transition: all 0.3s ease;">
      <i class="bx bxs-circle" style="font-size: 0.5rem; color: var(--color-primary);"></i> ${t}
    </span>
  `).join("");

  let processHTML = service.process.map((p, idx) => {
    let stepTitle = p.desc.split(" - ")[0];
    let stepDesc = p.desc;
    return `
    <div class="process-step animate-slide-up" style="animation-delay: ${0.4 + idx * 0.1}s; position: relative; padding-left: 3rem; margin-bottom: 2rem;">
      <div class="process-step-num" style="position: absolute; left: 0; top: 0; width: 36px; height: 36px; background: linear-gradient(135deg, var(--color-primary), #a855f7); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.9rem; box-shadow: 0 0 20px rgba(99,102,241,0.4); z-index: 2;">${idx + 1}</div>
      <div style="position: absolute; left: 17px; top: 36px; bottom: -2rem; width: 2px; background: var(--border-color); z-index: 1;"></div>
      <div class="glass-panel" style="padding: 1.5rem; border-radius: 12px; border: 1px solid var(--border-color);">
        <h4 style="margin-bottom: 0.5rem; color: var(--text-main); font-size: 1.1rem;">${stepTitle}</h4>
        <p style="color: var(--text-muted); font-size: 0.95rem; line-height: 1.6;">${stepDesc}</p>
      </div>
    </div>
  `}).join("");

  let faqsHTML = service.faqs.map(f => `
    <div class="faq-item glass-panel" style="margin-bottom: 1rem; border-radius: 12px; padding: 1.5rem; border: 1px solid var(--border-color); transition: all 0.3s ease;">
      <div class="faq-question flex-between" style="cursor: pointer; font-weight: 600; font-size: 1.1rem; color: var(--text-main);">
        <span>${f.q}</span>
        <div class="faq-icon-wrapper" style="width: 32px; height: 32px; background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;">
          <i class="bx bx-plus" style="transition: transform 0.3s ease; color: var(--color-primary);"></i>
        </div>
      </div>
      <div class="faq-answer" style="display: none; padding-top: 1rem; margin-top: 1rem; border-top: 1px solid var(--border-color); color: var(--text-muted); line-height: 1.6;">
        <p>${f.a}</p>
      </div>
    </div>
  `).join("");

  return `
    <div class="service-detail-hero" style="position: relative; overflow: hidden; padding: 6rem 0 4rem; background: var(--bg-surface);">
      <div class="glowing-blob blob-purple" style="top: -20%; right: 10%; width: 600px; height: 600px; opacity: 0.3;"></div>
      <div class="container relative z-10 flex-between flex-wrap" style="gap: 3rem; align-items: center;">
        <div class="animate-slide-up" style="flex: 1; min-width: 300px; max-width: 750px;">
          <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.5rem;">
            <a href="#services" style="color: var(--color-primary); display: flex; align-items: center; gap: 0.5rem; font-weight: 600; font-size: 0.9rem; background: rgba(99,102,241,0.1); padding: 0.4rem 1rem; border-radius: 30px; border: 1px solid rgba(99,102,241,0.2); transition: all 0.3s ease;" class="hover-glow-effect"><i class="bx bx-arrow-back"></i> All Services</a>
            <span style="color: var(--text-muted); font-size: 0.9rem;">/</span>
            <span style="color: var(--text-main); font-size: 0.9rem; font-weight: 500;">${service.name}</span>
          </div>
          <h1 style="font-size: 3.5rem; line-height: 1.1; margin-bottom: 1.5rem;" class="text-gradient">${service.name}</h1>
          <p style="font-size: 1.25rem; color: var(--text-muted); line-height: 1.6;">${service.tagline}</p>
        </div>
        <div class="animate-fade-in-scale" style="animation-delay: 0.3s; width: 120px; height: 120px; background: linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0)); backdrop-filter: blur(20px); border: 1px solid var(--border-color); border-radius: 30px; display: flex; align-items: center; justify-content: center; box-shadow: 0 20px 40px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.1); transform: rotate(10deg); position: relative;">
          <div style="position: absolute; inset: -1px; border-radius: 30px; background: linear-gradient(135deg, var(--color-primary), transparent); z-index: -1; opacity: 0.2;"></div>
          <i class="bx ${service.icon}" style="font-size: 4rem; color: var(--color-primary);"></i>
        </div>
      </div>
    </div>

    <section class="section" style="position: relative;">
      <div class="container service-detail-grid">
        <div style="padding-right: 2rem;">
          <div class="animate-slide-up" style="animation-delay: 0.1s;">
             <h3 style="font-size: 2rem; margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.75rem;"><i class="bx bx-info-circle text-gradient"></i> Service Overview</h3>
             <p style="font-size: 1.15rem; margin-bottom: 3rem; line-height: 1.8; color: var(--text-muted);">${service.overview}</p>
          </div>
          
          <div style="margin-bottom: 4rem;">
             <h3 class="animate-slide-up" style="animation-delay: 0.1s; font-size: 2rem; margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem;"><i class="bx bx-star text-gradient"></i> Strategic Benefits</h3>
             <div class="flex-column">
               ${benefitsHTML}
             </div>
          </div>

          <div style="margin-bottom: 4rem;">
             <h3 class="animate-slide-up" style="animation-delay: 0.2s; font-size: 2rem; margin-bottom: 2rem; display: flex; align-items: center; gap: 0.75rem;"><i class="bx bx-code-alt text-gradient"></i> Technologies Employed</h3>
             <div class="project-tags" style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
               ${techHTML}
             </div>
          </div>

          <div>
             <h3 class="animate-slide-up" style="animation-delay: 0.3s; font-size: 2rem; margin-bottom: 2.5rem; display: flex; align-items: center; gap: 0.75rem;"><i class="bx bx-git-branch text-gradient"></i> Development Workflow</h3>
             <div class="dev-process-timeline" style="padding-top: 1rem;">
               ${processHTML}
             </div>
          </div>
        </div>

        <div>
          <div class="glass-card hover-glow-effect animate-slide-up" style="animation-delay: 0.5s; position: sticky; top: 100px; padding: 2.5rem; border-radius: 24px; border: 1px solid var(--border-color);">
            <div style="width: 60px; height: 60px; background: rgba(99,102,241,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem; font-size: 1.75rem; color: var(--color-primary); border: 1px solid rgba(99,102,241,0.3);">
               <i class="bx bx-conversation"></i>
            </div>
            <h4 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-main);">Start Your Project</h4>
            <p style="margin-bottom: 2rem; font-size: 1rem; color: var(--text-muted); line-height: 1.6;">Speak directly to our technology leads to outline scope, timelines, and costs for your custom ${service.name} build.</p>
            <div class="flex-column" style="gap: 1rem;">
               <a href="#contact" class="btn btn-primary" style="width: 100%; text-align: center; justify-content: center; border-radius: 12px; padding: 1rem;">Get a Free Blueprint</a>
               <a href="https://wa.me/8801700000000" target="_blank" class="btn btn-secondary glass-btn" style="width: 100%; text-align: center; justify-content: center; border-radius: 12px; padding: 1rem;"><i class="bx bxl-whatsapp" style="font-size: 1.25rem;"></i> Chat on WhatsApp</a>
            </div>
            <p style="text-align: center; font-size: 0.8rem; color: var(--text-muted); margin-top: 1.5rem; display: flex; align-items: center; justify-content: center; gap: 0.4rem;">
               <i class="bx bx-check-shield text-gradient"></i> NDA Protected
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQs Section -->
    <section class="section" style="background: rgba(255, 255, 255, 0.01); border-top: 1px solid var(--border-color); overflow: hidden; position: relative;">
      <div class="glowing-blob blob-cyan" style="top: 20%; left: -10%; width: 400px; height: 400px; opacity: 0.2;"></div>
      <div class="container relative z-10" style="max-width: 800px;">
        <div class="section-title-wrapper text-center animate-slide-up">
          <span class="section-tag">Answering Questions</span>
          <h2 style="font-size: 2.5rem;">Service FAQs</h2>
        </div>
        <div class="faq-container animate-slide-up" style="animation-delay: 0.2s;">
          ${faqsHTML}
        </div>
      </div>
    </section>
  `;
}

// --- PORTFOLIO VIEW ---
function portfolioView() {
  let listHTML = PORTFOLIO_DATA.map((p, idx) => `
    <div class="liquid-portfolio-card animate-slide-up" style="animation-delay: ${(idx % 3) * 0.1}s" data-cat="${p.category}" onclick="window.location.hash = 'portfolio/${p.id}'">
      <!-- Full-bleed background image -->
      <img src="${p.image}" class="liquid-portfolio-image" alt="${p.title}" loading="lazy">
      
      <!-- Gradient overlay -->
      <div class="liquid-portfolio-overlay-gradient"></div>

      <!-- Result Badge at Top -->
      <div class="liquid-result-badge">
        <span class="pulse-dot"></span>
        ${p.results}
      </div>

      <!-- Glass Content Panel at Bottom -->
      <div class="liquid-content-panel">
        <span class="portfolio-cat">${p.category}</span>
        <h3>${p.title}</h3>
        <div class="desc-container">
          <p>${p.desc}</p>
          <button class="liquid-btn">
            View Case Study <i class="bx bx-right-arrow-alt" style="font-size: 1.2rem; margin-left: 4px;"></i>
          </button>
        </div>
      </div>
    </div>
  `).join("");

  return `
    <section class="section" style="padding-top: 6rem; position: relative;">
      <div class="glowing-blob blob-purple" style="top: 0; right: 20%; width: 500px; height: 500px; opacity: 0.15;"></div>
      <div class="container relative z-10">
        <div class="section-title-wrapper text-center animate-slide-up" style="max-width: 800px; margin: 0 auto 3rem;">
          <span class="section-tag" style="margin-bottom: 1rem; display: inline-block;">Case Studies</span>
          <h1 style="font-size: 3.5rem; margin-bottom: 1.5rem;">Our Project Portfolio</h1>
          <p style="font-size: 1.1rem; color: var(--text-muted);">Discover real-world applications designed and developed to deliver measurable metrics and premium visual architectures.</p>
        </div>

        <div class="portfolio-filters animate-slide-up" style="animation-delay: 0.2s;">
          <button class="filter-btn active" data-filter="all">All Projects</button>
          <button class="filter-btn" data-filter="saas">SaaS</button>
          <button class="filter-btn" data-filter="ecommerce">E-Commerce</button>
          <button class="filter-btn" data-filter="mobile">Mobile Apps</button>
          <button class="filter-btn" data-filter="custom-apps">Custom Platforms</button>
        </div>
        
        <div class="grid-3" id="portfolio-grid-container" style="margin-top: 3rem;">
          ${listHTML}
      </div>
    </section>
  `;
}

// --- PROJECT DETAIL VIEW (SINGLE PAGE) ---
function projectDetailView(id) {
  const project = PORTFOLIO_DATA.find(p => p.id === id);
  if (!project) return `<section class="section"><div class="container text-center"><h2>Project Not Found</h2><a href="#portfolio" class="btn btn-primary" style="margin-top: 2rem;">Back to Portfolio</a></div></section>`;
  
  let techHTML = project.tech.map(t => `<span class="modern-tech-pill">${t}</span>`).join("");
  
  return `
    <div class="project-detail-wrapper">
      <section class="ultra-hero" style="background-image: linear-gradient(180deg, rgba(3,7,18,0.7) 0%, rgba(3,7,18,0.3) 50%, var(--bg-main) 100%), url('${project.image}');">
        <div class="container ultra-hero-container">
          <div class="ultra-hero-content animate-slide-up">
            <a href="#portfolio" class="modern-back-link"><i class="bx bx-left-arrow-alt"></i> Return to Portfolio</a>
            <div class="ultra-hero-badge">${project.category.toUpperCase()}</div>
            <h1 class="ultra-hero-title">${project.title}</h1>
          </div>
        </div>
      </section>
      
      <section class="ultra-content-section">
        <div class="container">
          <!-- Floating Stats Bar -->
          <div class="ultra-stats-panel animate-slide-up" style="animation-delay: 0.1s;">
            <div class="ultra-stat-box">
              <span class="ultra-stat-label">Client Partner</span>
              <span class="ultra-stat-value text-glow">${project.client}</span>
            </div>
            <div class="ultra-stat-box highlight-box">
              <span class="ultra-stat-label">Primary Result</span>
              <span class="ultra-stat-value primary-gradient-text">${project.results}</span>
            </div>
          </div>

          <!-- Editorial Grid Layout -->
          <div class="ultra-editorial-grid">
            <div class="ultra-main-column animate-slide-up" style="animation-delay: 0.2s;">
              <div class="ultra-content-block">
                <h3 class="ultra-block-title">The Challenge & Vision</h3>
                <p class="ultra-lead-text">${project.desc}</p>
                <p class="ultra-body-text">${project.longDesc}</p>
              </div>

              <div class="ultra-content-block" style="margin-top: 3rem;">
                <h3 class="ultra-block-title">Architectural Execution</h3>
                <p class="ultra-body-text">We implemented an agile development lifecycle, ensuring that every feature was scoped, tested, and deployed with zero downtime. The system architecture utilizes best-in-class security measures, robust caching layers, and scales dynamically based on traffic spikes.</p>
              </div>
            </div>
            
            <div class="ultra-sidebar-column animate-slide-up" style="animation-delay: 0.3s;">
              <div class="ultra-glass-card">
                <h4 class="ultra-card-title">Technology Stack</h4>
                <div class="ultra-tech-grid">
                  ${techHTML}
                </div>
              </div>
              
              <div class="ultra-cta-card mt-4">
                <div class="cta-glow-orb"></div>
                <h4>Build Your Platform</h4>
                <p>Ready to deploy a similar high-performance system?</p>
                <a href="#contact" class="btn btn-primary w-100">Schedule Consultation <i class="bx bx-right-arrow-alt"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

// --- PRICING VIEW ---
function pricingView() {
  return `
    <!-- Ultra Modern Hero -->
    <section class="pricing-hero">
      <div class="pricing-hero-bg"></div>
      <div class="container text-center relative z-10">
        <span class="section-tag animate-slide-up">Transparent Pricing</span>
        <h1 class="pricing-hero-title animate-slide-up" style="animation-delay: 0.1s;">Invest in <span class="text-gradient">Digital Excellence</span></h1>
        <p class="pricing-hero-subtitle animate-slide-up" style="animation-delay: 0.2s;">We don't just build software. We engineer conversion engines and scalable platforms tailored to your business outcomes.</p>
      </div>
    </section>

    <section class="section pricing-main-section">
      <div class="container">
        
        <div class="pricing-grid">
          <!-- Starter -->
          <div class="pricing-glass-card animate-slide-up" style="animation-delay: 0.3s;">
            <div class="pricing-header">
              <h3>Starter</h3>
              <p>For high-end marketing websites and landing pages.</p>
              <div class="pricing-price"><span class="price-val">$2,499</span> <span class="price-term">/ project</span></div>
            </div>
            <ul class="pricing-feature-list">
              <li><i class="bx bx-check-circle"></i> Premium Responsive Design</li>
              <li><i class="bx bx-check-circle"></i> 5 Core Layout Pages</li>
              <li><i class="bx bx-check-circle"></i> SEO & Metadata Config</li>
              <li><i class="bx bx-check-circle"></i> CMS Integration</li>
            </ul>
            <a href="#contact" class="btn btn-secondary w-100 mt-4">Start Project</a>
          </div>

          <!-- Professional -->
          <div class="pricing-glass-card premium-card animate-slide-up" style="animation-delay: 0.4s;">
            <div class="premium-glow"></div>
            <span class="recommended-badge">Recommended</span>
            <div class="pricing-header">
              <h3>Professional</h3>
              <p>For custom cloud portals and dynamic API pipelines.</p>
              <div class="pricing-price text-gradient"><span class="price-val">$5,999</span> <span class="price-term">/ project</span></div>
            </div>
            <ul class="pricing-feature-list">
              <li><i class="bx bx-check-circle"></i> Custom Web Application Code</li>
              <li><i class="bx bx-check-circle"></i> Secure Auth & Cookies</li>
              <li><i class="bx bx-check-circle"></i> Relational Database</li>
              <li><i class="bx bx-check-circle"></i> Stripe Subscription Gateway</li>
            </ul>
            <a href="#contact" class="btn btn-primary w-100 mt-4">Start Project</a>
          </div>

          <!-- Enterprise -->
          <div class="pricing-glass-card animate-slide-up" style="animation-delay: 0.5s;">
            <div class="pricing-header">
              <h3>Enterprise</h3>
              <p>Native apps, AI engines, and dedicated scaling.</p>
              <div class="pricing-price"><span class="price-val">$12,999</span> <span class="price-term">/ project</span></div>
            </div>
            <ul class="pricing-feature-list">
              <li><i class="bx bx-check-circle"></i> Native iOS & Android Apps</li>
              <li><i class="bx bx-check-circle"></i> Multi-Tenant SaaS Setup</li>
              <li><i class="bx bx-check-circle"></i> AI Chatbot Integrations</li>
              <li><i class="bx bx-check-circle"></i> Docker & Kubernetes Dev</li>
            </ul>
            <a href="#contact" class="btn btn-secondary w-100 mt-4">Start Project</a>
          </div>
        </div>

        <!-- Trust Signals -->
        <div class="pricing-trust-banner animate-slide-up" style="animation-delay: 0.6s;">
          <div class="trust-item"><i class="bx bx-shield-quarter"></i> 14-Day Money Back Guarantee</div>
          <div class="trust-item"><i class="bx bx-support"></i> Dedicated SLA Support</div>
          <div class="trust-item"><i class="bx bx-lock-alt"></i> Enterprise-Grade Security</div>
        </div>

        <!-- Dynamic Calculator -->
        <div class="interactive-calc-wrapper animate-slide-up" style="animation-delay: 0.7s;">
          <div class="calc-header text-center">
            <h2>Interactive Estimate Builder</h2>
            <p>Customize your platform parameters below to instantly compute a project estimate.</p>
          </div>
          
          <div class="calc-grid">
            <div class="calc-controls">
              <!-- Sliders -->
              <div class="calc-group">
                <div class="calc-label-row flex-between">
                  <span class="calc-label-title">Pages / Screens</span>
                  <span class="calc-label-value" id="calc-pages-val">5 Pages</span>
                </div>
                <input type="range" min="1" max="30" value="5" class="modern-slider" id="calc-pages-slider">
              </div>

              <div class="calc-group" style="margin-top: 2.5rem;">
                <div class="calc-label-row flex-between">
                  <span class="calc-label-title">System Complexity</span>
                  <span class="calc-label-value" id="calc-complexity-val">Standard</span>
                </div>
                <input type="range" min="1" max="3" value="1" class="modern-slider" id="calc-complexity-slider">
                <div class="complexity-labels flex-between">
                  <span>Standard</span>
                  <span>Advanced</span>
                  <span>Enterprise</span>
                </div>
              </div>

              <hr class="calc-divider">
              
              <!-- Toggles -->
              <h4 class="calc-sub-title">Integrated Modules</h4>
              <div class="calc-toggles-grid">
                
                <label class="modern-toggle-item">
                  <div class="toggle-info">
                    <span class="toggle-name">Relational Database</span>
                    <span class="toggle-price">+$1,500</span>
                  </div>
                  <div class="ios-switch">
                    <input type="checkbox" id="calc-db" checked>
                    <span class="slider round"></span>
                  </div>
                </label>

                <label class="modern-toggle-item">
                  <div class="toggle-info">
                    <span class="toggle-name">User Authentication</span>
                    <span class="toggle-price">+$1,000</span>
                  </div>
                  <div class="ios-switch">
                    <input type="checkbox" id="calc-auth" checked>
                    <span class="slider round"></span>
                  </div>
                </label>

                <label class="modern-toggle-item">
                  <div class="toggle-info">
                    <span class="toggle-name">Stripe Payments Sync</span>
                    <span class="toggle-price">+$1,200</span>
                  </div>
                  <div class="ios-switch">
                    <input type="checkbox" id="calc-stripe">
                    <span class="slider round"></span>
                  </div>
                </label>

                <label class="modern-toggle-item">
                  <div class="toggle-info">
                    <span class="toggle-name">AI Agent Integration</span>
                    <span class="toggle-price">+$2,500</span>
                  </div>
                  <div class="ios-switch">
                    <input type="checkbox" id="calc-ai">
                    <span class="slider round"></span>
                  </div>
                </label>

              </div>
            </div>

            <!-- Sticky Total Panel -->
            <div class="calc-total-panel">
              <div class="total-sticky-content">
                <h4 style="color: rgba(255,255,255,0.7); font-size: 1rem; text-transform: uppercase; letter-spacing: 1px;">Estimated Budget</h4>
                <div class="total-price-display" id="calc-total">
                  $3,490
                </div>
                <p class="total-disclaimer">This is a starting estimate. Final quotes are provided after a technical discovery call.</p>
                <a href="#contact" class="btn btn-primary w-100" id="btn-submit-calc">Request Official Quote</a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  `;
}

// --- BLOG VIEW ---
function blogView() {
  let listHTML = BLOG_DATA.map((b, idx) => {
    // Bento grid logic: make the first item large, rest small
    const isFeatured = idx === 0;
    const cardClass = isFeatured ? 'hm-blog-card hm-featured-card' : 'hm-blog-card';
    const animDelay = (idx * 0.1).toFixed(1);
    
    return `
      <div class="${cardClass} animate-slide-up" style="animation-delay: ${animDelay}s" onclick="openBlogModal('${b.id}')">
        <div class="hm-blog-image-wrapper">
          <div class="hm-blog-image" style="background-image: url('${b.image}')"></div>
          <div class="hm-image-grid-overlay"></div>
        </div>
        
        <div class="hm-author-floating">
          <img src="${b.authorImage}" alt="${b.author}">
        </div>

        <div class="hm-blog-content">
          <div class="hm-meta-row">
            <div class="hm-category-tag">${b.category}</div>
            <div class="hm-read-time"><i class="bx bx-time"></i> 5 Min Read</div>
          </div>
          <h4 class="hm-blog-title">${b.title}</h4>
          ${isFeatured ? "<p class=\"hm-blog-excerpt\">" + b.excerpt + "</p>" : ""}
          <div class="hm-author-info">
            <span>By ${b.author} &bull; ${b.date}</span>
          </div>
        </div>
      </div>
    `;
  }).join("");

  return `
    <section class="section hm-blog-section">
      <div class="container">
        
        <!-- Kinetic Typography Hero -->
        <div class="hm-hero-layout animate-slide-up">
          <div class="hm-badge">The Journal</div>
          <h1 class="hm-massive-title">Ideas & Engineering</h1>
          <p class="hm-hero-subtitle">Deep dives into modern architecture, design patterns, and the future of software.</p>
        </div>
        
        <!-- Command Palette Search -->
        <div class="hm-command-palette-wrapper animate-slide-up" style="animation-delay: 0.1s;">
          <div class="hm-command-palette">
            <i class="bx bx-search hm-cmd-icon"></i>
            <input type="text" placeholder="Search technical guides..." id="blog-search-field" class="hm-cmd-input">
            <div class="hm-cmd-shortcut">⌘K</div>
          </div>
        </div>
        
        <div class="hm-bento-grid" id="blog-grid-container">
          ${listHTML}
        </div>
      </div>
    </section>

    <!-- Modal for Blog Details -->
    <div class="modal-overlay" id="blog-detail-modal">
      <div class="modal-content glass-panel" id="blog-modal-content-area" style="max-width: 750px;">
        <!-- Injected dynamically -->
      </div>
    </div>
  `;
}

// --- CAREERS VIEW ---
function careersView() {
  let listHTML = CAREERS_DATA.map((j, idx) => {
    const animDelay = (idx * 0.1).toFixed(1);
    // Assign a different icon based on role type
    let icon = "bx-code-alt";
    if (j.title.includes("Designer")) icon = "bx-palette";
    if (j.title.includes("Manager")) icon = "bx-bar-chart-alt-2";

    return `
      <div class="hm-job-card animate-slide-up" style="animation-delay: ${animDelay}s" onclick="openApplicationModal('${j.id}', '${j.title}')">
        <div class="hm-job-main">
          <div class="hm-job-icon"><i class="bx ${icon}"></i></div>
          <div class="hm-job-details">
            <h4 class="hm-job-title">${j.title}</h4>
            <div class="hm-job-meta">
              <span class="hm-job-tag"><i class="bx bx-briefcase"></i> ${j.type}</span>
              <span class="hm-job-tag"><i class="bx bx-map"></i> ${j.location}</span>
              <span class="hm-job-tag"><i class="bx bx-time"></i> ${j.experience}</span>
            </div>
          </div>
        </div>
        <div class="hm-job-action">
          <span class="hm-apply-text">Apply Now</span>
          <div class="hm-apply-arrow"><i class="bx bx-right-arrow-alt"></i></div>
        </div>
      </div>
    `;
  }).join("");

  return `
    <section class="section" style="padding-top: 4rem;">
      <div class="container">
        <div class="culture-hero animate-slide-up">
          <span class="section-tag">Join the Team</span>
          <h1 class="text-gradient">Careers at Rifshin Tech</h1>
          <p>We are a fully remote global engineering boutique looking for developers and designers who value clean code and technical integrity.</p>
        </div>

        <div class="culture-perks-grid animate-slide-up" style="animation-delay: 0.2s;">
          <div class="culture-perk-card tilt-effect">
            <div class="perk-icon-wrapper"><i class="bx bx-planet"></i></div>
            <h4>100% Remote Workspace</h4>
            <p>Work from anywhere on Earth. We run lightweight check-ins and value focus hours over office seat time.</p>
          </div>
          <div class="culture-perk-card tilt-effect">
            <div class="perk-icon-wrapper"><i class="bx bx-wallet"></i></div>
            <h4>Competitive Rewards</h4>
            <p>Salary payouts in USD or EUR, annual health checks allowances, and performance incentive multipliers.</p>
          </div>
          <div class="culture-perk-card tilt-effect">
            <div class="perk-icon-wrapper"><i class="bx bx-book-open"></i></div>
            <h4>Continuous Upskilling</h4>
            <p>$1,500 USD annual budget to cover framework certifications, book bundles, and international tech conferences.</p>
          </div>
        </div>

        <h3 class="text-center" style="margin-bottom: 2rem; margin-top: 4rem;">Available Positions</h3>
        <div class="hm-jobs-container">
          ${listHTML}
        </div>
      </div>
    </section>

    <!-- Application Form Modal -->
    <div class="modal-overlay" id="app-modal">
      <div class="modal-content modern-modal-panel">
        <button class="modal-close" onclick="closeApplicationModal()"><i class="bx bx-x"></i></button>
        <div class="modal-header">
          <h3>Job Application</h3>
          <p id="modal-job-title">Applying for Position</p>
        </div>
        
        <form id="career-application-form" class="modern-intent-form">
          <input type="hidden" id="app-position-id">
          
          <div class="modern-input-group">
            <input type="text" id="app-name" required placeholder=" ">
            <label for="app-name">Full Name</label>
            <div class="input-line"></div>
          </div>
          
          <div class="modern-input-group">
            <input type="email" id="app-email" required placeholder=" ">
            <label for="app-email">Email Address</label>
            <div class="input-line"></div>
          </div>

          <div class="modern-input-group">
            <input type="url" id="app-portfolio" required placeholder=" ">
            <label for="app-portfolio">GitHub / Portfolio URL</label>
            <div class="input-line"></div>
          </div>

          <div class="modern-input-group">
            <textarea id="app-cover" rows="3" required placeholder=" "></textarea>
            <label for="app-cover">Why are you a fit for Rifshin Tech?</label>
            <div class="input-line"></div>
          </div>

          <button type="submit" class="btn btn-primary w-100 glowing-btn" style="margin-top: 1.5rem;">Submit Application</button>
        </form>
      </div>
    </div>
  `;
}

// --- CONTACT VIEW ---
function contactView() {
  return `
    <section class="section" style="padding-top: 4rem; overflow: hidden;">
      <div class="container modern-contact-split">
        
        <!-- Left Side: Intent & Info -->
        <div class="contact-intent-side animate-slide-up">
          <div class="intent-header">
            <span class="section-tag">Let's Connect</span>
            <h1 class="text-gradient" style="margin-bottom: 1.5rem; font-size: 3.5rem;">Scope Your Project</h1>
            <p style="font-size: 1.1rem;">Ready to deploy a custom application or marketing storefront? Provide your information, and we will get back to you within 24 hours.</p>
          </div>

          <div class="contact-cards-grid">
            <div class="intent-contact-card">
              <div class="icc-icon"><i class="bx bx-envelope"></i></div>
              <div class="icc-text">
                <h5>Email Operations</h5>
                <a href="mailto:info@rifshin-tech.com">info@rifshin-tech.com</a>
              </div>
            </div>

            <div class="intent-contact-card">
              <div class="icc-icon"><i class="bx bxl-whatsapp"></i></div>
              <div class="icc-text">
                <h5>WhatsApp</h5>
                <a href="https://wa.me/971523787068" target="_blank" rel="noopener">+971 52 378 7068</a>
              </div>
            </div>

            <div class="intent-contact-card">
              <div class="icc-icon"><i class="bx bx-map"></i></div>
              <div class="icc-text">
                <h5>Head Office</h5>
                <span>House 65, Road 11, Sector 7, Uttara, Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
          
          <div class="intent-map-wrapper">
             <iframe 
              src="https://maps.google.com/maps?q=House%2065%2C%20Road%2011%2C%20Sector%207%2C%20Uttara%2C%20Dhaka%2C%20Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed"
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>

        <!-- Right Side: Minimalist Form -->
        <div class="contact-form-side animate-slide-up" style="animation-delay: 0.2s;">
          <div class="glass-form-panel">
            <div style="margin-bottom: 2rem;">
              <h3 style="margin-bottom: 0.5rem;">Request Consultation</h3>
              <p style="color: var(--text-muted); font-size: 0.95rem;">Please fill out this secure form. Fields marked with * are required.</p>
            </div>
            
            <form id="contact-consultation-form" class="modern-intent-form">
              <div class="grid-2" style="gap: 1.5rem; margin-bottom: 1.5rem;">
                <div class="modern-input-group" style="margin-bottom: 0;">
                  <input type="text" id="contact-name" required placeholder=" ">
                  <label for="contact-name">First Name *</label>
                  <div class="input-line"></div>
                </div>
                <div class="modern-input-group" style="margin-bottom: 0;">
                  <input type="text" id="contact-company" placeholder=" ">
                  <label for="contact-company">Company Name</label>
                  <div class="input-line"></div>
                </div>
              </div>

              <div class="modern-input-group">
                <input type="email" id="contact-email" required placeholder=" ">
                <label for="contact-email">Email Address *</label>
                <div class="input-line"></div>
              </div>

              <div class="modern-input-group select-group">
                <select id="contact-service" required>
                  <option value="" disabled selected>Select a Service...</option>
                  <option value="web-dev">Website Development</option>
                  <option value="custom-web-apps">Custom Web Apps</option>
                  <option value="mobile-apps">Mobile App Dev</option>
                  <option value="ui-ux">UI/UX Design System</option>
                  <option value="saas-dev">SaaS Platform Dev</option>
                  <option value="ai-integration">AI Integration</option>
                </select>
                <i class="bx bx-chevron-down select-icon"></i>
                <div class="input-line"></div>
              </div>

              <div class="modern-input-group" style="margin-top: 1.5rem;">
                <textarea id="contact-details" rows="5" required placeholder=" "></textarea>
                <label for="contact-details">Project Parameters / Details *</label>
                <div class="input-line"></div>
              </div>

              <button type="submit" class="btn btn-primary glowing-btn" style="width: 100%; margin-top: 1rem;">
                Send Scoping Details <i class="bx bx-paper-plane" style="margin-left: 8px;"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

// =========================================================================
// 4. View-Specific Event Listeners & Integrations
// =========================================================================

function initViewListeners(route, params) {
  // Home page or Service details AI slider logic
  if (route === "home" || (route === "services" && params === "ai-integration")) {
    const aiTrack = document.getElementById("ai-slider-track");
    const prevBtn = document.getElementById("prev-ai-slide");
    const nextBtn = document.getElementById("next-ai-slide");
    const dots = document.querySelectorAll("#ai-slider-dots .ai-dot");
    let activeIdx = 0;
    
    if (aiTrack && prevBtn) {
      const slidesCount = 3;
      
      const slideTo = (index) => {
        if (index < 0) index = slidesCount - 1;
        if (index >= slidesCount) index = 0;
        activeIdx = index;
        
        aiTrack.style.transform = `translateX(-${activeIdx * 100}%)`;
        
        // Update dots active class
        dots.forEach((dot, idx) => {
          if (idx === activeIdx) {
            dot.classList.add("active");
          } else {
            dot.classList.remove("active");
          }
        });
      };
      
      prevBtn.addEventListener("click", () => slideTo(activeIdx - 1));
      nextBtn.addEventListener("click", () => slideTo(activeIdx + 1));
      
      dots.forEach((dot) => {
        dot.addEventListener("click", () => {
          const slideTarget = parseInt(dot.getAttribute("data-slide"));
          slideTo(slideTarget);
        });
      });

      // Auto-slide every 6 seconds
      let autoPlayInterval = setInterval(() => {
        slideTo(activeIdx + 1);
      }, 6000);
      
      // Stop auto-slide on hover or click
      const sliderContainer = document.querySelector(".ai-slider-container");
      if (sliderContainer) {
        sliderContainer.addEventListener("mouseenter", () => {
          clearInterval(autoPlayInterval);
        });
        sliderContainer.addEventListener("mouseleave", () => {
          autoPlayInterval = setInterval(() => {
            slideTo(activeIdx + 1);
          }, 6000);
        });
      }
    }
  }

  // Service Details accordions
  if (route === "services" && params) {
    document.querySelectorAll(".faq-question").forEach(q => {
      q.addEventListener("click", () => {
        const answer = q.nextElementSibling;
        const iconWrapper = q.querySelector(".faq-icon-wrapper");
        const icon = iconWrapper ? iconWrapper.querySelector("i") : q.querySelector("i");
        const isVisible = answer.style.display === "block";
        
        answer.style.display = isVisible ? "none" : "block";
        
        if (iconWrapper) {
          if (!isVisible) {
            iconWrapper.style.transform = "rotate(180deg)";
            iconWrapper.style.background = "rgba(99,102,241,0.1)";
            icon.className = "bx bx-minus";
            icon.style.color = "var(--color-primary)";
          } else {
            iconWrapper.style.transform = "rotate(0deg)";
            iconWrapper.style.background = "var(--bg-surface)";
            icon.className = "bx bx-plus";
            icon.style.color = "var(--color-primary)";
          }
        } else {
          icon.className = isVisible ? "bx bx-plus" : "bx bx-minus";
        }
      });
    });
  }

  // Portfolio page filtering
  if (route === "portfolio") {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".liquid-portfolio-card, .portfolio-card");
    
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const filter = btn.getAttribute("data-filter");
        
        cards.forEach(card => {
          const cat = card.getAttribute("data-cat");
          if (filter === "all" || cat === filter) {
            card.style.display = "block";
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  // Pricing calculator values updates
  if (route === "pricing") {
    const pagesSlider = document.getElementById("calc-pages-slider");
    const complexitySlider = document.getElementById("calc-complexity-slider");
    const dbCheck = document.getElementById("calc-db");
    const authCheck = document.getElementById("calc-auth");
    const stripeCheck = document.getElementById("calc-stripe");
    const aiCheck = document.getElementById("calc-ai");
    
    const pagesVal = document.getElementById("calc-pages-val");
    const complexityVal = document.getElementById("calc-complexity-val");
    const totalVal = document.getElementById("calc-total");
    
    const updateCalculator = () => {
      const pagesCount = parseInt(pagesSlider.value);
      const complexityLevel = parseInt(complexitySlider.value);
      
      pagesVal.innerText = `${pagesCount} Pages`;
      
      let complexityText = "Standard";
      let baseRate = 200; // USD per page
      
      if (complexityLevel === 2) {
        complexityText = "Advanced Backend";
        baseRate = 350;
      } else if (complexityLevel === 3) {
        complexityText = "Enterprise Scaled";
        baseRate = 500;
      }
      
      complexityVal.innerText = complexityText;
      
      let totalBudget = pagesCount * baseRate;
      
      if (dbCheck.checked) totalBudget += 1500;
      if (authCheck.checked) totalBudget += 1000;
      if (stripeCheck.checked) totalBudget += 1200;
      if (aiCheck.checked) totalBudget += 2500;
      
      totalVal.innerHTML = `$${totalBudget.toLocaleString()} <span class="currency">USD</span>`;
      
      // Trigger animation
      totalVal.classList.remove("value-updated");
      void totalVal.offsetWidth; // trigger reflow
      totalVal.classList.add("value-updated");
    };
    
    if (pagesSlider) {
      pagesSlider.addEventListener("input", updateCalculator);
      complexitySlider.addEventListener("input", updateCalculator);
      dbCheck.addEventListener("change", updateCalculator);
      authCheck.addEventListener("change", updateCalculator);
      stripeCheck.addEventListener("change", updateCalculator);
      aiCheck.addEventListener("change", updateCalculator);
      
      updateCalculator();
    }

    document.getElementById("btn-submit-calc").addEventListener("click", (e) => {
      e.preventDefault();
      const scopeSummary = `Estimate Scope: Pages: ${pagesSlider.value}, Complexity: ${complexityVal.innerText}, Modules: DB=${dbCheck.checked}, Auth=${authCheck.checked}, Stripe=${stripeCheck.checked}, AI=${aiCheck.checked}. Budget is ${totalVal.innerText}`;
      localStorage.setItem("scoped_estimate", scopeSummary);
      window.location.hash = "contact";
      
      // Auto fill details field in contact form next tick
      setTimeout(() => {
        const detailsField = document.getElementById("contact-details");
        if (detailsField) {
          detailsField.value = `Hello, I'd like to consult on a project with the following instant estimate scope:\n\n${scopeSummary}\n\nLooking forward to scheduling a sync.`;
        }
      }, 200);
    });
  }

  // Blog searches & filtering
  if (route === "blog") {
    const searchField = document.getElementById("blog-search-field");
    const cards = document.querySelectorAll(".blog-card");
    
    if (searchField) {
      searchField.addEventListener("input", () => {
        const query = searchField.value.toLowerCase();
        
        cards.forEach(card => {
          const title = card.querySelector("h4").innerText.toLowerCase();
          const excerpt = card.querySelector(".blog-excerpt").innerText.toLowerCase();
          
          if (title.includes(query) || excerpt.includes(query)) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      });
    }
  }

  // Careers Career application submit listener
  if (route === "careers") {
    const form = document.getElementById("career-application-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("app-name").value;
        const job = document.getElementById("modal-job-title").innerText;
        
        showToast(`Thank you ${name}! Application for '${job}' received successfully.`);
        closeApplicationModal();
        form.reset();
      });
    }
  }

  // Contact Form submit listener
  if (route === "contact") {
    const form = document.getElementById("contact-consultation-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contact-name").value;
        
        showToast(`Consultation request received! We'll email you within 12 hours, ${name}.`);
        form.reset();
        localStorage.removeItem("scoped_estimate");
      });
    }
  }

  // Home testimonials navigation & Interactive Uptime Card
  if (route === "home") {
    // Hero Slider logic
    const heroTrack = document.getElementById("hero-slider-track");
    const heroDots = document.querySelectorAll("#hero-slider-dots .hero-dot");
    let activeHeroIdx = 0;
    let aiCounterIntervals = [];

    const stopAICounters = () => {
      aiCounterIntervals.forEach(clearInterval);
      aiCounterIntervals = [];
    };

    const startAIFluctuations = () => {
      const tokensEl = document.getElementById("ai-tokens-val");
      const accuracyEl = document.getElementById("ai-accuracy-val");
      if (!tokensEl || !accuracyEl) return;

      const interval = setInterval(() => {
        if (activeHeroIdx !== 1) {
          clearInterval(interval);
          return;
        }
        const tokens = Math.floor(Math.random() * (124 - 116 + 1)) + 116;
        const accuracy = (99.1 + Math.random() * 0.5).toFixed(1);

        tokensEl.innerHTML = `${tokens} <span style="font-size: 0.8rem; font-weight: 500;">t/s</span>`;
        accuracyEl.innerText = `${accuracy}%`;
      }, 2000);

      aiCounterIntervals.push(interval);
    };

    const triggerAICounters = () => {
      stopAICounters();

      const tokensEl = document.getElementById("ai-tokens-val");
      const accuracyEl = document.getElementById("ai-accuracy-val");

      if (!tokensEl || !accuracyEl) return;

      const duration = 1500;
      const startTime = performance.now();

      const updateCounters = (currentTime) => {
        if (activeHeroIdx !== 1) return;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);

        const currentTokens = Math.floor(ease * 120);
        const currentAccuracy = (70.0 + ease * 29.4).toFixed(1);

        tokensEl.innerHTML = `${currentTokens} <span style="font-size: 0.8rem; font-weight: 500;">t/s</span>`;
        accuracyEl.innerText = `${currentAccuracy}%`;

        if (progress < 1) {
          requestAnimationFrame(updateCounters);
        } else {
          startAIFluctuations();
        }
      };

      requestAnimationFrame(updateCounters);
    };
    
    if (heroTrack && heroDots.length > 0) {
      const heroSlidesCount = 3;
      
      const slideHeroTo = (index) => {
        if (index < 0) index = heroSlidesCount - 1;
        if (index >= heroSlidesCount) index = 0;
        activeHeroIdx = index;
        
        heroTrack.style.transform = `translateX(-${activeHeroIdx * 100}%)`;
        
        // Update active class on slides for staggered entry animations
        const slides = heroTrack.querySelectorAll(".hero-slide");
        slides.forEach((slide, idx) => {
          if (idx === activeHeroIdx) {
            slide.classList.add("active");
            if (idx === 1) {
              triggerAICounters();
            } else {
              stopAICounters();
            }
          } else {
            slide.classList.remove("active");
          }
        });
        
        // Update dots active class
        heroDots.forEach((dot, idx) => {
          if (idx === activeHeroIdx) {
            dot.classList.add("active");
          } else {
            dot.classList.remove("active");
          }
        });
      };
      
      // Initialize first slide as active
      setTimeout(() => {
        const slides = heroTrack.querySelectorAll(".hero-slide");
        if (slides.length > 0) slides[0].classList.add("active");
      }, 100);
      
      heroDots.forEach((dot) => {
        dot.addEventListener("click", () => {
          const slideTarget = parseInt(dot.getAttribute("data-slide"));
          slideHeroTo(slideTarget);
        });
      });

      // Auto-slide every 6 seconds
      let heroAutoPlayInterval = setInterval(() => {
        slideHeroTo(activeHeroIdx + 1);
      }, 6000);
      
      // Stop auto-slide on hover
      const heroSec = document.querySelector(".hero-sec");
      if (heroSec) {
        heroSec.addEventListener("mouseenter", () => {
          clearInterval(heroAutoPlayInterval);
        });
        heroSec.addEventListener("mouseleave", () => {
          heroAutoPlayInterval = setInterval(() => {
            slideHeroTo(activeHeroIdx + 1);
          }, 6000);
        });
      }
    }
    const track = document.getElementById("testimonial-track");
    const prevBtn = document.getElementById("prev-testimonial");
    const nextBtn = document.getElementById("next-testimonial");
    let activeIdx = 0;
    
    if (track && prevBtn) {
      const slides = document.querySelectorAll(".testimonial-slide");
      const section = document.querySelector(".testimonials-section");
      const backgrounds = ["testimonial_saas.png", "testimonial_ecom.png", "testimonial_fin.png"];
      
      const slideTo = (index) => {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        activeIdx = index;
        track.style.transform = `translateX(-${activeIdx * 100}%)`;
        
        // Dynamically switch background image
        if (section) {
          section.style.backgroundImage = `url('${backgrounds[activeIdx]}')`;
        }
      };
      
      prevBtn.addEventListener("click", () => slideTo(activeIdx - 1));
      nextBtn.addEventListener("click", () => slideTo(activeIdx + 1));
      
      // Initialize first slide background
      if (section) {
        section.style.backgroundImage = `url('${backgrounds[0]}')`;
      }
    }

    // Stats Counter Animation (IntersectionObserver triggered)
    const statsCounters = document.querySelectorAll(".stat-counter");
    if (statsCounters.length > 0) {
      const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute("data-target"));
        const suffix = counter.getAttribute("data-suffix") || "";
        const duration = 2000;
        const startTime = performance.now();

        const step = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.floor(ease * target);
          
          counter.innerText = currentVal + suffix;

          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            counter.innerText = target + suffix;
          }
        };

        requestAnimationFrame(step);
      };

      const statsSection = document.querySelector(".stats-section");
      if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              statsCounters.forEach(animateCounter);
              observer.unobserve(statsSection);
            }
          });
        }, { threshold: 0.15 });

        observer.observe(statsSection);
      } else {
        statsCounters.forEach(animateCounter);
      }
    }

    // 3D Tilt Card & Cursor Follower logic
    const heroGraphic = document.getElementById("interactive-hero-graphic");
    const tiltCard = document.getElementById("uptime-tilt-card");
    const follower = document.getElementById("blob-follower");
    
    if (heroGraphic && tiltCard) {
      heroGraphic.addEventListener("mousemove", (e) => {
        const rect = heroGraphic.getBoundingClientRect();
        
        // Calculate coordinates relative to container
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Position follower light blob smoothly
        if (follower) {
          follower.style.left = `${x}px`;
          follower.style.top = `${y}px`;
          follower.style.opacity = "0.75";
        }
        
        // Calculate 3D tilt rotation angles
        const cardRect = tiltCard.getBoundingClientRect();
        const cardWidth = cardRect.width;
        const cardHeight = cardRect.height;
        const cardCenterX = cardRect.left + cardWidth / 2;
        const cardCenterY = cardRect.top + cardHeight / 2;
        
        const angleX = -((e.clientY - cardCenterY) / (cardHeight / 2)) * 14;
        const angleY = ((e.clientX - cardCenterX) / (cardWidth / 2)) * 14;
        
        tiltCard.style.setProperty("--rx", `${angleX}deg`);
        tiltCard.style.setProperty("--ry", `${angleY}deg`);
        
        // Calculate light glare position
        const glareX = ((e.clientX - cardRect.left) / cardWidth) * 100;
        const glareY = ((e.clientY - cardRect.top) / cardHeight) * 100;
        tiltCard.style.setProperty("--mx", `${glareX}%`);
        tiltCard.style.setProperty("--my", `${glareY}%`);
        
        const glare = tiltCard.querySelector(".card-glare");
        if (glare) {
          glare.style.opacity = "1";
        }
      });
      
      // Reset card tilt and hide follower on mouse leave
      heroGraphic.addEventListener("mouseleave", () => {
        tiltCard.style.setProperty("--rx", "0deg");
        tiltCard.style.setProperty("--ry", "0deg");
        
        const glare = tiltCard.querySelector(".card-glare");
        if (glare) {
          glare.style.opacity = "0";
        }
        
        if (follower) {
          follower.style.opacity = "0";
        }
      });
    }

    // 3D Tilt Card & Cursor Follower logic for AI Slide
    const aiGraphic = document.getElementById("interactive-ai-graphic");
    const aiTiltCard = document.getElementById("ai-tilt-card");
    const aiFollower = document.getElementById("ai-blob-follower");
    
    if (aiGraphic && aiTiltCard) {
      aiGraphic.addEventListener("mousemove", (e) => {
        const rect = aiGraphic.getBoundingClientRect();
        
        // Calculate coordinates relative to container
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // Position follower light blob smoothly
        if (aiFollower) {
          aiFollower.style.left = `${x}px`;
          aiFollower.style.top = `${y}px`;
          aiFollower.style.opacity = "0.75";
        }
        
        // Calculate 3D tilt rotation angles
        const cardRect = aiTiltCard.getBoundingClientRect();
        const cardWidth = cardRect.width;
        const cardHeight = cardRect.height;
        const cardCenterX = cardRect.left + cardWidth / 2;
        const cardCenterY = cardRect.top + cardHeight / 2;
        
        const angleX = -((e.clientY - cardCenterY) / (cardHeight / 2)) * 14;
        const angleY = ((e.clientX - cardCenterX) / (cardWidth / 2)) * 14;
        
        aiTiltCard.style.setProperty("--rx", `${angleX}deg`);
        aiTiltCard.style.setProperty("--ry", `${angleY}deg`);
        
        // Calculate light glare position
        const glareX = ((e.clientX - cardRect.left) / cardWidth) * 100;
        const glareY = ((e.clientY - cardRect.top) / cardHeight) * 100;
        aiTiltCard.style.setProperty("--mx", `${glareX}%`);
        aiTiltCard.style.setProperty("--my", `${glareY}%`);
        
        const glare = aiTiltCard.querySelector(".card-glare");
        if (glare) {
          glare.style.opacity = "1";
        }
      });
      
      // Reset card tilt and hide follower on mouse leave
      aiGraphic.addEventListener("mouseleave", () => {
        aiTiltCard.style.setProperty("--rx", "0deg");
        aiTiltCard.style.setProperty("--ry", "0deg");
        
        const glare = aiTiltCard.querySelector(".card-glare");
        if (glare) {
          glare.style.opacity = "0";
        }
        
        if (aiFollower) {
          aiFollower.style.opacity = "0";
        }
      });
    }

    // 3D Tilt Card & Cursor Follower logic for Bento Cards
    const bentoCards = document.querySelectorAll(".bento-why-card");
    bentoCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cardWidth = rect.width;
        const cardHeight = rect.height;
        const cardCenterX = rect.left + cardWidth / 2;
        const cardCenterY = rect.top + cardHeight / 2;
        
        const angleX = -((e.clientY - cardCenterY) / (cardHeight / 2)) * 8;
        const angleY = ((e.clientX - cardCenterX) / (cardWidth / 2)) * 8;
        
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-6px)`;
        
        card.style.setProperty("--mx", `${(x / cardWidth) * 100}%`);
        card.style.setProperty("--my", `${(y / cardHeight) * 100}%`);
        
        const glow = card.querySelector(".bento-glow-bg");
        if (glow) {
          glow.style.opacity = "1";
        }
      });
      
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        const glow = card.querySelector(".bento-glow-bg");
        if (glow) {
          glow.style.opacity = "0";
        }
      });
    });

    // 3D Tilt Card & Cursor Follower logic for Service Cards
    const serviceCards = document.querySelectorAll(".service-card");
    serviceCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cardWidth = rect.width;
        const cardHeight = rect.height;
        const cardCenterX = rect.left + cardWidth / 2;
        const cardCenterY = rect.top + cardHeight / 2;
        
        const angleX = -((e.clientY - cardCenterY) / (cardHeight / 2)) * 8;
        const angleY = ((e.clientX - cardCenterX) / (cardWidth / 2)) * 8;
        
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-6px)`;
        
        card.style.setProperty("--mx", `${(x / cardWidth) * 100}%`);
        card.style.setProperty("--my", `${(y / cardHeight) * 100}%`);
        
        const glow = card.querySelector(".service-glow-bg");
        if (glow) {
          glow.style.opacity = "1";
        }
      });
      
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        const glow = card.querySelector(".service-glow-bg");
        if (glow) {
          glow.style.opacity = "0";
        }
      });
    });

    // 3D Tilt Card & Cursor Follower logic for Portfolio Cards
    const portfolioCards = document.querySelectorAll(".portfolio-card");
    portfolioCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cardWidth = rect.width;
        const cardHeight = rect.height;
        const cardCenterX = rect.left + cardWidth / 2;
        const cardCenterY = rect.top + cardHeight / 2;
        
        const angleX = -((e.clientY - cardCenterY) / (cardHeight / 2)) * 8;
        const angleY = ((e.clientX - cardCenterX) / (cardWidth / 2)) * 8;
        
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-6px)`;
        
        card.style.setProperty("--mx", `${(x / cardWidth) * 100}%`);
        card.style.setProperty("--my", `${(y / cardHeight) * 100}%`);
        
        const glow = card.querySelector(".portfolio-glow-bg");
        if (glow) {
          glow.style.opacity = "1";
        }
      });
      
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        const glow = card.querySelector(".portfolio-glow-bg");
        if (glow) {
          glow.style.opacity = "0";
        }
      });
    });

    // 3D Tilt Card & Cursor Follower logic for Testimonials Slider Card
    const testCard = document.getElementById("testimonials-slider-card");
    if (testCard) {
      testCard.addEventListener("mousemove", (e) => {
        const rect = testCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cardWidth = rect.width;
        const cardHeight = rect.height;
        const cardCenterX = rect.left + cardWidth / 2;
        const cardCenterY = rect.top + cardHeight / 2;
        
        const angleX = -((e.clientY - cardCenterY) / (cardHeight / 2)) * 4;
        const angleY = ((e.clientX - cardCenterX) / (cardWidth / 2)) * 4;
        
        testCard.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
        
        testCard.style.setProperty("--mx", `${(x / cardWidth) * 100}%`);
        testCard.style.setProperty("--my", `${(y / cardHeight) * 100}%`);
        
        const glow = testCard.querySelector(".testimonials-slider-glow");
        if (glow) {
          glow.style.opacity = "1";
        }
      });
      
      testCard.addEventListener("mouseleave", () => {
        testCard.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
        const glow = testCard.querySelector(".testimonials-slider-glow");
        if (glow) {
          glow.style.opacity = "0";
        }
      });
    }

    // 3D Tilt Card & Cursor Follower logic for Tech Cards
    const techCards = document.querySelectorAll(".tech-card");
    techCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cardWidth = rect.width;
        const cardHeight = rect.height;
        const cardCenterX = rect.left + cardWidth / 2;
        const cardCenterY = rect.top + cardHeight / 2;
        
        const angleX = -((e.clientY - cardCenterY) / (cardHeight / 2)) * 8;
        const angleY = ((e.clientX - cardCenterX) / (cardWidth / 2)) * 8;
        
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-4px)`;
        
        card.style.setProperty("--mx", `${(x / cardWidth) * 100}%`);
        card.style.setProperty("--my", `${(y / cardHeight) * 100}%`);
        
        const glow = card.querySelector(".tech-card-glow");
        if (glow) {
          glow.style.opacity = "1";
        }
      });
      
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        const glow = card.querySelector(".tech-card-glow");
        if (glow) {
          glow.style.opacity = "0";
        }
      });
    });

    // Cursor Follower logic for CTA Section Card
    const ctaCard = document.getElementById("cta-section-card");
    const ctaFollower = document.getElementById("cta-glow-follower");
    if (ctaCard && ctaFollower) {
      ctaCard.addEventListener("mousemove", (e) => {
        const rect = ctaCard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ctaFollower.style.left = `${x}px`;
        ctaFollower.style.top = `${y}px`;
        ctaFollower.style.opacity = "1";
      });
      
      ctaCard.addEventListener("mouseleave", () => {
        ctaFollower.style.opacity = "0";
      });
    }
  }
}

// =========================================================================
// 5. Global Modals & Modal UI Open Actions
// =========================================================================

// --- Portfolio Modal Handlers ---
// --- Portfolio Modal Handlers (Removed for Single Page) ---

// --- Blog Modal Handlers ---
window.openBlogModal = function(id) {
  const post = BLOG_DATA.find(b => b.id === id);
  if (!post) return;
  
  const modal = document.getElementById("blog-detail-modal");
  const area = document.getElementById("blog-modal-content-area");
  
  area.innerHTML = `
    <button class="modal-close" onclick="closeBlogModal()"><i class="bx bx-x" style="font-size: 1.8rem;"></i></button>
    <div style="background: ${post.image}; height: 200px; border-radius: var(--radius-md) var(--radius-md) 0 0; margin: -2.5rem -2.5rem 2rem -2.5rem; display: flex; align-items: center; justify-content: center; position: relative;">
      <h3 style="color:#fff; font-size:1.85rem; text-align:center; text-shadow:0 4px 10px rgba(0,0,0,0.3); padding: 1.5rem;">${post.title}</h3>
    </div>
    
    <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--border-color);">
      <img src="${post.authorImage}" alt="${post.author}" class="blog-author-img" style="width: 48px; height: 48px;">
      <div>
        <h5 style="margin: 0;">${post.author}</h5>
        <span style="font-size: 0.8rem; color: var(--text-muted);">${post.category} &bull; ${post.date}</span>
      </div>
    </div>
    
    <div style="line-height: 1.8; color: var(--text-main); font-size: 1.05rem;">
      <p style="font-weight: 600; margin-bottom: 1rem; font-size: 1.15rem; line-height: 1.6;">${post.excerpt}</p>
      <p>${post.content}</p>
      <p style="margin-top: 1.5rem;">We have implemented solutions similar to these guidelines for international projects. If you would like to explore how to apply these standards to your code system, reach out to our solutions engineers.</p>
    </div>
    
    <div style="margin-top: 2.5rem; text-align: right;">
      <a href="#contact" onclick="closeBlogModal()" class="btn btn-primary">Speak to an Expert</a>
    </div>
  `;
  
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
};

window.closeBlogModal = function() {
  const modal = document.getElementById("blog-detail-modal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
};

// --- Career Application Modal Handlers ---
window.openApplicationModal = function(id, title) {
  const modal = document.getElementById("app-modal");
  document.getElementById("modal-job-title").innerText = title;
  document.getElementById("app-position-id").value = id;
  
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
};

window.closeApplicationModal = function() {
  const modal = document.getElementById("app-modal");
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
};

// =========================================================================
// 6. Global Site Widgets & Handlers (Theme, Scroll, Chatbot, Cookie)
// =========================================================================

function initGlobalControls() {
  // Header scrolled class toggle
  const header = document.getElementById("main-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile Drawer toggles
  const burgerBtn = document.getElementById("burger-menu-btn");
  const navMenu = document.getElementById("nav-menu");
  
  if (burgerBtn) {
    burgerBtn.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      const icon = burgerBtn.querySelector("i");
      icon.className = navMenu.classList.contains("active") ? "bx bx-x" : "bx bx-menu";
      
      // Close all submenus when closing the mobile menu
      if (!navMenu.classList.contains("active")) {
        document.querySelectorAll(".nav-item").forEach(item => {
          item.classList.remove("active");
        });
      }
    });
  }

  // Mobile submenu accordion toggles
  document.querySelectorAll(".nav-item").forEach(item => {
    const link = item.querySelector(".nav-link");
    const submenu = item.querySelector(".mega-menu");
    if (submenu && link) {
      link.addEventListener("click", (e) => {
        if (window.innerWidth <= 1200) {
          e.preventDefault();
          item.classList.toggle("active");
        }
      });
    }
  });

  // Navigation Pill Dock logic (desktop only) - locked to active item
  const slidingPill = document.getElementById("nav-sliding-pill");
  const navList = document.getElementById("nav-menu");

  if (navList && slidingPill) {
    // Initial paint and resize binding
    updateSlidingPill();
  }

  // Initial call and resize binding
  setTimeout(updateSlidingPill, 200);
  window.addEventListener("resize", updateSlidingPill);

  // Theme Toggler Action
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  
  const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
  const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

  // Load saved theme preference
  const savedTheme = localStorage.getItem("site_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  
  function updateLogos(theme) {
    const logos = document.querySelectorAll(".logo img");
    logos.forEach(img => {
      if (theme === "dark") {
        img.src = "logo_dark_mood.png";
      } else {
        img.src = "logo.png";
      }
    });
  }
  updateLogos(savedTheme);

  if (themeIcon) {
    themeIcon.innerHTML = savedTheme === "light" ? moonIcon : sunIcon;
  }
  
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const targetTheme = currentTheme === "light" ? "dark" : "light";
      
      document.documentElement.setAttribute("data-theme", targetTheme);
      localStorage.setItem("site_theme", targetTheme);
      updateLogos(targetTheme);
      if (themeIcon) {
        themeIcon.innerHTML = targetTheme === "light" ? moonIcon : sunIcon;
      }
      showToast(`Switched to ${targetTheme} theme mode.`);
    });
  }

  // Mock Language Toggler
  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const currentLang = langToggle.innerText.trim();
      const targetLang = currentLang === "EN" ? "DE" : "EN";
      langToggle.innerText = targetLang;
      showToast(`Mock Translation: Page language toggled to ${targetLang === "EN" ? "English" : "German"}.`);
    });
  }

  // Footer newsletter submission
  const newsletterForm = document.getElementById("footer-newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector("input").value;
      showToast(`Subscription successful! We've registered ${email}.`);
      newsletterForm.reset();
    });
  }

  // Scroll to Top float button visibility
  const totopBtn = document.getElementById("scroll-to-top");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      totopBtn.classList.add("active");
    } else {
      totopBtn.classList.remove("active");
    }
  });
  
  if (totopBtn) {
    totopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Cookie Consent check
  const cookieBanner = document.getElementById("cookie-banner");
  const isCookieAccepted = localStorage.getItem("cookie_consent");
  
  if (!isCookieAccepted && cookieBanner) {
    setTimeout(() => {
      cookieBanner.classList.add("active");
    }, 1500);
  }
  
  document.getElementById("cookie-accept").addEventListener("click", () => {
    localStorage.setItem("cookie_consent", "accepted");
    cookieBanner.classList.remove("active");
    showToast("Cookie preferences configured.");
  });
  
  document.getElementById("cookie-decline").addEventListener("click", () => {
    localStorage.setItem("cookie_consent", "declined");
    cookieBanner.classList.remove("active");
    showToast("Cookies declined.");
  });

  // Simulated Live Chat Widget
  const chatToggle = document.getElementById("chat-toggle");
  const chatWidget = document.getElementById("chat-widget");
  const chatClose = document.getElementById("chat-close");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-msg-input");
  const chatContainer = document.getElementById("chat-msg-container");
  
  if (chatToggle) {
    chatToggle.addEventListener("click", () => {
      chatWidget.classList.toggle("active");
      const icon = chatToggle.querySelector("i");
      icon.className = chatWidget.classList.contains("active") ? "bx bx-x" : "bx bx-chat";
    });
    
    chatClose.addEventListener("click", () => {
      chatWidget.classList.remove("active");
      const icon = chatToggle.querySelector("i");
      icon.className = "bx bx-chat";
    });
  }

  if (chatForm) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const userText = chatInput.value.trim();
      if (!userText) return;
      
      // Append user msg
      appendChatMessage("user", userText);
      chatInput.value = "";
      
      // Simulate Bot response
      setTimeout(() => {
        const query = userText.toLowerCase();
        let reply = "I'm a virtual helper. If you'd like to outline a project, navigate to our <a href='#contact' style='color:var(--color-primary);font-weight:700;'>Contact page</a> or book a quote!";
        
        if (query.includes("quote") || query.includes("pricing") || query.includes("price") || query.includes("cost")) {
          reply = "You can view standard estimates on our <a href='#pricing' style='color:var(--color-primary);font-weight:700;'>Pricing page</a>. We also offer custom scoping quotes.";
        } else if (query.includes("services") || query.includes("develop") || query.includes("app")) {
          reply = "We offer Website Development, Custom Web Apps, Mobile Apps (iOS/Android), UI/UX design, and AI integrations. Read detail sheets on our <a href='#services' style='color:var(--color-primary);font-weight:700;'>Services Hub</a>.";
        } else if (query.includes("hire") || query.includes("job") || query.includes("career")) {
          reply = "We are currently hiring developers and designers. Submit your resume on our <a href='#careers' style='color:var(--color-primary);font-weight:700;'>Careers workspace</a>.";
        } else if (query.includes("hello") || query.includes("hi") || query.includes("hey")) {
          reply = "Hello there! 👋 Let me know what information you are searching for today.";
        }
        
        appendChatMessage("bot", reply);
      }, 800);
    });
  }

  function appendChatMessage(sender, text) {
    const msg = document.createElement("div");
    msg.className = `chat-msg ${sender}`;
    msg.innerHTML = text;
    chatContainer.appendChild(msg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }
}

// =========================================================================
// 7. Toast Notification Handler
// =========================================================================

function showToast(message) {
  const toast = document.getElementById("app-toast");
  const text = document.getElementById("toast-text");
  
  if (toast) {
    text.innerText = message;
    toast.classList.add("active");
    
    setTimeout(() => {
      toast.classList.remove("active");
    }, 3500);
  }
}

// =========================================================================
// 8. Secondary Views (Legal, Sitemap, general FAQs)
// =========================================================================

function privacyView() {
  return `
    <section class="section" style="padding-top: 4rem;">
      <div class="container" style="max-width: 800px;">
        <span class="section-tag">Legal Operations</span>
        <h1 style="margin-bottom: 2rem;">Privacy Policy</h1>
        <p style="font-size: 1.1rem; margin-bottom: 1.5rem; color: var(--text-main);">Last Updated: July 5, 2026</p>
        
        <div style="display: flex; flex-direction: column; gap: 2rem; line-height: 1.7; color: var(--text-muted);">
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">1. Data Collection</h3>
            <p>We collect direct corporate identification records, email addresses, phone channels, and project details submitted through our scoping forms or simulated chat assistant. These values are used to coordinate software consultations.</p>
          </div>
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">2. Utilization of Data</h3>
            <p>Any details supplied to Rifshin Technologies are strictly confidential. We utilize details to compile estimations, configure SLA maintenance support agreements, and send technology alerts if you subscribed to our newsletter.</p>
          </div>
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">3. Secure Storage</h3>
            <p>Our database utilizes encrypted storage policies, secure access keys, and server boundaries to safeguard information from external exposures. We do not sell or trade private details with advertising brokers.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function termsView() {
  return `
    <section class="section" style="padding-top: 4rem;">
      <div class="container" style="max-width: 800px;">
        <span class="section-tag">Legal Operations</span>
        <h1 style="margin-bottom: 2rem;">Terms of Service</h1>
        <p style="font-size: 1.1rem; margin-bottom: 1.5rem; color: var(--text-main);">Last Updated: July 5, 2026</p>
        
        <div style="display: flex; flex-direction: column; gap: 2rem; line-height: 1.7; color: var(--text-muted);">
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">1. Scope of Work</h3>
            <p>Rifshin Technologies supplies website, web application, mobile app, and AI development services. Scope details, timelines, checkin intervals, and milestones are documented in individual Project Level Agreements (PLAs).</p>
          </div>
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">2. Intellectual Property</h3>
            <p>Unless outlined otherwise in your custom contract, ownership of code outputs and assets transfers fully to the client organization once all milestone payments are fulfilled.</p>
          </div>
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">3. Warranties & Liabilities</h3>
            <p>We write clean code conforming to global compliance and safety frameworks. We coordinate bug fixing cycles during the initial 30-day post-launch support phase, as detailed in our pricing plans.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function cookiesView() {
  return `
    <section class="section" style="padding-top: 4rem;">
      <div class="container" style="max-width: 800px;">
        <span class="section-tag">Legal Operations</span>
        <h1 style="margin-bottom: 2rem;">Cookie Policy</h1>
        <p style="font-size: 1.1rem; margin-bottom: 1.5rem; color: var(--text-main);">Last Updated: July 5, 2026</p>
        
        <div style="display: flex; flex-direction: column; gap: 2rem; line-height: 1.7; color: var(--text-muted);">
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">What are Cookies?</h3>
            <p>Cookies are small text structures saved on your device's memory. We utilize them to enable critical site security features and save settings preference tags (such as your Dark/Light theme mode selection).</p>
          </div>
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">Essential Cookies</h3>
            <p>These configurations are required to support navigation routing, prevent page errors, and safeguard form submissions. Disabling these via browser options might block page routing features.</p>
          </div>
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 0.75rem;">Performance & Analytics</h3>
            <p>We load light analytical counters to evaluate visitor frequencies and monitor script loading metrics, ensuring that our core web vitals remain Stripe-level fast.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function sitemapView() {
  return `
    <section class="section" style="padding-top: 4rem;">
      <div class="container" style="max-width: 800px;">
        <span class="section-tag">Navigation Index</span>
        <h1 style="margin-bottom: 2rem;">Website Sitemap</h1>
        
        <div class="grid-2" style="margin-top: 2rem; align-items: start; gap: 3rem;">
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Core Pages</h3>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.75rem; font-size: 1.05rem;">
              <li><a href="#home" style="color: var(--color-primary); font-weight: 600;">Home Page</a></li>
              <li><a href="#about" style="color: var(--color-primary); font-weight: 600;">About Us</a></li>
              <li><a href="#services" style="color: var(--color-primary); font-weight: 600;">Services Hub</a></li>
              <li><a href="#portfolio" style="color: var(--color-primary); font-weight: 600;">Project Portfolio</a></li>
              <li><a href="#pricing" style="color: var(--color-primary); font-weight: 600;">Pricing Plans</a></li>
              <li><a href="#blog" style="color: var(--color-primary); font-weight: 600;">Latest Blog Articles</a></li>
              <li><a href="#careers" style="color: var(--color-primary); font-weight: 600;">Careers Workspace</a></li>
              <li><a href="#contact" style="color: var(--color-primary); font-weight: 600;">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h3 style="color: var(--text-main); margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Services Index</h3>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.75rem; font-size: 0.95rem;">
              <li><a href="#services/web-dev">Website Development</a></li>
              <li><a href="#services/custom-web-apps">Custom Web Applications</a></li>
              <li><a href="#services/mobile-apps">Mobile App Development</a></li>
              <li><a href="#services/ui-ux">UI/UX Design Systems</a></li>
              <li><a href="#services/e-commerce">E-Commerce Platforms</a></li>
              <li><a href="#services/saas-dev">SaaS Platform Engineering</a></li>
              <li><a href="#services/api-integration">API Integrations</a></li>
              <li><a href="#services/erp-crm">ERP & CRM Solutions</a></li>
              <li><a href="#services/ai-integration">AI Integrations</a></li>
              <li><a href="#services/maintenance">Maintenance & Support Care</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}

function faqView() {
  return `
    <section class="section" style="padding-top: 4rem;">
      <div class="container" style="max-width: 800px;">
        <span class="section-tag">Help Center</span>
        <h1 style="margin-bottom: 2.5rem;">General Frequently Asked Questions</h1>
        
        <div class="faq-container" style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div class="glass-card">
            <h4 style="margin-bottom: 0.5rem;">What is your software onboarding timeline?</h4>
            <p style="color: var(--text-muted);">Typically, we scope your guidelines and build detailed wireframes within 1 to 2 weeks. Coding iterations begin immediately after visual validation.</p>
          </div>
          <div class="glass-card">
            <h4 style="margin-bottom: 0.5rem;">How do you coordinate remote operations?</h4>
            <p style="color: var(--text-muted);">We integrate directly with your engineering Slack channels or Jira boards. We deliver weekly staging reports and code commits so you see continuous progress.</p>
          </div>
          <div class="glass-card">
            <h4 style="margin-bottom: 0.5rem;">Do you support ongoing system support SLAs?</h4>
            <p style="color: var(--text-muted);">Yes. We provide monthly maintenance contracts covering routine updates, security patches, backups, and Sentry monitoring alerts.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

