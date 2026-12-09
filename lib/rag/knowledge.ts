import { KnowledgeChunk } from './types';
import { projectsData } from '../data/projects';

export const portfolioChunks: KnowledgeChunk[] = [
  // --- ABOUT & BIOGRAPHY ---
  {
    id: 'about-summary',
    documentId: 'about',
    title: 'Arnel Baylon - Context Engineer & Full-Stack Developer',
    category: 'about',
    content: `Arnel A. Baylon (known as "Nel" or "Yhel") is a Context Engineer and Full-Stack Software Developer based in Cavite, Philippines. He holds a Bachelor of Science in Information Technology (BS IT) from Cavite State University, class of 2026. His recent public work uses TypeScript, React, Next.js, Vite, React Native, Expo, Python, FastAPI, Node.js, PostgreSQL, and Supabase. He builds AI agent workflows, RAG systems, and web and mobile products. Earlier hospital, capstone, and running-app projects also used Vue.js, PHP, MySQL, Laravel, and Flutter. He is open to remote worldwide, hybrid, and on-site opportunities. Right now he is focused on AI technology and generative AI. Outside work, he has run a 42 km marathon, loves hiking, used to powerlift, and has won twice in cycling.`,
    keywords: ['arnel', 'baylon', 'nel', 'yhel', 'context engineer', 'full-stack', 'developer', 'about', 'bio', 'who is', 'location', 'philippines', 'cavite', 'hobbies', 'fun', 'marathon', 'running', 'hiking', 'powerlifting', 'cycling', 'generative ai', 'focus'],
    metadata: { section: 'summary' }
  },
  {
    id: 'about-philosophy',
    documentId: 'about',
    title: 'Engineering Philosophy & Context Engineering',
    category: 'about',
    content: `Arnel's core philosophy centers on "Agentic AI First" and "Context is King". Rather than treating LLMs as mere chatbots, he builds systems where AI can call tools, navigate interfaces, trigger workflows, and interact securely with databases. His focus as a Context Engineer is precision context retrieval, zero-hallucination guardrails, and optimal token efficiency using Groq, OpenAI, and custom RAG pipelines.`,
    keywords: ['philosophy', 'context engineering', 'agentic ai', 'agentic loops', 'llm orchestration', 'rag', 'principles'],
    metadata: { section: 'philosophy' }
  },
  {
    id: 'about-contact-links',
    documentId: 'about',
    title: 'Contact Information & Social Channels',
    category: 'about',
    content: `Contact Arnel Baylon:
- Email: arnelbaylon15@gmail.com
- GitHub: https://github.com/hiroqt (@hiroqt)
- LinkedIn: https://www.linkedin.com/in/arnel-baylon-b05233189
- Portfolio Contact Details: the /contact page lists email and social links
- Instagram: @yheellll
- Facebook: https://www.facebook.com/arnel.baylon.1650
Arnel welcomes inquiries for full-time software engineering roles, contract work, freelance projects, and AI consulting.`,
    keywords: ['contact', 'email', 'github', 'linkedin', 'hire', 'reach', 'message', 'social', 'socials', 'links'],
    metadata: { section: 'contact' }
  },

  // --- SKILLS & STACK ---
  {
    id: 'skills-ai-context',
    documentId: 'skills',
    title: 'AI & Context Engineering Skills',
    category: 'skills',
    content: `Arnel's AI & Context Engineering competencies include:
- Context Engineering: dynamic context window management, few-shot prompting, structured schema enforcement (Zod/JSON Schema), and token budget optimization.
- Agentic Loops: autonomous decision loops, multi-step tool/function calling, plan-and-execute workflows, and self-correcting error handling.
- RAG Architectures: semantic chunking, hybrid search (dense cosine embeddings + BM25/TF-IDF keyword weighting), Reciprocal Rank Fusion (RRF), pgvector indexing, and grounding guardrails.
- Tools & AI Workflow: Codex, Claude Ultra, Gemini, TypeSafe Jev (for semantic validation and grounding judgments), Obsidian for knowledge synthesis, Orca for agentic testing, and Wispr Flow for voice dictation.
- Agent skills Arnel uses in his coding agents: Ponytail (minimal, no-over-engineering solutions), Caveman (terse, token-saving answers), Overdrive (his own adaptive engineering workflows), and Graphify (codebase knowledge graphs).
- Public AI Integrations: Groq in this portfolio, OpenAI and Gemini SDKs in jobhunt, and coding-agent adapters for Claude Code, Codex, Cursor, and Kiro in PixelCrew.`,
    keywords: ['ai', 'context engineering', 'agentic loops', 'rag', 'llm', 'openai', 'codex', 'claude', 'gemini', 'jev', 'obsidian', 'orca', 'wispr flow', 'ponytail', 'caveman', 'overdrive', 'graphify', 'agent skills', 'cursor', 'kiro', 'groq', 'prompt engineering', 'embeddings', 'pgvector', 'tools'],
    metadata: { section: 'ai', techStack: ['Codex', 'Claude Ultra', 'Gemini', 'Jev', 'Obsidian', 'Orca', 'Wispr Flow', 'Groq', 'OpenAI', 'Node.js', 'Python', 'TypeScript'] }
  },
  {
    id: 'skills-frontend',
    documentId: 'skills',
    title: 'Frontend & Mobile Development Skills',
    category: 'skills',
    content: `Current Frontend & Mobile Stack, evidenced in public GitHub projects:
- Web: TypeScript, JavaScript, React, Next.js, and Vite.
- Interfaces: Tailwind CSS and Motion / Framer Motion.
- Mobile: React Native and Expo in momo.
- Native tools: Swift / SwiftUI / AppKit and Kotlin / Jetpack Compose in android-deck.
- Historical project experience: Vue.js in the GEAMH hospital system and Flutter / Dart in PaceMentor.
- Responsive layouts, clear interactions, and accessible interfaces.`,
    keywords: ['frontend', 'nextjs', 'next.js', 'react', 'vite', 'react native', 'expo', 'swift', 'kotlin', 'vue', 'vue.js', 'flutter', 'dart', 'typescript', 'tailwind', 'motion', 'framer motion', 'javascript', 'ui', 'css'],
    metadata: { section: 'frontend', techStack: ['TypeScript', 'React', 'Next.js', 'Vite', 'Tailwind CSS', 'Motion', 'React Native', 'Expo', 'Swift', 'Kotlin'] }
  },
  {
    id: 'skills-backend-db',
    documentId: 'skills',
    title: 'Backend, Databases & DevOps Skills',
    category: 'skills',
    content: `Current Backend, Data & Infrastructure Stack, evidenced in public GitHub projects:
- Backend: Python / FastAPI in momo and jobhunt; Node.js / Express in flyrank_crud_api; Node.js in PixelCrew.
- Data: PostgreSQL, Supabase, and Redis. Other public projects declare SQLAlchemy, Prisma, and Drizzle.
- Cloud & Deployment: Render, Vercel, Firebase, and Google Cloud Console.
- Auth & Security: Better Auth and Supabase Auth.
- Infrastructure: Docker, AWS S3 with Boto3, Terraform S3 website configuration, Git, and GitHub.
- Historical project experience: PHP / MySQL in the GEAMH hospital system and Laravel / Livewire / MySQL in VCM HRIS.
- Additional project work: Rust with Soroban in harvest_pay.`,
    keywords: ['backend', 'python', 'fastapi', 'express', 'database', 'databases', 'postgresql', 'postgres', 'redis', 'supabase', 'firebase', 'render', 'vercel', 'betterauth', 'better auth', 'google console', 'mysql', 'laravel', 'php', 'node', 'nodejs', 'docker', 'terraform', 'aws', 's3', 'git', 'devops', 'rust'],
    metadata: { section: 'backend', techStack: ['Python', 'FastAPI', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Supabase', 'Render', 'Vercel', 'Firebase', 'Better Auth', 'Google Console', 'Docker', 'AWS S3', 'Terraform'] }
  },

  // --- EXPERIENCE ---
  {
    id: 'exp-flyrank',
    documentId: 'experience',
    title: 'FlyRank — Backend AI Engineer Intern',
    category: 'experience',
    content: `FlyRank Backend AI Internship (July 1 – December 1, 2026, completed):
- Role: Backend AI Engineer Intern in the FlyRank.ai Backend AI Engineering Internship Program (virtual).
- Graduated from the program in December 2026 with a Certificate of Completion (ID FR-D11-8F586-8B533, issued December 1, 2026, verifiable at https://internship.flyrank.ai/verify), which cites excellence in technical competency, professional conduct, and collaborative contribution. The PDF is linked in the Certifications section.
- Engineered layered backend architectures and containerized REST APIs using Node.js, Express, Docker, and PostgreSQL.
- Implemented robust data contracts, strict input validation, database migrations, and persistent storage layers.
- Collaborated on AI-assisted engineering workflows and service integrations.`,
    keywords: ['flyrank', 'backend', 'ai engineer', 'intern', 'internship', 'certificate', 'completion', 'graduated', 'certifications', 'credentials', 'express', 'postgresql', 'docker', 'node', 'api', 'layered architecture'],
    metadata: { section: 'flyrank', period: 'Jul–Dec 2026', techStack: ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'REST API'] }
  },
  {
    id: 'exp-hospital',
    documentId: 'experience',
    title: 'General Emilio Aguinaldo Memorial Hospital - Intern Full-Stack Developer',
    category: 'experience',
    content: `Hospital Internship (486 Hours, 2026):
- Organization: General Emilio Aguinaldo Memorial Hospital (GEAMH), Cavite, Philippines.
- Role: Intern Full-Stack Developer & IT Support.
- Built an offline-capable AI hospital queuing and triage system using Vue.js, PHP, MySQL, and Groq LLMs to streamline patient intake and departmental routing.
- Engineered multi-role control panels (super-admin, admin, doctor/staff panels), thermal ticket printing upon check-in, and waiting room audio-visual monitors.
- Collaborated directly with medical section heads to optimize clinic intake workflows.`,
    keywords: ['geamh', 'hospital', 'queuing', 'triage', 'internship', 'ojt', 'experience', 'vue', 'php', 'mysql', 'groq', 'healthcare', 'work'],
    metadata: { section: 'geamh', period: '2026', techStack: ['Vue.js', 'PHP', 'MySQL', 'Groq LLM'] }
  },
  {
    id: 'exp-capstone',
    documentId: 'experience',
    title: 'VCM HRIS Capstone Project - Lead Architect & Developer',
    category: 'experience',
    content: `VCM HRIS Capstone Project (2025 - 2026):
- Role: Lead Full-Stack Developer & Architect.
- Architected an enterprise HRIS for academic institutions with QR-code vicinity attendance verification to prevent proxy clock-ins.
- Engineered an automated payroll calculation engine covering Philippine statutory deductions (SSS, PhilHealth, Pag-IBIG), tax withholdings, and digital payslips.
- Implemented applicant tracking for faculty recruitment, leave request management, and campus announcement boards using Laravel and MySQL.`,
    keywords: ['vcm', 'hris', 'capstone', 'qr', 'payroll', 'attendance', 'laravel', 'livewire', 'mysql', 'experience', 'leadership'],
    metadata: { section: 'vcm-hris', period: '2025 - 2026', techStack: ['Laravel', 'Livewire', 'PHP', 'MySQL', 'QR Code'] }
  },
  {
    id: 'exp-freelance',
    documentId: 'experience',
    title: 'Freelance Software Developer & Independent Consultant',
    category: 'experience',
    content: `Freelance Software Consultant (2025 - Present):
- Delivered custom software systems, SaaS web platforms, and mobile apps for SMEs and independent clients.
- Present Po: Developed a workforce attendance SaaS platform with AI journaling, QR group onboarding, and PDF OCR timesheet parsing (Next.js + Supabase).
- Tearsize: Built an e-commerce platform with full payment integration for health and wellness products (TypeScript, Tailwind CSS).
- HiveSync VA: Developed an agency website for virtual assistant services with automated FB-to-blog syndication and booking (Next.js, TypeScript).`,
    keywords: ['freelance', 'consultant', 'present po', 'tearsize', 'hivesync', 'client projects', 'experience', 'full-stack'],
    metadata: { section: 'freelance', period: '2025 - Present', techStack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'] }
  },

  {
    id: 'project-android-deck',
    documentId: 'projects',
    title: 'Android Deck - macOS Liquid Glass Notch & Android Touchscreen Stream Deck',
    category: 'projects',
    content: `Android Deck (NotchDeck):
A high-performance desktop productivity suite that turns an Android phone into a tactile stream deck for macOS over USB or Wi-Fi. Features:
- Native Swift 5.9 Liquid Glass HUD integrated into the MacBook camera notch with fluid spring physics.
- Android touch client with 6-slot adaptive layout (2x3 portrait, 3x2 landscape) and sub-16ms haptic feedback.
- Zero-latency USB ADB reverse tunnel and LAN Wi-Fi connectivity.
- Secure bidirectional WebSocket JSON wire protocol with abstract action IDs.
- Direct extraction and streaming of native macOS application icons via NSWorkspace.
- Open-source repository: https://github.com/hiroqt/android-deck with 40 passing Swift unit tests and release DMG build.`,
    keywords: ['android deck', 'notchdeck', 'macos', 'android', 'swift', 'kotlin', 'stream deck', 'touchscreen', 'notch', 'liquid glass', 'websocket', 'utility'],
    metadata: { section: 'projects', techStack: ['Swift', 'Kotlin', 'macOS', 'Android', 'WebSocket'] }
  },
  {
    id: 'achieve-hackathon',
    documentId: 'achievements',
    title: 'eGov Hackathon 2026 - e Buddy Agentic AI (Top 5)',
    category: 'achievements',
    content: `eGov Hackathon 2026:
Arnel developed "e Buddy" for the eGov Hackathon 2026, an agentic AI designed to unify fragmented government agencies. The team was recognized among the Top 5 finalist teams. The system features multi-modal AI chat, voice command execution, EGOV Single Sign-On (SSO), biometric face liveness detection (Face Live Nest), eGov Pay, and Department of Budget and Management (DBM) Compass analytics.`,
    keywords: ['egov', 'hackathon', '2026', 'top 5', 'top 5 egov', 'e-buddy', 'e buddy', 'agentic ai', 'government', 'achievement', 'competition'],
    metadata: { section: 'hackathons', featured: true }
  },
  {
    id: 'achieve-aws-official-certs',
    documentId: 'achievements',
    title: 'AWS Official Certificates & Best Business Impact Award (AWS BGC)',
    category: 'achievements',
    content: `Official AWS Certificates & Accreditations (Presented by AWS User Group Philippines AWSUG.PH at AWS Office, 15th Flr, Arthaland Century Pacific Tower, Bonifacio Global City, Taguig):
1. Certificate of Recognition — Best Business Impact (Awarded to DEVOOPS / Arnel A. Baylon, August 21, 2026 at Capstone on Quick! QuickQuest Finale: Build Responsibly for the FinOps AI Dashboard).
2. Certificate of Participation — Capstone on Quick! QuickQuest Finale: Build Responsibly (Awarded to Arnel A. Baylon, August 21, 2026).
3. Certificate of Participation — AWS BuildNights QuickQuest Workshop Series (Awarded to Arnel A. Baylon for attending >4 intensive enterprise cloud sessions from June 19 to August 21, 2026).
Workshop Leads: Mary Jean Navarro, Fahad Hadji Esmael, Dave Ailller Rivas, Denisse Jane Karim.`,
    keywords: ['aws', 'certifications', 'devoops', 'best business impact', 'winner', 'quickquest', 'buildnights', 'capstone', 'bgc', 'arthaland', 'certificate', 'official', 'awsug'],
    metadata: { section: 'aws-official-certifications', featured: true }
  },
  {
    id: 'achieve-nvidia-certs',
    documentId: 'achievements',
    title: 'NVIDIA Certificates of Competency (Deep Learning & Prompt Engineering)',
    category: 'achievements',
    content: `NVIDIA Certificates of Competency awarded to Arnel Baylon (NVIDIA learning platform, learn.nvidia.com):
1. Building LLM Applications With Prompt Engineering — issued November 19, 2026 (Certification ID 3g35lFwYStOlKIgoEEAmTw).
2. Fundamentals of Deep Learning — issued November 18, 2026 (Certification ID f_7g8ar5SQW6cGlgqUtX0w).
Arnel earned both certificates at a paid, 3-day NVIDIA Developer bootcamp in November 2026, which he attended as the only scholar at the event and graduated from.
Both certificates are listed in the Certifications section of the portfolio, with the PDF certificates linked, and the bootcamp appears under Recognition on the Overview.`,
    keywords: ['nvidia', 'bootcamp', 'developer bootcamp', 'scholar', 'scholarship', 'graduate', 'certifications', 'certificate', 'deep learning', 'fundamentals of deep learning', 'prompt engineering', 'llm applications', 'llm', 'competency', 'credentials'],
    metadata: { section: 'nvidia-certifications', featured: true }
  },
  {
    id: 'writing-ai-fresh-graduates-study',
    documentId: 'about',
    title: 'Blog Study: How AI Affects IT Fresh Graduates in Finding a Job',
    category: 'about',
    content: `Arnel publishes studies and notes on his blog at /blog. His first study, "How AI Affects IT Fresh Graduates in Finding a Job: The Case of Graduates from State Universities and Lesser-Known Schools in the Philippines" (November 25, 2026, /blog/ai-it-fresh-graduates-philippines), synthesizes 2023–2026 secondary evidence from PSA Labor Force Surveys, IMF and ILO AI-exposure studies, IBPAP industry data, Stanford payroll research, JobStreet employer surveys, graduate tracer studies, and research on AI résumé screening. Key findings: entry-level IT hiring is tightening (IBPAP cut its 2028 job target from 2.5 million to 1.85–2.14 million, citing AI); the profile most exposed to AI matches a fresh IT graduate; school name matters by recognition rather than public or private status (PUP, a state university, led JobStreet's 2023 employer preference list); and AI résumé screening can amplify prestige shortcuts. It concludes that AI does not create the school-name gap but widens it, and that portfolios, certifications, internships, and skills-based hiring are the main counterweights.`,
    keywords: ['blog', 'study', 'research', 'writing', 'article', 'fresh graduates', 'it graduates', 'jobs', 'hiring', 'state universities', 'suc', 'philippines', 'ai and jobs', 'résumé screening', 'employability'],
    metadata: { section: 'writing' }
  },
  {
    id: 'writing-after-graduation-essay',
    documentId: 'about',
    title: 'Blog Essay: After Graduation, I Chose to Build: My Journey Into AI',
    category: 'about',
    content: `Arnel's essay "After Graduation, I Chose to Build: My Journey Into AI" (November 26, 2026, /blog/after-graduation-i-chose-to-build) looks back on choosing to learn AI after graduating instead of only sending out résumés. It covers a 9-week Amazon Quick workshop for the Amazon Users Group Philippines at the AWS HQ in BGC; his first hackathon, the eGov Hackathon 2026, where his team went from 200+ participants to the top 36 (one of the teams that won 100k) and then the top 5 finalists; joining a Build Build Overnights team from STI College Fairview as the only member from another school; a Climate Track build that checks whether Metro Manila roads are passable; AI Vision Forum Manila, Google Cloud Manila, MongoDB, and Echelon 2026 events; a Best Business Impact win at a capstone finale hackathon with a CRM dashboard built on Amazon Quick in under 3 hours; the Oracle Agentic AI Foundations Associate certification; a virtual backend AI engineering internship with FlyRank; and graduating as the only scholar in the 3-day NVIDIA Developer Bootcamp at De La Salle University Dasmariñas. His advice to fresh grads: start without prior exposure, join before you feel ready, be the odd one in, keep proof of your work, and study the fundamentals yourself.`,
    keywords: ['blog', 'essay', 'writing', 'journey', 'after graduation', 'fresh graduates', 'hackathons', 'egov hackathon', 'aws', 'amazon quick', 'nvidia', 'bootcamp', 'dlsu', 'events', 'advice'],
    metadata: { section: 'writing' }
  },
  {
    id: 'achieve-oracle-cert',
    documentId: 'achievements',
    title: 'Oracle Agentic AI Certified Foundations Associate',
    category: 'achievements',
    content: `Oracle certification: Arnel Baylon is an Oracle Agentic AI Certified Foundations Associate, with a verified Oracle badge linked from the portfolio hero and Certifications column.`,
    keywords: ['oracle', 'certifications', 'agentic ai', 'foundations associate', 'oracle certified', 'badge', 'credentials'],
    metadata: { section: 'oracle-certifications' }
  },
  {
    id: 'achieve-ibm-certs',
    documentId: 'achievements',
    title: 'IBM Professional AI Certifications (7 Topics)',
    category: 'achievements',
    content: `IBM AI Certifications (Verified Credly Badges 82e8f4a4-6ae5-4bea-8b5e-212cf6ec6563 & 06cc685a-5d6c-49fe-bc49-f86e53e5417e):
1. AI Fundamentals: Foundations for Understanding AI
2. AI Forms and Functions
3. Introduction to Artificial Intelligence
4. Machine Learning
5. Neural Networks and Deep Learning
6. Retrieval-Augmented Generation (RAG) for Enhanced AI Outputs
7. The Intelligence Behind AI`,
    keywords: ['ibm', 'certifications', 'badges', 'rag', 'neural networks', 'machine learning', 'ai fundamentals', 'credentials'],
    metadata: { section: 'ibm-certifications' }
  },
  {
    id: 'achieve-aws-certs',
    documentId: 'achievements',
    title: 'AWS Certifications (4 Topics)',
    category: 'achievements',
    content: `AWS Certifications (Verified Credly Badge 7d53aa8f-5672-4064-b296-f6fccf400108):
1. Advanced SQL and Database Design
2. AWS Knowledge: Object Storage (S3)
3. Generative AI
4. Serverless Mindset (AWS Lambda, API Gateway)`,
    keywords: ['aws', 'certifications', 'sql', 'database design', 's3', 'generative ai', 'serverless', 'amazon web services'],
    metadata: { section: 'aws-certifications' }
  },
  {
    id: 'project-pixelcrew',
    documentId: 'projects',
    title: 'Pixel Crew - Autonomous Multi-Agent Swarm & Startup Office Framework',
    category: 'projects',
    content: `PixelCrew (Open Source Software Synthesis Framework, GitHub: https://github.com/hiroqt/PixelCrew):
- Autonomous software synthesis framework compiling natural language instructions into Next.js App Router applications.
- Directed Acyclic Graph (DAG) task engine orchestrating 23 specialized agent personas in parallel swarm execution loops (Creative Director, UX Planner, Design System Architect, Frontend/Backend Engineers, Performance SRE, Security Sentinel, QA).
- Anti-AI-Slop Frontend Engine: Enforces strict design principles, preventing common automated template structures (such as repeating card grids and placeholder copy) by utilizing mathematical fluid clamp typography scales, asymmetric grid layouts, the 64-pattern Impeccable slop catalog, and formal API error specifications.
- Supported IDEs & Agent Skills: Claude (.claude-plugin, .claude/skills), Cursor (.cursor/skills), Gemini (.gemini/skills), Codex (.codex/skills), Grok (.grok/skills), Kiro (.kiro/skills), Hermes (.hermes/skills), OpenCode (.opencode/skills), and Pi (.pi/skills).
- Interactive retro pixel-art startup office visual dashboard streaming live subagent tasks and state in real-time.`,
    keywords: ['pixelcrew', 'pixel crew', 'pixelagents', 'multi-agent', 'swarm', 'dag', 'anti-slop', 'anti-ai-slop', 'claude', 'cursor', 'gemini', 'codex', 'kiro', 'grok', 'agentic', 'open source', 'github'],
    metadata: { section: 'pixelcrew', projectId: 'pixelcrew', featured: true }
  },

  // --- EDUCATION ---
  {
    id: 'edu-cvsu',
    documentId: 'education',
    title: 'Cavite State University - BS Information Technology',
    category: 'education',
    content: `Education:
- Degree: Bachelor of Science in Information Technology (BS IT)
- Institution: Cavite State University, class of 2026
- Coursework: Data Structures & Algorithms, Database Systems, Web Systems & Technologies, Systems Analysis and Design, Software Architecture, Artificial Intelligence, Mobile App Development, Information Security.
- Capstone: VCM HRIS (Lead Architect & Developer).
- Internship: 486 Hours at General Emilio Aguinaldo Memorial Hospital.`,
    keywords: ['education', 'university', 'cavite state university', 'cvsu', 'degree', 'bsit', 'bs it', 'information technology', 'college', 'academic', 'study', 'studied', 'graduated', 'school', 'alma mater'],
    metadata: { section: 'university' }
  },

  // --- SERVICES ---
  {
    id: 'services-overview',
    documentId: 'services',
    title: 'Services Offered by Arnel Baylon',
    category: 'services',
    content: `Services available for hire:
1. Full-Stack Web Development: Modern Next.js, React, TypeScript, and Vite applications with responsive Tailwind CSS interfaces, connected to Python / FastAPI or Node.js backends.
2. AI Agent Integration & RAG Systems: Custom autonomous assistants (like yhelAI), knowledge base retrieval pipelines with pgvector/embeddings, and tool-calling automation.
3. B2B SaaS & HRIS Platforms: Custom workforce timekeeping, geofenced attendance tracking, automated payroll, and multi-tenant architectures.
4. Mobile App Development: Cross-platform applications with React Native and Expo; past Flutter / Dart work includes PaceMentor.
5. Technical Consulting & Architecture: System audits, database schema optimization, and Figma-to-code sprint execution.`,
    keywords: ['services', 'hire', 'freelance', 'web development', 'ai agents', 'rag integration', 'mobile apps', 'consulting', 'pricing', 'rates'],
    metadata: { section: 'services' }
  },

  // --- FAQ ---
  {
    id: 'faq-recruiter',
    documentId: 'faq',
    title: 'Recruiter FAQ: Skills, Availability & Work Arrangements',
    category: 'faq',
    content: `Recruiter FAQ:
- What is Arnel's current core stack? Context Engineering / AI Agents (Codex, Claude, Gemini, Jev, Obsidian, Orca), TypeScript / React / Next.js / Vite, React Native / Expo, Python / FastAPI, Node.js, PostgreSQL, Redis, and Cloud/Auth platforms (Render, Vercel, Firebase, Supabase, Better Auth, Google Cloud Console). Historical hospital and capstone work also includes Vue.js, PHP, Laravel, and MySQL; PaceMentor uses Flutter / Dart.
- Is Arnel open to full-time opportunities? Yes, Arnel is actively open to full-time software engineering roles and contract positions.
- Remote Work: Arnel has extensive experience in distributed remote environments and asynchronous communication.
- Work Location: Cavite, Philippines, capable of working in global timezone shifts (US, Europe, APAC).`,
    keywords: ['faq', 'recruiter', 'hiring', 'availability', 'full-time', 'remote', 'timezone', 'roles', 'salary', 'experience'],
    metadata: { section: 'recruiter' }
  },
  {
    id: 'faq-client',
    documentId: 'faq',
    title: 'Client FAQ: How to Start a Project & Timelines',
    category: 'faq',
    content: `Client FAQ:
- How do I hire Arnel? Email arnelbaylon15@gmail.com with your project brief or connect through LinkedIn. The portfolio's /contact page lists these channels.
- What projects does Arnel build? Custom web platforms, SaaS products, AI chatbots, mobile apps, and e-commerce stores.
- Development Process: Discovery & requirements -> Architecture & wireframes -> Development sprints with live previews -> Testing & deployment -> Ongoing support.`,
    keywords: ['faq', 'client', 'hire', 'how to hire', 'project brief', 'quote', 'timeline', 'process'],
    metadata: { section: 'client' }
  }
];

// Dynamically generate knowledge chunks for each project from `projectsData`
projectsData.forEach((p) => {
  const featuresText = p.features && p.features.length > 0
    ? `\nKey Features:\n` + p.features.map(f => `- ${f}`).join('\n')
    : '';

  const sectionsText = p.content && p.content.length > 0
    ? `\nProject Details:\n` + p.content.map(c => `### ${c.title}\n${c.content}`).join('\n\n')
    : '';

  portfolioChunks.push({
    id: `project-${p.slug}`,
    documentId: 'projects',
    title: `${p.title} (${p.type})`,
    category: 'projects',
    content: `Project Name: ${p.title}
Slug: ${p.slug}
Type: ${p.type}
Summary: ${p.summary}
Tags / Tech Stack: ${p.tags.join(', ')}
${p.isFeatured ? 'Featured: Yes (' + (p.featuredTag || 'Featured Project') + ')' : ''}
${featuresText}
${sectionsText}
Link: ${p.link !== '#' ? p.link : 'Available on portfolio / demo'}`,
    keywords: [
      p.slug,
      p.title.toLowerCase(),
      ...p.title.toLowerCase().split(/\s+/),
      ...p.tags.map(t => t.toLowerCase()),
      'project',
      'portfolio project',
      'case study',
      ...(p.isFeatured ? ['featured', 'best project', 'top project'] : [])
    ],
    metadata: {
      projectId: p.slug,
      techStack: p.tags,
      featured: p.isFeatured,
      section: 'project-detail'
    }
  });
});
