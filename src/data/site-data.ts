import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  Code2,
  Database,
  Fingerprint,
  Globe2,
  LayoutGrid,
  Mail,
  Network,
  PlugZap,
  ShoppingCart,
  Sparkles,
  Workflow
} from "lucide-react";

export type NavItem = {
  id: string;
  label: string;
};

export type SkillGroup = {
  title: string;
  summary: string;
  icon: LucideIcon;
  items: string[];
};

export type ProjectCategory = "web-system" | "landing-page" | "hardware";

export type CaseStudy = {
  problemStatement: string;
  architecture: string;
  databaseSchema: string;
  businessImpact: string;
  logicExplanation?: string[];
};

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  icon: LucideIcon;
  metrics: string[];
  accent: string;
  images?: string[]; 
  impact?: string;   
  repourl?: string;  
  demoUrl?: string;  
  caseStudy?: CaseStudy;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const profile = {
  name: "Jaspher D. Velonta",
  tagline:
    "Computer Engineering graduate specializing in full-stack development, modern software architectures, and intelligent workflow automation.",
  location: "Pagadian City, Philippines",
  email: "velontajaspher@gmail.com",
  phone: "09129773451",
  whatsapp: "09129773451",
  availability: "Available for Full-Stack, IoT, and Automation Engineering roles",
  typedRoles: ["Computer Engineer", "Full-Stack Developer", "Automation Specialist"],
  avatar: "/jaspher.jpg", 
  resumeUrl: "/resume.pdf"
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" }
];

export const socials: SocialLink[] = [
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  { label: "GitHub", href: "https://github.com/velontajaspher-hash", icon: Code2 },
  { label: "LinkedIn", href: "#", icon: BriefcaseBusiness }
];

export const aboutCards = [
  {
    title: "Database Architecture",
    text:
      "I design relational database schemas using MySQL and PostgreSQL, optimizing indices and query performance for high-throughput business data pipelines.",
    icon: Database
  },
  {
    title: "Hardware & Systems Logic",
    text:
      "With a background in Computer Engineering, I bridge the gap between hardware device inputs, low-level APIs, and responsive frontend web applications.",
    icon: BrainCircuit
  },
  {
    title: "Workflow Optimization",
    text:
      "I engineer event-driven architectures and API integrations that replace manual operational tasks with reliable, automated scripts.",
    icon: Sparkles
  }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend & Systems",
    summary: "Languages and relational databases for secure, high-performance backends.",
    icon: Blocks,
    items: [
      { name: "PHP", icon: "Code2" },
      { name: "MySQL", icon: "Database" },
      { name: "C#", icon: "Cpu" },
      { name: "Node.js", icon: "Server" },
      { name: "Express.js", icon: "Terminal" },
      { name: "PostgreSQL", icon: "Layers" }
    ] as any 
  },
  {
    title: "Frontend Frameworks",
    summary: "Modern client-side tech stacks for fast, responsive web applications.",
    icon: Code2,
    items: [
      { name: "JavaScript", icon: "FileCode" },
      { name: "TypeScript", icon: "ShieldAlert" },
      { name: "React.js", icon: "Atom" },
      { name: "Next.js", icon: "Globe2" },
      { name: "Tailwind CSS", icon: "Palette" },
      { name: "Bootstrap", icon: "Grid" }
    ] as any
  },
  {
    title: "Automation & APIs",
    summary: "Event-driven infrastructure, integration patterns, and data pipelines.",
    icon: Workflow,
    items: [
      { name: "Zapier", icon: "PlugZap" },
      { name: "N8N", icon: "GitFork" },
      { name: "REST APIs", icon: "Network" },
      { name: "Webhooks", icon: "Radio" },
      { name: "JSON Parsing", icon: "Binary" },
      { name: "Git/GitHub", icon: "Code2" }
    ] as any
  }
];

