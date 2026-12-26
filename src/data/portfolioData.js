export const WORK_PILLARS = [
  {
    num: "01",
    title: "Enterprise Java & Banking Systems",
    summary:
      "Building and sustaining mission-critical Spring Boot microservices, REST APIs, and high-volume Spring Batch pipelines for banking applications.",
    highlights: [
      "99.9% production uptime via SLA-backed L2/L3 debugging & log RCA",
      "40% reduction in production lead time via automated SOP workflows",
      "Spring Boot 3 + JPA + Oracle / MySQL transactional API design",
    ],
    tags: ["Java 17/21", "Spring Boot", "Spring Batch", "Oracle / MySQL"],
  },
  {
    num: "02",
    title: "AI Agents, LLM Gateways & RAG",
    summary:
      "Engineering practical AI infrastructure — protocol-translating LLM proxies, local/cloud hybrid chat hubs, and automated root-cause log analyzers.",
    highlights: [
      "Universal Anthropic-to-OpenAI translation proxy for Claude Code & Desktop",
      "Hybrid Ollama (local) + Gemini / AWS Bedrock orchestration layers",
      "100K token auto-continuation, SSE streaming & native tool calling",
    ],
    tags: ["Python", "Gemini API", "Ollama", "Anthropic Protocol", "Bedrock"],
  },
  {
    num: "03",
    title: "Cross-Platform Mobile, Desktop & Extensions",
    summary:
      "Shipping end-to-end user products across Flutter (Android/iOS/Web), Rust/Tauri, Electron, C++ Win32 DLLs, and Chrome Manifest V3.",
    highlights: [
      "Multi-tenant Flutter SaaS with Supabase PostgreSQL & pure-Dart PDF exports",
      "Native C++ Notepad++ plugin (Modee AI) & Chrome MV3 Dual-World bridge",
      "Tauri v2 (Rust) + Electron desktop apps packaged for Windows & Android",
    ],
    tags: ["Flutter", "React / TS", "Rust / Tauri", "C++ Win32", "Chrome MV3"],
  },
  {
    num: "04",
    title: "Media Automation & Zero-Cost Architectures",
    summary:
      "Designing autonomous 60 FPS video/reel pipelines and zero-server-cost apps powered by Firestore, Google Apps Script, and Telegram TDLib.",
    highlights: [
      "Autonomous @imatechboy pipeline: 150 DSA Reels + 30 FHD Masterclasses",
      "60 FPS Playwright + Remotion + FFmpeg + Devanagari TTS rendering",
      "Serverless storefronts & PWAs hosted on Firebase & GitHub Pages",
    ],
    tags: ["Playwright", "Remotion", "FFmpeg", "Firebase", "TDLib"],
  },
];

export const WORK_EXPERIENCE = [
  {
    date: "Jan 2022 – Present · 4+ yrs",
    title: "Software Engineer",
    org: "Cognizant Technology Solutions · Kolkata",
    kpis: [
      { value: "-40%", label: "Lead Time" },
      { value: "+25%", label: "Team Efficiency" },
      { value: "99.9%", label: "Uptime SLA" },
    ],
    summary:
      "Full-stack & production engineering for enterprise banking systems — owning RESTful microservices, Spring Batch automation, React operational dashboards, and L2/L3 incident reliability.",
    bullets: [
      "API & Microservice Engineering: Built and maintained Java / Spring Boot RESTful APIs powering banking data exchange and customer workflows.",
      "Batch Automation Pipelines: Engineered Spring Batch jobs to automate high-volume repetitive data processing cleanly.",
      "SOP Automation Impact: Spearheaded Python & batch SOP automation initiatives, cutting production lead time by 40% and raising efficiency by 25%.",
      "API-Driven Frontends: Built React.js interfaces with advanced filtering and seamless backend integration for operations visibility.",
      "L2/L3 Reliability & RCA: Owned root-cause log analysis, monitoring triage, and critical deployment validations to maintain 99.9% uptime.",
    ],
    tags: ["Java", "Spring Boot", "Spring Batch", "React.js", "Python", "Oracle DB", "AWS"],
  },
  {
    date: "June 2021 – Dec 2021 · 7 mos",
    title: "Systems Engineer",
    org: "Infosys Limited · Pune",
    kpis: [
      { value: "Java", label: "Foundation" },
      { value: "100%", label: "Audit Ready" },
    ],
    summary:
      "Enterprise engineering foundation and quality governance across Java modules, deliverable verification, and Agile SDLC workflows.",
    bullets: [
      "Completed Infosys Foundation Training Program in Core Java, SQL, Spring, and software design patterns.",
      "Developed Java-based enterprise application training modules in agile sprint teams.",
      "Managed product deliverable quality checks, resolved quality service requests, and maintained internal audit readiness.",
    ],
    tags: ["Java", "SQL", "Spring", "Agile", "SDLC", "Quality Assurance"],
  },
];

