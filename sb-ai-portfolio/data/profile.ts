// ============================================================================
// PROFILE DATA — single source of truth for every section and the AI chat.
// ============================================================================

export const PROFILE = {
  name: "Soumyajit Basak",
  logo: "SB // AI",
  headline: "Data Scientist × Generative AI Engineer",
  status: "Available for AI Opportunities",
  location: "Greater Kolkata Area, India",
  email: "soumyajit.basak2014@gmail.com",
  linkedin: "https://www.linkedin.com/in/soumyajit-basak996/",
  github: "https://github.com/B-Soumya",
  website: "https://sites.google.com/view/basakstat",
  topmate: "https://topmate.io/soumyajit_basak",
  company: "https://www.databreaksai.co.in/",

  typedRoles: [
    "Data Scientist",
    "GenAI · LLM · AI Agent Developer",
    "Pricing Optimization & Simulation",
    "RAG Systems Architect",
    "Founder @ DatabreaksAI",
  ],

  about: [
    "Passionate about solving complex business problems using data-driven insights. With 5+ years across Data Science, Data Engineering and Analytics, I build scalable, end-to-end systems that drive strategic decisions.",
    "Currently a Data Scientist at Aria Intelligent Solutions, I develop advanced pricing and optimization systems — a Geospatial Pricing Intelligence Engine on BigQuery, SKU-level portfolio optimization, and an AI platform that turns natural language into solved Linear Programming models (PuLP).",
    "Previously I built NLP systems in biopharma: GPT-4, Databricks, Azure and PySpark analyzing 1M+ Medical Voice-of-Customer records across clinical trials.",
  ],

  stats: [
    { value: 5, suffix: "+", label: "Years in Data & AI" },
    { value: 1, suffix: "M+", label: "Records NLP-analyzed" },
    { value: 99, suffix: "%", label: "Peak automation savings" },
    { value: 4, suffix: "", label: "Industries served" },
  ],

  experience: [
    {
      role: "Data Scientist",
      company: "Aria Intelligent Solutions",
      period: "Apr 2025 — Present",
      location: "Kolkata",
      points: [
        "Geospatial Pricing Intelligence Engine (BigQuery + Python): branch-level price percentiles via 2D KS distribution similarity, proximity logic and auto-recovery fallbacks.",
        "AI price-optimization platform: natural language → intent detection → constraint parsing → simulations → LPP solved with PuLP.",
        "HMSA & ASM market-structure frameworks for FMCG (US Mayo & Spreads, Germany Maggi & Knorr) with MDS, switching matrices, VTM and PVP simulators.",
        "SPS Symmetric Switching Matrix explorer (Streamlit) — 97.5% analysis time saved.",
        "SmartArt→Excel automation with lxml — hours to seconds (99.8% faster).",
      ],
      tags: ["Python", "BigQuery", "PuLP", "Streamlit", "Optimization"],
    },
    {
      role: "Founder",
      company: "DatabreaksAI",
      period: "Jan 2022 — Present",
      location: "Kolkata",
      points: [
        "EdTech platform: live data analysis, data-science courses, resume building, interview prep and career counselling.",
      ],
      tags: ["EdTech", "Mentoring"],
    },
    {
      role: "Business Analyst — NLP Data Scientist",
      company: "Genpact",
      period: "Aug 2024 — Mar 2025",
      location: "Bengaluru",
      points: [
        "GPT-4 sentiment pipeline for Medical Voice-of-Customer reviews — HCP sentiment across product satisfaction.",
        "Azure OpenAI + Databricks + PySpark processing 1M+ records in real time.",
        "Fine-tuned GPT-4 on MVoC data: +30% sentiment accuracy; Argilla annotation workflows; Power BI dashboards.",
      ],
      tags: ["GPT-4", "Azure", "Databricks", "PySpark"],
    },
    {
      role: "Business Analyst — Data Scientist",
      company: "Genpact",
      period: "Jan 2023 — Jul 2024",
      location: "Bengaluru",
      points: [
        "AR/AP automation: Amex P-Card reconciliation −98% functional time.",
        "Python APIs to OracleDB, Postgres, SAP HANA, SQL Server; 10+ SAP BO reports on HANA/Snowflake.",
        "Vizient Vistex optimization (SQL + SSIS): 94% FT savings; Tableau DCO trend analysis.",
      ],
      tags: ["Python", "SQL", "SSIS", "Tableau"],
    },
    {
      role: "Business Analyst — Python & Spotfire Developer",
      company: "Genpact",
      period: "Sep 2021 — Dec 2022",
      location: "Kolkata",
      points: [
        "Price Catalog MDM automation (−95% time), invoice automation (−97%), site-level AP automation (−99%).",
        "Web scraping (BeautifulSoup, Selenium); Spotfire dashboards for Time & Material contracts.",
      ],
      tags: ["Python", "Spotfire", "Selenium"],
    },
    {
      role: "Early Career — Research & Analytics",
      company: "NESCODE · ISI Kolkata · ACRA · Chegg",
      period: "2019 — 2021",
      location: "India",
      points: [
        "Groundwater-quality prediction for Bangladesh (UNICEF/KTH program); NIPFP survey analytics in R; math modelling at Indian Statistical Institute; Probability & Statistics SME at Chegg.",
      ],
      tags: ["Statistics", "R", "Research"],
    },
  ],

  projects: [
    {
      title: "Geospatial Pricing Intelligence Engine",
      subtitle: "Branch-level pricing benchmarks at scale",
      description:
        "End-to-end engine on BigQuery + Python computing branch-level price percentiles using 2D KS distribution similarity, proximity logic, customer segmentation and auto-recovery fallbacks.",
      tech: ["Python", "BigQuery", "Geospatial", "Statistics"],
      accent: "#22d3ee",
      metric: "2D-KS similarity",
    },
    {
      title: "AI Price-Optimization Platform",
      subtitle: "Natural language → optimal pricing strategy",
      description:
        "Interprets plain-English objectives, parses constraints and bounds, runs price simulations and solves LPP with PuLP — delivering optimal strategies automatically.",
      tech: ["LLMs", "PuLP", "Simulation", "Python"],
      accent: "#e879f9",
      metric: "NL → LPP",
    },
    {
      title: "ReadDocAI",
      subtitle: "Billion-scale zero-hallucination RAG",
      description:
        "Multi-tenant document intelligence over PDF/Word/Excel/text. Ollama embeddings + reranking, Claude synthesis, Milvus/pgvector. Every answer grounded and cited — or an honest abstention.",
      tech: ["Claude", "Milvus", "Ollama", "FastAPI", "Docker"],
      accent: "#8b5cf6",
      metric: "6-layer grounding",
    },
    {
      title: "SPS Switching-Matrix Explorer",
      subtitle: "SKU × SKU switching behaviour",
      description:
        "Interactive Seriated Purchase Structure matrix in Python/Streamlit/Pandas — dynamic exploration across multi-attribute configurations for portfolio optimization.",
      tech: ["Streamlit", "Pandas", "Market Structure"],
      accent: "#22d3ee",
      metric: "97.5% time saved",
    },
    {
      title: "SmartArt → Excel Automation",
      subtitle: "Hierarchy extraction at machine speed",
      description:
        "Parses XML SmartArt with lxml, automates attribute mapping and PPG-level aggregation, generating multi-sheet Excel outputs through an intuitive UI.",
      tech: ["Python", "lxml", "Streamlit"],
      accent: "#e879f9",
      metric: "99.8% faster",
    },
    {
      title: "RiskAI — RBI Guidelines RAG",
      subtitle: "Multi-agent compliance assistant",
      description:
        "CrewAI Researcher + Communicator agents over RBI Master Directions: hybrid retrieval (FAISS + BM25, RRF), cross-encoder reranking, HyDE query expansion, compliance-gap analysis and a live observability tab.",
      tech: ["CrewAI", "FAISS", "BM25", "Groq", "Streamlit"],
      accent: "#34d399",
      metric: "5-tab workbench",
    },
    {
      title: "Reclytics AI",
      subtitle: "Chat & recommendations for research papers",
      description:
        "Multi-agent framework — Document Parser, Summarizer, Segmentation, Recommendation and Chat agents — over research papers, running on free-tier Groq Llama, Gemini and Qwen with local sentence-transformer embeddings.",
      tech: ["Multi-Agent", "RAG", "Groq", "Gemini", "Ollama"],
      accent: "#22d3ee",
      metric: "5 agents",
      links: [{ label: "Live demo", url: "https://reclyticsai.streamlit.app/" }],
    },
    {
      title: "PyTestIQ",
      subtitle: "Agentic AI pytest generator",
      description:
        "Agentic AI tool that auto-generates pytest suites, coverage reports and code-relationship graphs from GitHub/GitLab repos or ZIP files, integrating multiple LLMs (Ollama, Groq, Hugging Face + paid APIs) for flexible, scalable test generation.",
      tech: ["Agentic AI", "Groq", "Ollama", "pytest"],
      accent: "#fbbf24",
      metric: "branch coverage",
      links: [{ label: "Live demo", url: "https://pytestiq.streamlit.app/" }],
    },
    {
      title: "LTF Risk AI — Credit Risk Suite",
      subtitle: "Basel-style risk stack, 9-agent crew",
      description:
        "Multi-agent credit-risk POC on 255K loans: PD/LGD/EAD model tournaments (XGBoost, LightGBM, CatBoost, stacking & blending), Expected Loss, WOE scorecards, fraud detection + early-warning, and SHAP explainability — served in Streamlit.",
      tech: ["Multi-Agent", "XGBoost", "SHAP", "Scorecards", "Streamlit"],
      accent: "#e879f9",
      metric: "PD × LGD × EAD",
    },
    {
      title: "OrderAI — Voice Groceries",
      subtitle: "Family grocery ordering, agent pipeline",
      description:
        "Parents speak a grocery list; a six-agent pipeline (Whisper transcription → LLM parsing → price search → cart optimizer → Twilio notification → Razorpay/Stripe payment) finds the cheapest cart and routes approval to the teenager. FastAPI + web UI with mock fallbacks.",
      tech: ["FastAPI", "Whisper", "LLM Agents", "Twilio", "Payments"],
      accent: "#22d3ee",
      metric: "6-agent pipeline",
    },
    {
      title: "CareFinder — Emergency Care Hub",
      subtitle: "Keyless geo-search for senior care",
      description:
        "Streamlit app locating nearby healthcare, emergency and daily-living help using Uber's H3 hexagonal grid over OpenStreetMap/Overpass — with GPS-aware emergency SOS dialing and zero API keys required.",
      tech: ["H3 Grid", "OpenStreetMap", "Geospatial", "Streamlit"],
      accent: "#8b5cf6",
      metric: "0 API keys",
    },
    {
      title: "keytext · LLMFLOPS",
      subtitle: "Open source & research",
      description:
        "keytext: published Python package for keyword-based text extraction. LLMFLOPS: FLOPs, memory, latency & energy estimator for LLMs. Plus a published ML approach for groundwater quality (SDG 6.0).",
      tech: ["Python Package", "LLM Systems", "Research"],
      accent: "#8b5cf6",
      metric: "PyPI + papers",
      links: [
        { label: "keytext · PyPI", url: "https://pypi.org/project/keytext/" },
        { label: "llm-flops · PyPI", url: "https://pypi.org/project/llm-flops/" },
      ],
    },
  ],

  clients: [
    { name: "Unilever", sector: "FMCG", note: "Market-structure & pricing analytics — HMSA, switching matrices, PVP simulators" },
    { name: "Travis Perkins", sector: "Building Materials", note: "Geospatial pricing intelligence — branch-level percentiles via 2D-KS similarity" },
    { name: "GSK", sector: "Biopharma", note: "GPT-4 Medical Voice-of-Customer analytics across 1M+ records" },
    { name: "McKesson", sector: "Healthcare", note: "AR/AP automation, data APIs & reporting — 98% faster reconciliation" },
    { name: "GE Aerospace", sector: "Aviation", note: "Pricing MDM, invoice & AP automation — up to 99% time saved" },
    { name: "UNICEF · KTH", sector: "Public Health", note: "Groundwater-quality prediction for Bangladesh (SDG 6.0)" },
    { name: "NIPFP", sector: "Public Policy", note: "Survey analytics & socio-economic research in R" },
  ],

  impact: [
    { value: 99.8, suffix: "%", label: "Faster processing", context: "SmartArt→Excel automation" },
    { value: 97.5, suffix: "%", label: "Analysis time saved", context: "SPS matrix explorer" },
    { value: 98, suffix: "%", label: "Functional time cut", context: "Amex P-Card reconciliation" },
    { value: 94, suffix: "%", label: "FT savings", context: "Vizient Vistex optimization" },
    { value: 30, suffix: "%", label: "Accuracy lift", context: "Fine-tuned GPT-4 on MVoC" },
    { value: 1, suffix: "M+", label: "Records processed", context: "Azure · Databricks · PySpark" },
  ],

  skillGroups: [
    {
      name: "Data Science & Optimization",
      skills: [
        ["Statistical Modeling & Simulation", 95],
        ["Machine Learning", 90],
        ["Pricing Optimization (PuLP · LPP)", 92],
        ["NLP & Sentiment Analysis", 90],
        ["Market Structure Analysis", 88],
      ] as [string, number][],
    },
    {
      name: "GenAI & LLMs",
      skills: [
        ["GPT-4 / Azure OpenAI", 90],
        ["Prompt Engineering & Fine-tuning", 88],
        ["RAG & AI Agents", 85],
        ["Claude · Gemini · Groq", 82],
      ] as [string, number][],
    },
    {
      name: "Engineering & Platforms",
      skills: [
        ["Python", 95],
        ["SQL · BigQuery · Snowflake", 88],
        ["PySpark · Databricks", 85],
        ["LangChain · LangGraph", 85],
        ["Streamlit · Docker", 88],
        ["AWS · Azure · GCP", 82],
      ] as [string, number][],
    },
    {
      name: "Tools & Collaboration",
      skills: [
        ["Git · GitHub · GitLab · Bitbucket", 90],
        ["JIRA · Smartsheet", 86],
        ["SSIS · ETL Pipelines", 84],
        ["Power BI · Tableau · Spotfire", 86],
      ] as [string, number][],
    },
    {
      name: "Delivery Leadership",
      skills: [
        ["Technical Project Management", 90],
        ["AI-Powered Platform Design", 90],
        ["AI Agent-Assisted Delivery (Claude · Antigravity · KIRO)", 88],
        ["Vibe Coding / AI Pair Programming (Claude Code)", 90],
        ["Zero-Cost POC Deployment (Vercel · Streamlit)", 92],
      ] as [string, number][],
    },
  ],

  cloudSkills: [
    "Python", "SQL", "BigQuery", "Snowflake", "PySpark", "Databricks",
    "LangChain", "LangGraph", "GPT-4", "Claude", "Gemini", "Deepseek",
    "Groq", "RAG", "CrewAI", "FAISS", "AWS", "Azure", "GCP", "Streamlit",
    "Docker", "PuLP", "NLP", "ML", "Statistics", "Power BI", "Spotfire",
    "SSIS", "Git", "GitLab", "JIRA", "Smartsheet", "Pandas", "R",
  ],

  beliefs: [
    {
      title: "Zoom out before zooming in",
      body: "Every model starts from the business decision it must improve. Map the problem, the workflow and the stakeholders before writing code.",
    },
    {
      title: "Impact only counts when measured",
      body: "From 97.5% analysis-time savings to a 30% accuracy lift — instrument everything, let the numbers argue for the work.",
    },
    {
      title: "Build systems, not scripts",
      body: "Pricing engines, RAG platforms, automation pipelines — reusable systems that outlive their first use case.",
    },
  ],

  education: [
    { degree: "Master's, Biostatistics", school: "International Institute for Population Sciences", period: "2018–2020", note: "Govt. of India Fellowship" },
    { degree: "Bachelor's, Statistics, Mathematics & CS", school: "Ramakrishna Mission Residential College", period: "2015–2018", note: "" },
    { degree: "Higher Secondary, Science with Statistics", school: "Hindu School, Kolkata", period: "2012–2014", note: "" },
  ],

  certifications: [
    "Lean Certified & Green Belt (GB) Trained",
    "Oracle SQL",
    "NLP Real-World Projects in Python",
    "Image Processing with Keras",
    "Introduction to Clinical Research",
  ],

  honors: ["Govt. of India Fellowship", "Special Project Silver Award", "Bronze Award", "Spot Award"],

  blog: [
    {
      title: "Zero-Hallucination RAG: A Defense-in-Depth Stance",
      excerpt: "Six layers between a user's question and a made-up answer — how ReadDocAI grounds every claim or abstains honestly.",
      tag: "RAG",
      date: "2026",
    },
    {
      title: "From English to Linear Programming",
      excerpt: "Teaching an LLM to detect optimization intent, parse constraints, and hand a solvable LPP to PuLP.",
      tag: "Optimization",
      date: "2026",
    },
    {
      title: "1M+ Voices: Industrial-Scale Sentiment with GPT-4",
      excerpt: "Blended prompts, fine-tuning and PySpark pipelines for Medical Voice-of-Customer analytics.",
      tag: "NLP",
      date: "2025",
    },
  ],
};