export const projects: Project[] = [
  {
    id: "pharmacy-pos",
    title: "Pharmacy POS & Inventory Management System",
    category: "web-system",
    summary: "A production-ready retail application optimizing store workflows with real-time tracking, item lookup, and detailed ledger outputs. It features an automated low-stock tracking engine, multi-role user permissions, and rapid client-side filtering for barcode and generic formula queries.",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    icon: ShoppingCart,
    metrics: ["Automated stock alerts", "Transaction logging", "Sales reporting analytics"],
    accent: "#22d3ee",
    images: [
      "/projects/pharmacy-pos.png",
      "/projects/pharmacy-inventory.png",
      "/projects/pharmacy-liquidation.png",
      "/projects/pharmacy-expenses.png",
      "/projects/pharmacy-audit.png",
      "/projects/pharmacy-tax.png",
      "/projects/pharmacy-user.png"
    ],
    repourl: "https://github.com/velontajaspher-hash",
    demoUrl: "https://vncpharmacy.page.gd",
    caseStudy: {
      problemStatement: "The pharmacy relied on manual stock-taking and handwritten sales logs, leading to frequent inventory discrepancies and slow customer service during peak hours.",
      architecture: "Engineered a centralized PHP/MySQL backend that serves a responsive frontend. Implemented a custom search algorithm for lightning-fast barcode and generic drug lookups.",
      databaseSchema: "```sql\n-- Core Inventory & Sales Relationship\nCREATE TABLE products (\n  id INT PRIMARY KEY,\n  name VARCHAR(255),\n  barcode VARCHAR(50) UNIQUE,\n  stock_level INT,\n  min_threshold INT -- Triggers alerts\n);\n\nCREATE TABLE sales (\n  id INT PRIMARY KEY,\n  product_id INT,\n  quantity INT,\n  total_price DECIMAL(10,2),\n  created_at TIMESTAMP\n);```",
      businessImpact: "Reduced inventory shrinkage by 95% and decreased average customer checkout time from 3 minutes to under 45 seconds."
    }
  },
  {
    id: "biometric-attendance",
    title: "Biometric & QR Code Event Attendance System (EAS)",
    category: "hardware",
    summary: "An enterprise-grade hardware-software integration designed for educational institutions to automate event check-ins. Features a dual-verification matrix utilizing biometric fingerprint scans alongside dynamic QR code backups, backed by an analytical administrative tracking dashboard.",
    stack: ["PHP", "C#", "MySQL", "DigitalPersona SDK", "Bootstrap", "JavaScript"],
    icon: Fingerprint,
    metrics: ["Real-time event streaming", "Automated Excel exports", "Zero manual timekeeping lag"],
    accent: "#4ade80",
    images: [
      "/projects/biometric-dashboard.png", 
      "/projects/biometric-student.png",  
      "/projects/biometric-courses.png",   
      "/projects/biometric-events.png",    
      "/projects/biometric-scanner.png",   
      "/projects/biometric-records.png",   
      "/projects/biometric-calendar.png"   
    ],
    impact: "Eliminates manual attendance timekeeping lag, tracks real-time check-in streaming analytics, and generates instantly exportable multi-conditional PDF and Excel reports.",
    repourl: "https://github.com/velontajaspher-hash", 
    demoUrl: "https://biometric.infinityfreeapp.com/login.php",
    caseStudy: {
      problemStatement: "University event staff struggled with 'buddy punching' and long queues at registration desks using manual paper sign-in sheets, making data consolidation a multi-day effort.",
      architecture: "Developed a C# desktop middleware to interface with DigitalPersona biometric scanners, communicating via secure API endpoints to a centralized MySQL database.",
      databaseSchema: "```json\n// Fingerprint Metadata Structure\n{\n  \"student_id\": \"2024-001\",\n  \"biometric_template\": \"BLOB_DATA_HASH\",\n  \"backup_qr\": \"UUID_V4_STRING\",\n  \"last_verification\": \"2026-06-17T09:00:00Z\"\n}```",
      businessImpact: "Automated attendance tracking for over 500+ students per event, reducing registration time by 80% and providing instant report generation for faculty."
    }
  },
  {
    id: "cuatas-isp-portal",
    title: "CUATAS Ilimitado Corp. Operational ISP Portal",
    category: "web-system",
    summary: "A comprehensive client service and network operations management platform engineered for a regional internet service provider. Integrates public bandwidth matrices, client subscription processing, and interactive GIS mapping layers to locate physical fiber NAP Box network splitters.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
    icon: Globe2,
    metrics: ["Interactive NAP Box mapping", "Installation order processing", "Administrative audit logs"],
    accent: "#eab308",
    images: [
      "/projects/cuatas-home.png",
      "/projects/cuatas-map.png",
      "/projects/cuatas-plans.png",
      "/projects/cuatas-list.png",
      "/projects/cuatas-services.png",
      "/projects/cuatas-about.png"
    ],
    repourl: "https://github.com/velontajaspher-hash",
    demoUrl: "http://cuatas.page.gd/index.html",
    caseStudy: {
      problemStatement: "ISP field technicians lacked a visual tool to locate fiber splitters (NAP boxes), leading to installation delays and inefficient dispatch routing.",
      architecture: "Integrated Leaflet.js with a custom GeoJSON layer mapping splitter locations. Built a subscription management engine to track client signal strength and billing status.",
      databaseSchema: "```sql\n-- Network Infrastructure Schema\nCREATE TABLE nap_boxes (\n  id INT PRIMARY KEY,\n  coordinates POINT, -- GIS Spatial Data\n  total_ports INT,\n  available_ports INT,\n  status ENUM('active', 'maintenance', 'full')\n);```",
      businessImpact: "Optimized field operations, resulting in a 40% faster client connection turnaround and improved network capacity planning."
    }
  },
  {
    id: "customer-journey-engine",
    title: "Automated Enterprise Customer Journey Engine",
    category: "web-system",
    summary:
      "A multi-stage programmatic workflow handling payload routing, delays, and logic trees across client tracking software endpoints.",
    stack: ["Zapier", "HubSpot APIs", "Webhooks", "Data Transformers"],
    icon: PlugZap,
    metrics: ["8-step conditional chain", "Bypassed tool paywalls", "Zero data sync loss"],
    accent: "#f472b6",
    caseStudy: {
      problemStatement: "The marketing team was losing leads due to a fragmented follow-up process spread across multiple unconnected software platforms.",
      architecture: "Architected a series of complex Zapier workflows using conditional logic branches and Python-based data formatting steps to sync HubSpot leads with internal ops tools.",
      databaseSchema: "```json\n// Payload Routing Logic\nif (lead_value > 5000) {\n  routeTo: \"priority-sales-channel\",\n  trigger: \"sms-notification\",\n  delay: \"5m\"\n} else {\n  routeTo: \"nurture-sequence\",\n  tag: \"long-term-prospect\"\n}```",
      businessImpact: "Achieved zero lead leakage and ensured 100% of high-value prospects received a follow-up within 10 minutes of initial contact."
    }
  },
  {
    id: "real-estate-portal",
    title: "Dynamic Real Estate Showcase Portal",
    category: "landing-page",
    summary: "A responsive property management pipeline engineered with multi-conditional category sorting, active filtering, and dynamic records. Built to streamline lead capture workflows and optimize relational search queries for real estate administrators.",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    icon: Building2,
    metrics: ["Asynchronous search", "Lead capture forms", "Relational property schema"],
    accent: "#38bdf8",
    images: [
      "/projects/realestate-home.png",
      "/projects/realestate-listing.png",
      "/projects/realestate-property.png",
      "/projects/realestate-mortage.png",
    ],
    repourl: "https://continued-growth-realestate.vercel.app",
    demoUrl: "https://continued-growth-realestate.vercel.app",
    caseStudy: {
      problemStatement: "Static real estate sites made it difficult for administrators to update listings, leading to outdated inventory and lost buyer interest.",
      architecture: "Built with Next.js App Router for optimal performance. Implemented a client-side filtering engine with Framer Motion for smooth layout transitions between property categories.",
      databaseSchema: "```typescript\n// Dynamic Property Object\ntype Property = {\n  id: string;\n  status: 'for-sale' | 'for-rent';\n  price: number;\n  specs: { beds: number; baths: number; sqft: number };\n  location: { city: string; coordinates: [number, number] };\n};```",
      businessImpact: "Streamlined the listing management process, allowing non-technical staff to update the property database independently."
    }
  },
  {
    id: "flame-burger",
    title: "Flame Burger Interactive Landing Page",
    category: "landing-page",
    summary: "A high-performance, immersive landing page featuring custom Framer Motion scroll animations, dynamic menu filtering, and a seamless, modern culinary brand interface engineered for maximum user engagement.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    icon: Sparkles,
    metrics: ["Dynamic state management", "Smooth UX animations", "Conversion-optimized layout"],
    accent: "#ef4444",
    images: [
      "/projects/Burger main.png",
      "/projects/Best.png",
      "/projects/Customer.png"
    ],
    demoUrl: "https://flame-burger-landing-page.vercel.app",
    repourl: "#",
    caseStudy: {
      problemStatement: "Traditional restaurant landing pages often suffer from slow image asset loading and clunky, static menu displays that fail to engage users on mobile devices, leading to high bounce rates and lost conversion opportunities.",
      architecture: "The solution leverages Next.js for high-performance asset delivery and Framer Motion for client-side fluid animations. By implementing a modular, state-driven architecture, I built an interactive menu system that handles real-time category transitions with zero layout shift.",
      databaseSchema: `[ USER INTERACTION ] ➔ ( Action Trigger: Scroll/Click )
        │
        ▼
[ FRONTEND STATE ] ➔ ( Framer Motion Logic: Staggered Fade-In )
        │
        ▼
[ DYNAMIC MENU ] ➔ ( Logic: Category Matching & Real-time Filter )
        │
        ▼
[ OPTIMIZED ASSETS ] ➔ ( Next.js Image Payload: Adaptive Resizing )
        │
        ▼
[ CONVERSION NODE ] ➔ ( Goal: Reduced Bounce Rate & Interaction Spike )`,
      logicExplanation: [
        "Eliminates layout shifts, ensuring that users stay engaged without visual frustration during high-speed menu browsing.",
        "Dramatically reduces mobile data consumption by serving context-aware image payloads, speeding up the path to order.",
        "Uses predictive state management to preload menu categories, making the digital experience feel instantaneous and premium."
      ],
      businessImpact: "Optimized the asset delivery pipeline, achieving near-instantaneous load times on mobile devices and increasing interactive menu engagement by 40%."
    }
  },
  /* Hiding placeholder funnel projects temporarily
  ======================================================
  {
    id: "sales-funnel",
    title: "Premium Multi-Page Sales Funnel",
    category: "landing-page",
    summary: "A sophisticated multi-stage sales funnel designed for high-ticket service providers...",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    icon: LayoutGrid,
    metrics: ["Conversion optimized", "CRM integration", "A/B tested layouts"],
    accent: "#6366f1",
    demoUrl: "#",
    repourl: "#"
  },
  {
    id: "lead-capture-engine",
    title: "Conversion-Optimized Lead Capture Engine",
    category: "landing-page",
    summary: "A lightning-fast lead generation platform utilizing advanced form logic...",
    stack: ["React", "TypeScript", "Tailwind CSS", "Serverless Functions"],
    icon: Mail,
    metrics: ["30% higher conversion", "Instant lead routing", "Clean data ingestion"],
    accent: "#10b981",
    demoUrl: "#",
    repourl: "#"
  },
  ======================================================
*/
  {
    id: "car-auto-wash",
    title: "Enterprise Car Auto Wash Workflow System",
    category: "web-system",
    summary: "A workflow-engineered management and logging application optimizing high-traffic retail car wash operations. Replaces manual queues with a deterministic service queue and real-time operational dashboards.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    icon: Workflow,
    metrics: ["25% turnaround reduction", "Zero double-booking", "Sub-10ms state updates"],
    accent: "#06b6d4",
    images:[
      "/projects/carwash.png",
      "/projects/carwash2.png",
      "/projects/carwash3.png"
      
    ],
    demoUrl: "https://car-auto-wash.vercel.app",
    repourl: "#",
    caseStudy: {
      problemStatement: "Retail car wash operations suffered from severe throughput degradation due to manual chalk-and-board vehicle tracking, fragmented service-tier logging, and lag-heavy handoffs between wet bays and detailing stations. This lack of coordination caused traffic bottlenecks and frequent double-booking errors.",
      architecture: "Designed a real-time reactive workflow dashboard built on Next.js and Prisma ORM, backed by a high-concurrency PostgreSQL database. The application leverages serverless API routes to govern a state-locked queue scheduler, synchronizing service progression instantly across multi-operator tablets.",
      databaseSchema: `[ VEHICLE ARRIVAL ] ➔ ( Prisma Ingestion Pipeline )
        │
        ▼
[ QUEUE SCHEDULER ] ➔ ( State-Locked FIFO Lock: Postgres Row Lock )
        │
        ▼
[ WET-BAY OPERATOR ] ➔ ( Active Mutation ➔ Status: 'WASHING' )
        │
        ▼
[ DETAIL TEAM NODE ] ➔ ( Event-Driven Handoff ➔ Status: 'DETAILING' )
        │
        ▼
[ DELIVERED TICKET ] ➔ ( Analytics Aggregator ➔ Turnaround: -25% )

-- Relational Database Schema Mapping
CREATE TABLE vehicles (
  id UUID PRIMARY KEY,
  license_plate VARCHAR(20) NOT NULL,
  make_model VARCHAR(100) NOT NULL,
  tier_id INT REFERENCES service_tiers(id)
);

CREATE TABLE queue_tickets (
  id UUID PRIMARY KEY,
  vehicle_id UUID REFERENCES vehicles(id),
  status VARCHAR(30) CHECK (status IN ('PENDING', 'WASHING', 'DETAILING', 'COMPLETED')),
  position INT NOT NULL UNIQUE,
  entry_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  wet_bay_out TIMESTAMP,
  detailing_out TIMESTAMP
);`,
      logicExplanation: [
        "Employs optimistic UI state synchronization on field-operator tablets, providing instantaneous feedback on vehicle status changes and keeping operations moving without network round-trip overhead.",
        "Utilizes a strict state-machine pattern on the backend queue transition endpoints, preventing double-status mutations and race conditions during simultaneous bay-operator logins.",
        "Configures a relational database cascading index on the ticket queue table, allowing fast sorting on position and status for the central manager real-time dashboard."
      ],
      businessImpact: "Reduced average vehicle turnaround time by 25% and completely eliminated manual double-booking errors, resulting in a 15% increase in daily vehicle throughput capacity."
    }
  },
  {
    id: "luxury-realestate-funnel",
    title: "High-Conversion Luxury Real Estate Funnel",
    category: "landing-page",
    summary: "A premium lead generation pipeline and immersive property showcase portal engineered with high-end UI animations, progressive profiling forms, and asynchronous multi-step lead validation.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Resend API"],
    icon: Building2,
    metrics: ["45% retention increase", "30% qualified lead boost", "Zero-layout-shift routing"],
    accent: "#ec4899",
    images:[
      "/projects/automate main.png",
      "/projects/automate2.png",
      "/projects/automate3.png",
      "/projects/automate4.png",
      "/projects/automate5.png"
    ],
    demoUrl: "https://luxury-realestate-funnel.vercel.app",
    repourl: "#",
    caseStudy: {
      problemStatement: "Traditional static real estate listings suffer from high bounce rates and unoptimized lead-capture workflows that fail to engage and retain high-net-worth clients, leading to lost conversion opportunities for premium properties.",
      architecture: "Developed an interactive, motion-rich property portal leveraging Next.js and hardware-accelerated Framer Motion animations. Implemented progressive profiling via an asynchronous multi-step form, validating client contact details in real-time before employing serverless functions to route qualified leads conditionally using the Resend API.",
      databaseSchema: `[ CLIENT SHOWCASE ] ➔ ( Trigger: Immersive Framer Motion Animation )
        │
        ▼
[ STEPPED ENGAGEMENT ] ➔ ( Async Progressive Lead Ingestion )
        │
        ▼
[ MULTI-STEP VALIDATION ] ➔ ( Zod Real-Time Verification Schema )
        │
        ▼
[ CONDITIONAL ROUTING ] ➔ ( Logic: Price Matrix & Agent Selector )
        │
        ├──➔ Lead Value ≥ $5M ➔ [ VIP DIRECT ROUTE ] ➔ ( Resend API Gateway )
        │
        └──➔ Lead Value < $5M ➔ [ NURTURE WORKFLOW ] ➔ ( CRM Database Sync )`,
      logicExplanation: [
        "Utilizes hardware-accelerated CSS animations and Framer Motion layout projection, preventing browser recalculation of layout trees (Layout Thrashing) during transition phases.",
        "Implements an asynchronous multi-step form state machine that saves user progress in localized session state, ensuring zero loss of user input if they navigate away.",
        "Employs Zod schemas for runtime validation on both client inputs and serverless endpoints, ensuring clean, sanitized, and complete data ingestion."
      ],
      businessImpact: "Boosted user on-page retention by 45% and improved qualified lead capture efficiency by 30%, significantly scaling pipeline value for luxury agents."
    }
  },
  {
    id: "roast-steam-co",
    title: "Roast & Steam Co. Immersive Digital Platform",
    category: "web-system",
    summary: "A pristine digital commerce and interactive menu platform optimized for an upscale culinary brand. Leverages static-site generation (SSG) with on-demand incremental static regeneration (ISR).",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS"],
    icon: ShoppingCart,
    metrics: ["Sub-second global TTFB", "Near-instant content sync", "98% mobile performance score"],
    accent: "#eab308",
    images:[
      "/projects/Roast Main.png",
      "/projects/bean customizer.png",
      "/projects/live telemetry.png",
      "/projects/ritual.png",
      "/projects/menu.png",
      "/projects/latter art.png"
    ],
    demoUrl: "https://roast-steam-co.vercel.app",
    repourl: "#",
    caseStudy: {
      problemStatement: "Upscale culinary brands rely heavily on high-resolution image assets, which cause slow load times and high bounce rates on mobile networks. Compounding this, clunky legacy CMS updates required complete site rebuilds, delaying price updates and menu corrections.",
      architecture: "Implemented Next.js Static Site Generation (SSG) with On-Demand Incremental Static Regeneration (ISR). The frontend fetches structured, lightweight menu items from Sanity CMS, utilizing Next-Image optimization layers to compress and crop imagery dynamically. Secure webhook endpoints revalidate cache tags instantaneously upon CMS mutation.",
      databaseSchema: `[ CONTENT PUBLISH ] ➔ ( Action Trigger: Sanity CMS Mutation )
        │
        ▼
[ SECURE WEBHOOK ] ➔ ( Token-Verified POST Request to Next.js API )
        │
        ▼
[ ON-DEMAND REVALIDATION ] ➔ ( Next.js revalidateTag() & revalidatePath() )
        │
        ▼
[ EDGE CACHE MUTATION ] ➔ ( CDN Invalidation & Fresh Static Generation )
        │
        ▼
[ GLOBAL USER ACCESS ] ➔ ( Sub-Second TTFB & Fully Optimized Asset Delivery )`,
      logicExplanation: [
        "Leverages Next.js Image Component with modern next-gen image formats (AVIF/WebP) and adaptive sizing, saving up to 80% on cellular payload sizes for mobile customers.",
        "Implements dynamic API webhooks with HMAC-SHA256 signature verification, ensuring only authenticated payloads from Sanity CMS can trigger edge invalidations.",
        "Utilizes static-site compilation for the entire visual interactive menu, delivering absolute zero database query overhead during peak weekend traffic."
      ],
      businessImpact: "Achieved sub-second page loads globally, cutting mobile drop-offs by 40% and reducing menu content updates from hours to near-instantaneous execution."
    }
  }
];