export const EDUCATION_TIMELINE = [
  {
    date: "2016 – 2020",
    title: "B.Tech — Computer Science & Engineering",
    org: "CSIT Durg, Chhattisgarh (CSVTU Affiliated)",
    summary:
      "Core CS foundations combined with active hackathons, cybersecurity communities, and building real web/VR/mobile software from college days.",
    bullets: [
      "Core Curriculum: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, OOP.",
      "Mozilla Web VR Competition (2018): Won 2nd Place by building a browser-based VR game.",
      "Certifications: NPTEL IMAD Modern App Development (Distinction, 2018), Data Science at NIT Raipur Codeutsava (2019), Flutter App Dev (ILDC, 2020).",
      "Community Leadership: Organizer at Laqshya'19 tech fest, Pre-null Security Community member (Raipur/Durg), and Mozilla Campus Club contributor.",
    ],
    tags: ["Java", "Python", "C/C++", "WebVR", "Cybersecurity", "Flutter"],
  },
  {
    date: "2014 – 2015",
    title: "Higher Secondary — Science (PCM)",
    org: "Govt. Hr. Secondary School, Risali, Bhilai (CGBSE · 80%)",
    summary:
      "Physics, Chemistry, and Mathematics — where the first taste of logic puzzles turned into writing code.",
    bullets: [
      "Completed Class 12th (PCM) with 80% alongside Class 10th (80%) from Risali, Bhilai.",
    ],
    tags: ["Mathematics", "Physics", "Problem Solving"],
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "AI & Agents",
  "Full-Stack & Mobile",
  "Java & Enterprise",
  "Tools & Extensions",
  "Automation & Creative",
];

export const PROJECTS = [
  {
    id: "iron-desk",
    title: "IronDesk",
    subtitle: "Multi-Tenant Gym SaaS & Member Experience Platform",
    category: "Full-Stack & Mobile",
    badge: "Live Web + Android APK",
    glowColor: "rgba(223, 184, 118, 0.5)",
    summary:
      "Production 4-tier multi-tenant gym management suite (Super Admin, Gym Owner, Front Desk RBAC, Trainer, and Member) built with Flutter & Supabase PostgreSQL, hosted live on Firebase and packaged as a signed Android APK.",
    problem:
      "Local and multi-branch gyms struggle with fragmented Excel sheets, unpaid renewals, and zero trainer-member workout visibility — without wanting expensive SaaS subscriptions.",
    architecture: [
      "4-Tier Multi-Tenant Access: Super Admin onboards gyms & owners; Owners manage branding, plans, trainers, walk-in leads, expenses, Net Profit P&L, and Front Desk RBAC permissions; Trainers switch assigned branches to prescribe Mon–Sun workout & diet splits.",
      "QR Attendance & Native Exports: Desk QR check-in/check-out via mobile_scanner + qr_flutter, plus pure-Dart PDF 1.4 receipt & printable A4 QR standee generation saved via Android MediaStore.",
      "Analytics & Retention: Interactive 7-day footfall BarCharts, member PR & weight LineCharts, consistency heatmaps, freeze/PT session counters, and one-tap WhatsApp fee reminders.",
      "Offline-Resilient Sync: SHA-256 auth + Supabase PostgREST live sync backed by SharedPreferences local caching.",
    ],
    impact: "Live at ironndesk.web.app with full multi-role portals, 18 passing widget tests, and signed Android release APK.",
    tags: ["Flutter", "Dart", "Supabase PostgreSQL", "Multi-Tenant RBAC", "Firebase", "PDF / QR"],
    githubUrl: null,
    liveUrl: "https://ironndesk.web.app",
  },
  {
    id: "universal-llm-proxy",
    title: "Universal LLM Proxy",
    subtitle: "Anthropic-to-OpenAI Gateway for Claude Code & Desktop",
    category: "AI & Agents",
    badge: "Public GitHub",
    glowColor: "rgba(243, 229, 171, 0.5)",
    summary:
      "Lightweight Python translation proxy enabling Claude Desktop and Claude Code CLI to run seamlessly on ANY LLM provider (NVIDIA NIM, Gemini, OpenAI, Groq, Ollama) with full tool calling, streaming, and 100K token auto-continuation.",
    problem:
      "Claude Desktop and Claude Code strictly speak the Anthropic /v1/messages protocol, locking out self-hosted Ollama models or OpenAI-compatible providers like NVIDIA NIM and Groq.",
    architecture: [
      "Real-Time Protocol Translation: Translates incoming Anthropic Messages requests (including vision payloads and system prompts) into OpenAI Chat Completions and streams responses back in Anthropic SSE format.",
      "Native Tool Calling & Cold-Start Keep-Alives: Bridges Claude Code function/tool declarations bidirectionally and injects SSE keep-alives so heavy cold-starting models never time out.",
      "Auto-Continuation & Reasoning Controls: Implemented 100K token budget auto-continuation (fixing mid-generation output limit truncation) plus per-model enable_thinking & max_tokens routing in config.yaml.",
    ],
    impact: "Published open-source with dynamic multi-model dropdown switching directly inside Claude Desktop.",
    tags: ["Python", "Anthropic API", "OpenAI Protocol", "Tool Calling", "SSE Streaming", "Claude Code"],
    githubUrl: "https://github.com/mdey0108/universal-llm-proxy",
    liveUrl: null,
  },
  {
    id: "modee-ai",
    title: "Modee AI (Notepad++ Plugin)",
    subtitle: "Native C++ Win32 AI Coding Companion for Notepad++",
    category: "Tools & Extensions",
    badge: "GitHub Release v2.8.0",
    glowColor: "rgba(229, 193, 88, 0.5)",
    summary:
      "High-performance native 64-bit C++ plugin DLL for Notepad++ featuring a dockable Scintilla AI chat panel, hotkeys for Explain/Fix selected code, async WinHTTP client, and zero-config local Python bridge.",
    problem:
      "Developers editing quick scripts, logs, or config files in Notepad++ lack inline AI code explanation and refactoring without switching to heavy Electron IDEs or paying for API keys.",
    architecture: [
      "Native C++ DLL (MSVC + CMake): Built against Notepad++ & Scintilla SDKs with a right-docked chat sidebar, 8 plugin menu commands, and global shortcuts (Ctrl+Alt+G/A/E/F).",
      "Non-Blocking Async WinHTTP: Dispatches editor context over WinHTTP to a local bridge without freezing Scintilla typing or UI scrolling.",
      "Local Bridge & Distribution: Packaged with automated 1-click install.bat, CMake build scripts, and standalone ModeeAI-v2.8.0-x64.zip release artifacts.",
    ],
    impact: "Shipped public v2.8.0 Windows x64 binary release on GitHub.",
    tags: ["C++", "Win32 API", "WinHTTP", "Notepad++ SDK", "Python Bridge", "CMake"],
    githubUrl: "https://github.com/mdey0108/ModeeAI",
    liveUrl: null,
  },
  {
    id: "ig-orbit",
    title: "IG Orbit",
    subtitle: "Privacy-First Instagram Follower & Unfollow Chrome Extension",
    category: "Tools & Extensions",
    badge: "Chrome MV3 · v1.0.5",
    glowColor: "rgba(223, 184, 118, 0.48)",
    summary:
      "100% local Manifest V3 Chrome Extension (v1.0.5) that audits Instagram followers vs following inside the browser session, identifies non-followers, protects whitelisted accounts, and batch-unfollows safely with anti-ban pacing.",
    problem:
      "Third-party Instagram unfollow apps demand your password or cloud tokens, risking account compromise and sudden rate-limit bans.",
    architecture: [
      "Dual-World MV3 Architecture: Uses a MAIN world page bridge (instagram-page-bridge.js) for native same-origin session cookies & CSRF tokens alongside an ISOLATED world orchestrator and popup dashboard.",
      "Anti-Ban Safety Engine: Randomized inter-action delays, mandatory batch cooldown pauses, daily unfollow caps, whitelist protection, and automatic pause on HTTP 429 or checkpoint signals.",
      "Local Audit & Export: Persists scan results, action logs, and CSV exports purely in chrome.storage.local — zero external servers.",
    ],
    impact: "Packaged as ig-orbit-v1.0.5.zip ready for Chrome Web Store with dedicated privacy documentation.",
    tags: ["Chrome MV3", "JavaScript", "MAIN/ISOLATED Bridge", "Rate-Limit Guard", "Local Storage"],
    githubUrl: "https://github.com/mdey0108/ig-orbit",
    liveUrl: null,
  },
  {
    id: "alcohal-intelligence",
    title: "Alcohal Intelligence : the true AI",
    subtitle: "Decentralized P2P AI Compute Mesh (Windows .exe + Android .apk)",
    category: "AI & Agents",
    badge: "Rust + Tauri v2 + React",
    glowColor: "rgba(243, 229, 171, 0.48)",
    summary:
      "Cross-platform Tauri v2 (Rust + React 19 + TypeScript) P2P AI swarm app connecting desktop GPUs, offline ARM64 llama.cpp mobile inference, and encrypted blind API key sharing over a single codebase.",
    problem:
      "Powerful local LLMs need heavy PC GPUs, while mobile phones sit idle or pay repeatedly for cloud keys — with no unified mesh to share local or API-backed compute safely.",
    architecture: [
      "Rust Core Backend: Implements hardware_profiler.rs (RAM/VRAM Tier 1–5 detection), P2P DHT peer discovery & token routing (p2p_swarm.rs), and multi-model GGUF seeding.",
      "Dual Inference Engines: Runs CUDA/ROCm sidecar inference on Windows 64-bit PCs and native ARM64 llama.cpp FFI on Android for offline pocket chat.",
      "Blind P2P Key Vault: API Sommeliers host OpenAI/Groq/OpenRouter endpoints behind custom_api_proxy.rs with RPM/token quotas so peers stream answers without ever seeing host keys.",
    ],
    impact: "Built cross-platform from one codebase targeting both Windows .exe installers and Android .apk builds.",
    tags: ["Rust", "Tauri v2", "React 19", "TypeScript", "llama.cpp", "P2P Mesh"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "mflix",
    title: "Mflix — Movies & More",
    subtitle: "Telegram TDLib-Powered Video Streaming & Vault Flutter App",
    category: "Full-Stack & Mobile",
    badge: "Public GitHub · Dart/TDLib",
    glowColor: "rgba(197, 155, 39, 0.5)",
    summary:
      "Netflix-inspired zero-storage-cost Flutter mobile app backed by Telegram's native TDLib C++ engine, TMDb metadata enrichment, multi-quality filename grouping, and Saved Messages vault sync.",
    problem:
      "Hosting video files on cloud servers is expensive, while browsing Telegram movie channels feels cluttered with chat bubbles and scattered quality variants.",
    architecture: [
      "Native TDLib Auth & Indexing: Integrates Phone/OTP/2FA TDLib session management, IndexedStack instant tab caching, and searchChatMessages / searchPublicPosts across channels.",
      "TMDb Enrichment & Smart Grouping: Parses filenames (1080p, 4K, BluRay, year) to group duplicate uploads into one movie card with posters, ratings, and Indian regional trending feeds.",
      "SQLite Vault & Live Downloads: Persists video metadata and download progress in LocalDatabase v2, supportsSaved Messages 'My Vault' forwarding, and launches ExoPlayer playback.",
    ],
    impact: "Built and tested end-to-end on physical Android devices as a zero-infrastructure media app.",
    tags: ["Flutter", "Dart", "TDLib", "TMDb API", "SQLite", "ExoPlayer"],
    githubUrl: "https://github.com/mdey0108/Mflix-MoviesAndMore",
    liveUrl: null,
  },
  {
    id: "imatechboy-factory",
    title: "@imatechboy Video & Reel Factory",
    subtitle: "Autonomous 60 FPS Tech Explainer & YouTube Scheduling Pipeline",
    category: "Automation & Creative",
    badge: "150+ Reels & 40+ Masterclasses",
    glowColor: "rgba(229, 193, 88, 0.5)",
    summary:
      "End-to-end automated video creation and publishing pipeline combining live tech trend discovery, Devanagari TTS voice synthesis, GPU-accelerated 60 FPS HTML/Remotion rendering, FFmpeg mastering, and YouTube scheduling.",
    problem:
      "Producing daily high-retention coding reels and long-form Hindi/Hinglish tutorials manually requires scripting, recording, editing, captioning, thumbnail design, and scheduling every single day.",
    architecture: [
      "Live Discovery & Virality Scoring: Queries Google News RSS, Hacker News, and Reddit with 30-day history.json deduplication, then scores 7+ candidate hooks on a 1–10 virality rubric.",
      "True 60 FPS Rendering & Audio Mastering: Combines Supertonic-3 M1 / edge-tts Devanagari voiceovers, WordBoundary karaoke captions, Playwright GPU hardware rasterization / Remotion TSX, and FFmpeg -16 LUFS loudnorm.",
      "YouTube Data API v3 Automation: Automatically uploads 1080p60 videos, custom viral cover thumbnails, and clickable timestamps/chapters on schedule.",
    ],
    impact: "Rendered & scheduled a 30-day 150-Reel 'DSA with Java' series, 30 FHD DSA Masterclasses, 10-Day Python series, and a 67-min RAG Masterclass.",
    tags: ["Python", "Playwright", "Remotion", "FFmpeg", "Supertonic TTS", "YouTube API v3"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "reelshort",
    title: "ReelShort Desktop Studio",
    subtitle: "AI Viral Short-Clip Extractor (Electron + Gemini 2.5 + FFmpeg)",
    category: "Automation & Creative",
    badge: "Electron .exe Installer",
    glowColor: "rgba(223, 184, 118, 0.45)",
    summary:
      "Cross-platform Electron desktop application that downloads long-form videos via yt-dlp, analyzes temporal highlights with Gemini 2.5 or OpenRouter frame sampling, and renders vertical 9:16 shorts with FFmpeg.",
    problem:
      "Turning podcasts and long tutorials into vertical Instagram Reels/Shorts involves manually scrubbing hours of footage for high-energy moments and reframing speakers.",
    architecture: [
      "Secure Electron Shell & Built-In SQLite: Context-isolated IPC bridge paired with Node's native node:sqlite for job queues — zero Visual Studio C++ build dependency.",
      "Dual AI Provider Engine: Uploads up to 2GB videos natively to Google Gemini (@google/genai) for temporal scoring & crop coordinates, with an OpenRouter frame-extraction fallback.",
      "FFmpeg Pipeline & Captions: Automatically crops 9:16 frames, trims clips cleanly, and outputs per-reel .txt social caption files alongside ReelShort Setup 1.0.0.exe.",
    ],
    impact: "Packaged complete Windows installer (ReelShort Setup 1.0.0.exe) from reviewed PRD & TRD blueprints.",
    tags: ["Electron", "Node.js", "Gemini 2.5", "FFmpeg", "yt-dlp", "node:sqlite"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "nexus-ai-hub",
    title: "Nexus AI Hub",
    subtitle: "Full-Stack Hybrid Ollama + Google Gemini Chat Platform",
    category: "AI & Agents",
    badge: "Public GitHub",
    glowColor: "rgba(243, 229, 171, 0.45)",
    summary:
      "Enterprise-structured AI chat workspace built with Java 21 Spring Boot 3.2, Spring Security JWT, MySQL 8, and React + Vite — letting users switch dynamically between local Ollama models and cloud Google Gemini inside persistent sessions.",
    problem:
      "Teams and developers want one authenticated workspace that keeps chat history in SQL while switching freely between offline Ollama models and cloud Gemini without losing context.",
    architecture: [
      "Spring Boot 3.2 + JWT Security: Stateless JwtFilter + BCrypt user accounts isolate chat threads per user inside MySQL 8 via Spring Data JPA.",
      "Dynamic Model Routing: Dispatches requests via OllamaOptions for local inference or RestTemplate for Gemini API, loading full prior session history from DB.",
      "React + Vite Frontend: Side-panel old-chat browser allowing instant session resumption and live model dropdown selection.",
    ],
    impact: "Full-stack monorepo (NEXUSAIHUBAPI + NEXUSAIHUBUI) published on GitHub.",
    tags: ["Java 21", "Spring Boot 3", "React", "MySQL 8", "JWT", "Ollama", "Gemini API"],
    githubUrl: "https://github.com/mdey0108/NexusAIHub",
    liveUrl: null,
  },
  {
    id: "gyaanguru-ai",
    title: "GyaanGuru AI",
    subtitle: "Personalized AI Learning Roadmaps & Quiz Engine",
    category: "AI & Agents",
    badge: "Public GitHub",
    glowColor: "rgba(229, 193, 88, 0.45)",
    summary:
      "Full-stack AI tutoring platform pairing a Java 17 Spring Boot 3.4.1 API (GyaanGuruAPI) with a React + TypeScript + Vite interface (GyaanGuruUI) to generate structured study roadmaps, concept breakdowns, and adaptive quizzes.",
    problem:
      "Self-learners get overwhelmed by scattered tutorials and lack structured milestone paths, interactive quizzes, and progress tracking.",
    architecture: [
      "Decoupled Spring Boot 3.4.1 API: Handles JWT-authenticated learners, MySQL persistence for roadmaps & quiz scores, and LLM prompt orchestration.",
      "TypeScript + Vite UI: Clean interactive lesson flow, topic drills, and personalized learning track navigation.",
    ],
    impact: "Published open-source Java + TypeScript monorepo on GitHub.",
    tags: ["Java 17", "Spring Boot 3.4", "TypeScript", "React", "Vite", "MySQL", "JWT"],
    githubUrl: "https://github.com/mdey0108/gyaanguru.ai",
    liveUrl: null,
  },
  {
    id: "logkyakahenge",
    title: "LogKyaKahenge — AI Log Analyzer",
    subtitle: "Zero-Coupling Spring Boot Batch Log RCA Engine",
    category: "Java & Enterprise",
    badge: "Public GitHub",
    glowColor: "rgba(197, 155, 39, 0.48)",
    summary:
      "Standalone Spring Boot 3.3.5 CLI & analyzer tool that watches Java Batch Job log directories read-only, extracts stack traces, and generates root-cause analyses plus code fixes via Ollama or AWS Bedrock Claude.",
    problem:
      "Production support teams waste hours manually scrolling multi-megabyte batch logs to diagnose recurring exceptions and write RCA summaries.",
    architecture: [
      "Strict Zero-Coupling Design: Observes target batch log folders via filesystem only — zero shared code, IPC, or runtime hooks into production batch apps.",
      "Pluggable AI Abstraction: Clean AIService interface backed by OllamaAIServiceImpl (Java HttpClient) and BedrockAIServiceImpl (AWS SDK v2 Claude), writing timestamped remediation reports to AI_fix.txt.",
      "Battle-Tested Quality: Comprehensive unit & WireMock 3 integration tests with JUnit 5, Mockito, and JaCoCo coverage.",
    ],
    impact: "Open-sourced modular RCA tool directly inspired by enterprise production support workflows.",
    tags: ["Java 17/21", "Spring Boot 3.3", "Ollama", "AWS Bedrock", "WireMock", "JUnit 5"],
    githubUrl: "https://github.com/mdey0108/logkyakahenge",
    liveUrl: null,
  },
  {
    id: "converttopdf",
    title: "Spring Boot Batch File Converter",
    subtitle: "High-Concurrency Multi-Format Document Pipeline (PDF / TIFF)",
    category: "Java & Enterprise",
    badge: "Public GitHub",
    glowColor: "rgba(223, 184, 118, 0.45)",
    summary:
      "Database-free, high-throughput Java Spring Boot Batch utility converting .txt, .csv, Outlook .msg emails, and images into standardized PDF or TIFF documents with dynamic CSV audit reporting.",
    problem:
      "Enterprise document ingestion pipelines receive mixed formats (emails, images, text, CSVs) that must be normalized into archival PDF/TIFF at scale without database lock bottlenecks.",
    architecture: [
      "Multi-Threaded Spring Batch: Processes large document batches concurrently without DB persistence overhead.",
      "Multi-Parser Engine: Handles plain text, CSV tabular rendering, Outlook .msg extraction, and embedded raster images.",
      "CSV Telemetry: Emits execution status, throughput, and failure audits directly to structured CSV reports.",
    ],
    impact: "Open-sourced standalone Spring Batch enterprise utility on GitHub.",
    tags: ["Java", "Spring Boot", "Spring Batch", "PDF / TIFF", "CSV Reporting"],
    githubUrl: "https://github.com/mdey0108/converttopdf",
    liveUrl: null,
  },
  {
    id: "bharatpay",
    title: "BharatPay — Indian Banking REST API",
    subtitle: "Java 21 + Spring Boot 3.3 UPI / IFSC / RuPay Payment Sandbox",
    category: "Java & Enterprise",
    badge: "Backend + Interactive UI",
    glowColor: "rgba(243, 229, 171, 0.45)",
    summary:
      "Layered Java 21 Spring Boot 3.3 payment gateway API & interactive banking dashboard supporting UPI VPA, IMPS/NEFT/RTGS with IFSC validation, Net Banking, RuPay cards, and webhook callbacks.",
    problem:
      "Standard payment tutorials ignore Indian financial rails — missing VPA format validation, 11-character IFSC routing checks, INR defaults, and webhook state transitions.",
    architecture: [
      "Clean Layered Spring Boot: Thin PaymentController, immutable Java record DTOs (PaymentRequest/Response/WebhookPayload), JPA MySQL Payment entity, and GlobalExceptionHandler.",
      "India-First Validation: Regex-enforced UPI handles (user@bank), IFSC routing codes (e.g., SBIN0001234), and state-machine PaymentStatus lifecycle.",
      "Interactive Portal: Companion UI allowing real-time test transfers, method switching, and transaction telemetry inspection.",
    ],
    impact: "Complete Spring Boot 3.3 REST API + banking portal UI built and verified locally.",
    tags: ["Java 21", "Spring Boot 3.3", "Spring Data JPA", "MySQL", "UPI / IFSC", "REST API"],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: "med-app",
    title: "MeD — Dawai Ghar Tak",
    subtitle: "Village Medicine Delivery PWA & Native Flutter Mobile App",
    category: "Full-Stack & Mobile",
    badge: "Live PWA + Flutter APK",
    glowColor: "rgba(223, 184, 118, 0.5)",
    summary:
      "Zero-server-cost rural medicine ordering platform built both as a Hindi/Hinglish Progressive Web App (Google Sheets + Apps Script + ImgBB) and a native Flutter mobile app with multi-photo prescription uploads.",
    problem:
      "Small villages lack complex e-pharmacy delivery logistics or budgets for paid cloud servers, yet patients and local chemists need simple photo-based medicine ordering.",
    architecture: [
      "Dual-Stack Evolution: Started as an ultra-lightweight SPA backed by Google Apps Script & ImgBB; later natively rewritten in Flutter (com.mdey0108.med_app) with up to 8 camera/gallery prescription uploads.",
      "Midnight-Normalized Delivery Routing: Backend normalizes intended delivery dates across 'Aaj', 'Kal', 'Hafte Mein', and auto-archives past orders into History tabs for both patients and shopkeepers.",
      "WhatsApp-Native Onboarding: Zero-friction registration and password reset routed via WhatsApp deep links.",
    ],
    impact: "Live web portal deployed on GitHub Pages plus native Flutter Android & iOS project.",
    tags: ["Flutter", "JavaScript PWA", "Google Apps Script", "ImgBB", "WhatsApp Flow"],
    githubUrl: "https://github.com/mdey0108/MeD-App",
    liveUrl: "https://mdey0108.github.io/MeD-App/",
  },
  {
    id: "shree-gajak",
    title: "Shree Gajak — Indore Live Store",
    subtitle: "Bilingual Serverless Firestore Catalog & Admin Portal",
    category: "Full-Stack & Mobile",
    badge: "Live Storefront",
    glowColor: "rgba(229, 193, 88, 0.45)",
    summary:
      "Bilingual (EN / हिंदी) serverless e-commerce storefront and live inventory admin dashboard for Shree Gajak in Indore, powered by Cloud Firestore real-time subscriptions, Firebase Auth, and validated WhatsApp checkout.",
    problem:
      "Local traditional sweet shops need instant online catalogs with live price/stock edits and direct WhatsApp ordering without paying monthly Shopify fees.",
    architecture: [
      "Serverless Firebase Stack: Real-time Firestore product & store-setting subscriptions paired with Firebase Auth-protected billa-admin.html management portal and ImgBB media hosting.",
      "Strict Checkout Drawer: Bilingual cart drawer enforcing required customer name, phone, and delivery address validation before formatting WhatsApp order payloads.",
      "Installable PWA: Offline manifest and service worker optimized for mobile shoppers.",
    ],
    impact: "Live in production at shree-gajak.web.app.",
    tags: ["JavaScript", "Cloud Firestore", "Firebase Auth", "PWA", "Bilingual EN/HI"],
    githubUrl: null,
    liveUrl: "https://shree-gajak.web.app",
  },
  {
    id: "bachha-party",
    title: "BachhaParty Learning Arcade",
    subtitle: "Multi-Route Kids EdTech Games Platform (React + TypeScript)",
    category: "Full-Stack & Mobile",
    badge: "Live on Firebase",
    glowColor: "rgba(243, 229, 171, 0.45)",
    summary:
      "Unified multi-app React + TypeScript + Vite learning portal serving tailored sub-apps at /AadyaDas (Class 4 English) and /ArgaDas (Class 3 Math) with 6 animated educational games and persistent progress tracking.",
    problem:
      "Creating joyful, ad-free, personalized learning mini-games for young siblings with separate curricula hosted cleanly under one zero-cost Firebase project.",
    architecture: [
      "Multi-Subpath Build Pipeline: Custom Node build script bundles unified portal + separate Vite BASE_URL SPAs (/AadyaDas and /ArgaDas) into one Firebase Hosting target.",
      "6 Custom Educational Games: Sky Word Catcher, Poké-Train Sentence Builder, Treasure Pair Match, Fridge Balloon Pop, Oggy's Vault Cracker, and Pizza Scale Balance.",
      "Persistent Quests & Scores: Consistent navbar across apps with local score persistence and kid-safe progress reset controls.",
    ],
    impact: "Live at bachha-party.web.app with dedicated routes for both kids.",
    tags: ["React", "TypeScript", "Vite", "Firebase Hosting", "EdTech Games"],
    githubUrl: null,
    liveUrl: "https://bachha-party.web.app",
  },
  {
    id: "arrow-trace-games",
    title: "Arrow Trace & Twenty5Apps Mobile Games",
    subtitle: "150-Level Flutter Puzzle + Godot 2048 & Creature Runner",
    category: "Automation & Creative",
    badge: "Android APK + iOS CI",
    glowColor: "rgba(197, 155, 39, 0.48)",
    summary:
      "Suite of offline-first mobile games under Twenty5Apps — featuring Arrow Trace (150 deterministic grid puzzles in Flutter CustomPainter), Godot-powered 2048 Enhanced, and Creature Runner, complete with AdMob monetization and GitHub Actions iOS IPA builds.",
    problem:
      "Shipping cross-platform ad-supported casual mobile games for both Android and iOS without owning a local Mac build machine.",
    architecture: [
      "60/120 FPS CustomPainter Engine: Arrow Trace generates 150 guaranteed-solvable Easy/Medium/Hard puzzles with hearts, stars, coins, 3 unlockable themes, synthesized WAV SFX, and haptics.",
      "Zero-Mac iOS CI Pipeline: Compiles signed/release Android APKs & AABs locally while automating macOS Xcode unsigned .ipa builds via GitHub Actions workflows.",
      "AdMob Monetization & Play Kit: Integrates Banner, Interstitial, and Rewarded extra-life/coin ads plus live GitHub Pages privacy policy.",
    ],
    impact: "Compiled Android APK/AAB + iOS IPA artifacts and published Play Store submission kit & live policy page.",
    tags: ["Flutter", "CustomPainter", "Godot Engine", "Google AdMob", "GitHub Actions iOS"],
    githubUrl: null,
    liveUrl: "https://mdey0108.github.io/arrow-trace-privacy-policy/",
  },
  {
    id: "blog-ecom-platforms",
    title: "BlogApp & Ecom-Store",
    subtitle: "Spring Boot 3 + Spring Security JWT Full-Stack Platforms",
    category: "Java & Enterprise",
    badge: "Public GitHub",
    glowColor: "rgba(223, 184, 118, 0.45)",
    summary:
      "Full-stack Spring Boot platforms showcasing clean backend security and multi-client delivery — BlogApp (Spring Security 6 JWT, rich posting, comments, admin panel) alongside a tri-client Ecom-Store architecture (Spring Boot + React + Flutter).",
    problem:
      "Demonstrating production-grade authentication, role authorization, and shared REST API contracts across web and mobile frontends.",
    architecture: [
      "BlogApp (Java 17 + Spring Boot 3): Implements Spring Security 6 JWT authentication, MySQL Hibernate JPA entities, nested comments, likes, user profiles, and admin moderation.",
      "Ecom-Store Tri-Client Setup: Spring Boot REST backend paired with Maven-bundled React Vite storefront, Flutter mobile client, and automated PhonePe/wishlist API test scripts.",
    ],
    impact: "BlogApp open-sourced on GitHub with full setup docs and end-to-end authentication.",
    tags: ["Java 17", "Spring Boot 3", "Spring Security", "JWT", "MySQL", "React", "Flutter"],
    githubUrl: "https://github.com/mdey0108/blog_app",
    liveUrl: null,
  },
  {
    id: "filevault-sas",
    title: "FileVault & SAS-Manager",
    subtitle: "Dockerized Django/React File Vault + Node.js Retail Inventory",
    category: "Full-Stack & Mobile",
    badge: "Public GitHub",
    glowColor: "rgba(243, 229, 171, 0.42)",
    summary:
      "Two practical data-management web apps: FileVault (Django 4 REST Framework + React 18 TypeScript + TanStack Query + Docker Compose) and SAS-Manager (mobile-first Node.js + Express retail stock & Excel .xlsx billing dashboard).",
    problem:
      "Small teams need fast file organization with volume persistence, while local shopkeepers need instant Excel-compatible stock & sales tracking without heavy database setups.",
    architecture: [
      "FileVault: Dockerized Django REST backend + Gunicorn/WhiteNoise serving a React 18 TypeScript + Tailwind frontend powered by TanStack Query.",
      "SAS-Manager: Lightweight Express REST API with session auth, Multer bulk .xlsx spreadsheet import, real-time sales deduction, and instant Excel inventory/sales exports.",
    ],
    impact: "Both repositories open-sourced on GitHub with Docker and Node deployment configurations.",
    tags: ["Django DRF", "React TS", "TanStack Query", "Docker", "Node.js", "Express", "Excel (.xlsx)"],
    githubUrl: "https://github.com/mdey0108/filevault-application",
    liveUrl: null,
  },
  {
    id: "java-utilities-security",
    title: "DBGrab, XML-Cleaner & WhoRU",
    subtitle: "Enterprise Java Data Tools & Security Awareness Demo",
    category: "Java & Enterprise",
    badge: "Public GitHub",
    glowColor: "rgba(229, 193, 88, 0.42)",
    summary:
      "Foundational utility suite covering DBGrab (Java JDBC extractor for Oracle/MySQL/Postgres), XML-Cleaner (XML sanitization pipeline for database ingestion), and WhoRU (browser camera permission security-awareness demo).",
    problem:
      "Automating repetitive enterprise SQL extraction & dirty XML cleanup jobs, plus demonstrating browser permission social-engineering risks in cybersecurity workshops.",
    architecture: [
      "DBGrab & XML-Cleaner: Configurable Java Maven CLI utilities built for JDBC query export, CSV output generation, tag sanitization, and encoding repair.",
      "WhoRU: Early cybersecurity awareness project demonstrating how browser MediaDevices prompts behave behind templated landing pages.",
    ],
    impact: "All three repositories maintained publicly on GitHub.",
    tags: ["Java", "JDBC", "Oracle DB", "XML Parsing", "Maven", "Security Awareness"],
    githubUrl: "https://github.com/mdey0108/DBGrab",
    liveUrl: null,
  },
  {
    id: "creative-web-experiments",
    title: "Ambient Radios, 3D Odyssey & Babaji API",
    subtitle: "Gymmfree, Pub97, Code Radio, Backend Odyssey 3D & Humor APIs",
    category: "Automation & Creative",
    badge: "Live Web Apps",
    glowColor: "rgba(223, 184, 118, 0.45)",
    summary:
      "Collection of creative frontend and developer toys: themed ambient radio web apps (Gymmfree Radio & Pub97 live on Firebase, Code Radio), Backend Odyssey 3D (Three.js Catmull-Rom galaxy roadmap), and the lightweight Babaji Ka Pravachan curl/JSON wisdom API.",
    problem:
      "Keeping engineering fun — experimenting with WebGL scroll choreography, YouTube-synced ambient players, and terminal-first microservice humor.",
    architecture: [
      "Ambient Radios (React 19 + Vite + Tailwind): Live workout & craft-bar audio experiences deployed at gymmfree.web.app and pub97nt.web.app alongside terminal-themed Code Radio.",
      "Backend Odyssey 2026: React Three Fiber + @react-three/postprocessing scroll camera flying through 13 3D curriculum planets.",
      "Babaji Ka Pravachan API: Ultra-lightweight endpoint serving 300+ satirical Baba-style developer truths via web UI and curl.",
    ],
    impact: "Gymmfree Radio & Pub97 live in production on Firebase Hosting.",
    tags: ["React 19", "Three.js / R3F", "GSAP", "Firebase Hosting", "REST / curl"],
    githubUrl: null,
    liveUrl: "https://gymmfree.web.app",
  },
];