// ============================================================================
// AI ASSISTANT — local intent-matched knowledge base
// ============================================================================
export type ChatEntry = { keywords: string[]; answer: string };

export const CHAT_KB: ChatEntry[] = [
  {
    keywords: ["experience", "work", "career", "background", "journey", "history"],
    answer:
      "Soumyajit has 5+ years across Data Science, Data Engineering and Analytics. He's currently a Data Scientist at Aria Intelligent Solutions (pricing intelligence & optimization), previously spent ~3.5 years at Genpact serving GSK, McKesson and GE Aerospace, and founded DatabreaksAI, an edtech platform. He started in research at ISI Kolkata and a UNICEF/KTH groundwater program. Scroll to the Experience section for the full timeline.",
  },
  {
    keywords: ["rag", "readdocai", "retrieval", "document", "hallucination"],
    answer:
      "His flagship RAG project is ReadDocAI — a multi-tenant, billion-scale document RAG over PDF/Word/Excel/text. It uses local embeddings + reranking via Ollama (bge-m3), Claude for answer synthesis, and Milvus/pgvector for vectors. Its six-layer anti-hallucination design means every answer is grounded and cited — or the system honestly abstains. Check the Projects section for more.",
  },
  {
    keywords: ["project", "built", "portfolio", "showcase", "system"],
    answer:
      "Featured systems: a Geospatial Pricing Intelligence Engine (BigQuery, 2D-KS similarity), an AI Price-Optimization Platform (natural language → LPP solved with PuLP), ReadDocAI (zero-hallucination RAG), an SPS Switching-Matrix Explorer (97.5% time saved), SmartArt→Excel automation (99.8% faster), and open-source work: keytext (PyPI) and LLMFLOPS. See the Projects section!",
  },
  {
    keywords: ["technology", "technologies", "stack", "tools", "skill", "tech"],
    answer:
      "Core stack: Python, SQL/BigQuery, PySpark, Databricks, Azure. GenAI: GPT-4/Azure OpenAI, Claude, Gemini, Groq, prompt engineering, fine-tuning, RAG & agents. Optimization: PuLP, linear programming, simulation. Viz & apps: Streamlit, Power BI, Tableau, Spotfire. Plus Docker, Selenium, and a strong statistics foundation (MSc Biostatistics).",
  },
  {
    keywords: ["contact", "email", "reach", "hire", "connect", "linkedin", "touch"],
    answer:
      "You can reach Soumyajit at soumyajit.basak2014@gmail.com, on LinkedIn (linkedin.com/in/soumyajit-basak996), or GitHub (github.com/B-Soumya). He's currently open to AI opportunities — the Contact section has all the links.",
  },
  {
    keywords: ["pricing", "optimization", "pulp", "lpp", "simulation"],
    answer:
      "Pricing & optimization is his current specialty at Aria Intelligent Solutions: a Geospatial Pricing Intelligence Engine computing branch-level price percentiles with 2D KS distribution similarity, plus an AI platform that converts natural-language objectives into constraint-parsed, simulation-backed Linear Programming models solved with PuLP.",
  },
  {
    keywords: ["nlp", "sentiment", "gpt", "llm", "genai", "openai", "fine"],
    answer:
      "At Genpact (client GSK) he built a GPT-4 sentiment pipeline for 1M+ Medical Voice-of-Customer records using Azure OpenAI, Databricks and PySpark — fine-tuning GPT-4 for a 30% accuracy lift. He also develops LLM agents, RAG systems, and published LLMFLOPS, an LLM compute/latency/energy estimator.",
  },
  {
    keywords: ["education", "degree", "study", "university", "college", "statistics"],
    answer:
      "MSc in Biostatistics from the International Institute for Population Sciences (Govt. of India Fellowship, 2018–2020), and a Bachelor's in Statistics, Mathematics & Computer Science from Ramakrishna Mission Residential College (2015–2018).",
  },
  {
    keywords: ["databreaks", "founder", "edtech", "teaching", "mentor", "course"],
    answer:
      "Soumyajit founded DatabreaksAI in 2022 — an edtech platform offering live data analysis, data-science courses, resume building, interview preparation and career counselling. Visit databreaksai.co.in.",
  },
  {
    keywords: ["award", "honor", "achievement", "publication", "paper", "package"],
    answer:
      "Honors: Govt. of India Fellowship, Special Project Silver, Bronze and Spot awards. Publications & open source: keytext (a keyword-based text-extraction Python package), LLMFLOPS (LLM FLOPs/memory/latency/energy estimator), and a published ML approach for predicting groundwater quality supporting SDG 6.0.",
  },
  {
    keywords: ["who", "about", "soumyajit", "intro", "summary", "yourself"],
    answer:
      "Soumyajit Basak is a Data Scientist × Generative AI Engineer based in Kolkata, India — 5+ years building pricing optimization systems, NLP pipelines and production GenAI (RAG, agents, LLM fine-tuning) across FMCG, pharma, healthcare and aerospace. He's Lean/GB certified, an ex-Genpact analyst, and founder of DatabreaksAI.",
  },

  {
    keywords: ["agent", "crewai", "rbi", "compliance", "pytest", "test", "paper", "reclytics", "riskai", "pytestiq", "product", "credit", "risk", "orderai", "grocery", "carefinder", "ltf"],
    answer:
      "Beyond client work, Soumyajit ships his own GenAI products: RiskAI (CrewAI multi-agent RAG over RBI Master Directions with FAISS+BM25 hybrid retrieval), LTF Risk AI (a 9-agent Basel-style credit-risk suite: PD/LGD/EAD, scorecards, fraud detection, SHAP), OrderAI (a 6-agent voice grocery pipeline with Whisper, price optimization and payments), CareFinder (keyless H3+OpenStreetMap emergency-care finder), Reclytics AI (5-agent research-paper chat & recommendations), and PyTestIQ (Groq-powered pytest generation). All are in the Featured Systems section.",
  },
];

export const CHAT_FALLBACK =
  "I can tell you about Soumyajit's experience, projects (try \"RAG projects\"), tech stack, education, awards, or how to contact him. What would you like to know?";

export const CHAT_SUGGESTIONS = [
  "Tell me about his experience",
  "Show me his RAG projects",
  "What technologies does he use?",
  "How can I contact him?",
];