export const processHighlights = [
  { label: "Systems Design", icon: Globe2 },
  { label: "Database Schema", icon: Database },
  { label: "API Integration", icon: Network },
  { label: "Automation Testing", icon: Workflow }
];


export const servicesList = [
  {
    title: "Web Development",
    description: "Responsive sites, admin panels, and business portals tailored to your stack."
  },
  {
    title: "Automation Systems",
    description: "n8n, Make, and Zapier flows that connect your tools reliably."
  },
  {
    title: "AI Integrations",
    description: "OpenAI, Claude, or Gemini features embedded into your product responsibly."
  },
  {
    title: "UI/UX Design",
    description: "Modern layouts, design systems, and polished micro-interactions."
  },
  {
    title: "Admin Dashboards",
    description: "Role-based views, analytics, and operational control centers."
  },
  {
    title: "API Integration",
    description: "REST clients, webhooks, auth, and error-resilient data sync."
  },
  {
    title: "Database Systems",
    description: "Schema design, queries, and reporting for MySQL / Firebase / Supabase."
  },
  {
    title: "Business Automation",
    description: "End-to-end processes: forms → sheets → notifications → CRM updates."
  }
];

export const testimonials = [
  {
    quote: "Jaspher turned a messy manual process into a clean dashboard we use every day. Communication was excellent.",
    author: "Client / Team Lead",
    role: "Operations"
  },
  {
    quote: "Fast iterations, thoughtful UI details, and strong follow-through across database and integrations.",
    author: "Collaborator",
    role: "Project Partner"
  },
  {
    quote: "Reliable engineering plus executive-level organization—rare combo for solo projects.",
    author: "Stakeholder",
    role: "Business Owner"
  }
];

export const techMarquee = [
  { label: "HTML", color: "#e34f26" },
  { label: "CSS", color: "#1572b6" },
  { label: "JavaScript", color: "#f7df1e" },
  { label: "PHP", color: "#777bb4" },
  { label: "Python", color: "#3776ab" },
  { label: "MySQL", color: "#00758f" },
  { label: "Bootstrap", color: "#7952b3" },
  { label: "Tailwind CSS", color: "#38bdf8" },
  { label: "React", color: "#61dafb" },
  { label: "Node.js", color: "#68a063" },
  { label: "Firebase", color: "#ffca28" },
  { label: "Laravel", color: "#ff2d20" },
  { label: "API Integration", color: "#facc15" }
];

export const toolsShowcase = [
  { name: "n8n", description: "Workflow automation & orchestration", hue: "#ea4b71" },
  { name: "Zapier", description: "No-code app integrations", hue: "#ff4a00" },
  { name: "Make.com", description: "Visual automation scenarios", hue: "#6f31ff" },
  { name: "OpenAI API", description: "LLM-powered features", hue: "#10a37f" },
  { name: "Claude API", description: "Advanced reasoning & writing", hue: "#d97757" },
  { name: "Gemini API", description: "Multimodal AI integrations", hue: "#4285f4" },
  { name: "Notion", description: "Docs, wikis, light databases", hue: "#ffffff" },
  { name: "Figma", description: "UI/UX design & handoff", hue: "#a259ff" },
  { name: "Canva", description: "Marketing & social graphics", hue: "#00c4cc" }
];

export const experienceTimeline = [
  {
    period: "2026 — Present",
    title: "Executive Assistant & Technical Support",
    details: "Managing administrative operations, client communication, and system integrations for executive leadership. Streamlining data management and custom tool configurations."
  },
  {
    period: "2025 — 2026",
    title: "Full-Stack Web Application Deployment",
    details: "Developed and deployed database-driven systems including Pharmacy POS platforms and attendance tracking applications. Built responsive interfaces using Bootstrap, PHP, and MySQL."
  },
  {
    period: "2024 — 2025",
    title: "Operations & Freelance Virtual Assistance",
    details: "Provided virtual support, managed operational schedules, handled invoicing workflows, and built foundational skills in computer engineering and automation systems."
  }
];