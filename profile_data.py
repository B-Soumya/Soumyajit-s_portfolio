"""
================================================================================
 PROFILE DATA — built from Soumyajit's LinkedIn profile (Aug 2026).
 Everything on the site renders from this one file.
================================================================================
"""

PROFILE = {
    # ---------------------------------------------------------------- identity
    "name": "Soumyajit Basak",
    "headline": "Data Scientist · GenAI & LLM Developer · Pricing Optimization, Simulation & NLP",
    "location": "Greater Kolkata Area, India",
    "email": "soumyajit.basak2014@gmail.com",
    "phone": "7003178047",  # not shown on the site by default
    "linkedin": "https://www.linkedin.com/in/soumyajit-basak996/",
    "github": "https://github.com/B-Soumya",
    "website": "https://sites.google.com/view/basakstat",
    "topmate": "https://topmate.io/soumyajit_basak",
    "company_site": "https://www.databreaksai.co.in/",
    "resume_note": (
        "Data Scientist at Aria Intelligent Solutions and founder of DatabreaksAI. "
        "Open to conversations about pricing optimization, GenAI, and applied data science."
    ),

    # words that type themselves out in the 3D hero
    "typed_roles": [
        "Data Scientist",
        "GenAI · LLM · AI Agent Developer",
        "Pricing Optimization & Simulation",
        "NLP Engineer",
        "Founder @ DatabreaksAI",
        "Lean Certified · GB Trained",
    ],

    # ---------------------------------------------------------------- hero stats
    "stats": [
        ("5+", "Years in Data & AI"),
        ("1M+", "Reviews NLP-analyzed"),
        ("99%", "Peak time saved via automation"),
        ("4", "Industries — FMCG · Pharma · Healthcare · Aerospace"),
    ],

    # ------------------------------------------------------------------ about
    "about": (
        "Passionate about solving complex business problems using data-driven insights. "
        "With 5+ years of experience across Data Science, Data Engineering, and Analytics, "
        "I build scalable, end-to-end solutions that drive strategic decision-making.\n\n"
        "Currently a Data Scientist at Aria Intelligent Solutions, I develop advanced pricing "
        "and optimization systems — a Seriated Purchase Structure (SPS) application for SKU-level "
        "portfolio optimization, a Geospatial Pricing Intelligence Engine on BigQuery and Python, "
        "and an AI-driven pricing platform that converts natural-language instructions into "
        "optimization models, runs simulations, and solves pricing strategies with Linear "
        "Programming (PuLP). Previously I built NLP solutions in the biopharma domain, using "
        "GPT-4, Databricks, Azure, and PySpark to analyze Medical Voice of Customer data across "
        "clinical trials.\n\n"
        "Skilled in Machine Learning, NLP, Python, PySpark, SQL, and cloud platforms, I focus on "
        "robust, scalable systems aligned with business goals — particularly pricing, "
        "optimization, and AI-driven decision systems that create measurable impact."
    ),

    # ------------------------------------------------------------- experience
    "experience": [
        {
            "role": "Data Scientist",
            "company": "Aria Intelligent Solutions",
            "period": "Apr 2025 — Present",
            "location": "Greater Kolkata Area",
            "points": [
                "Built an end-to-end Geospatial Pricing Intelligence Engine (BigQuery + Python) that "
                "dynamically computes branch-level price percentiles using 2D KS distribution "
                "similarity, proximity logic, customer segmentation, and auto-recovery fallbacks.",
                "Developing an AI-driven price-optimization platform that interprets natural-language "
                "instructions — detecting optimization intent, parsing constraints, running price "
                "simulations, and solving LPP with PuLP to deliver optimal pricing strategies.",
                "Designed Hierarchical Market Structure Analysis (HMSA) and Assortment Structure "
                "Modeling (ASM) frameworks for FMCG categories (US Mayo & Spreads, Germany Maggi & "
                "Knorr) using MDS, clustering, switching matrices, VTM and Price-Volume-Profit simulators.",
                "Deployed an interactive SPS Symmetric Switching Matrix (Python · Streamlit · Pandas) "
                "for SKU × SKU switching analysis — saving 97.5% of analysis time.",
                "Built a Streamlit tool automating SmartArt hierarchy extraction and PPG-level volume "
                "aggregation from Excel (lxml), cutting manual processing from hours to seconds (99.8% faster).",
            ],
            "tags": ["Python", "BigQuery", "Streamlit", "PuLP", "Pricing & Optimization"],
        },
        {
            "role": "Founder",
            "company": "DatabreaksAI",
            "period": "Jan 2022 — Present",
            "location": "Kolkata",
            "points": [
                "Building DatabreaksAI, an edtech e-learning platform for data careers.",
                "Live data-analysis and data-science courses, plus resume building, interview "
                "preparation, career counselling, and LinkedIn/Naukri profile optimization.",
            ],
            "tags": ["EdTech", "Data Science", "Mentoring"],
        },
        {
            "role": "Business Analyst — NLP Data Scientist",
            "company": "Genpact",
            "period": "Aug 2024 — Mar 2025",
            "location": "Greater Bengaluru Area",
            "points": [
                "Built a scalable GPT-4 sentiment-analysis pipeline for Medical Voice of Customer "
                "(MVoC) reviews, extracting HCP sentiment across product satisfaction.",
                "Integrated Azure OpenAI and Databricks with PySpark to process 1M+ MVoC records "
                "in real time with accurate label tagging.",
                "Fine-tuned GPT-4 on industry-specific MVoC data, improving sentiment-detection "
                "accuracy by 30%; designed blended prompts and annotation workflows (Argilla).",
                "Delivered interactive Power BI dashboards and omnichannel drug-level insights "
                "to leadership.",
            ],
            "tags": ["GPT-4", "Azure OpenAI", "Databricks", "PySpark", "NLP"],
        },
        {
            "role": "Business Analyst — Data Scientist",
            "company": "Genpact",
            "period": "Jan 2023 — Jul 2024",
            "location": "Greater Bengaluru Area",
            "points": [
                "Consulted on Accounts Receivable / Payable automation: job monitoring, data "
                "engineering, validation, and advanced analytics.",
                "Implemented Amex P-Card reconciliation in Python — a 98% reduction in functional time.",
                "Built Python APIs to OracleDB, Postgres, SAP HANA and SQL Server for data "
                "extraction; developed 10+ SAP BO reports on HANA/Snowflake.",
                "Vizient Vistex optimization with SQL + SSIS delivering 94% FT savings; customer-level "
                "DCO trend analysis in Tableau; authored BRD/TDD/SOP and data-lineage documentation.",
            ],
            "tags": ["Python", "SQL", "SSIS", "SAP BO", "Tableau"],
        },
        {
            "role": "Business Analyst — Python & Spotfire Developer",
            "company": "Genpact",
            "period": "Sep 2021 — Dec 2022",
            "location": "Greater Kolkata Area",
            "points": [
                "Automated Price Catalog Master Data Management for all commercial engines "
                "(95% time saved).",
                "Invoice automation (97% time saved) and site-level Accounts Payable automation "
                "(99% time saved) in Python; source-contract digitization.",
                "Web scraping with BeautifulSoup and Selenium; Spotfire dashboard development, "
                "maintenance and monitoring for Time & Material contracts.",
            ],
            "tags": ["Python", "Spotfire", "Selenium", "Automation"],
        },
        {
            "role": "Early Career — Research & Analytics",
            "company": "NESCODE · ISI Kolkata · ACRA · Chegg",
            "period": "2019 — 2021",
            "location": "India",
            "points": [
                "NESCODE Data Science Trainee: predicted groundwater-quality sustainability for "
                "Bangladesh with Python and Power BI, in a joint program with KTH, DU, ExcelDots, "
                "Ramboll, DPHE, and UNICEF.",
                "Research & Analytics Intern at Ascension Centre (client NIPFP): survey analytics and "
                "phone-number validation in R; socio-economic caste census and tourism data studies.",
                "Summer Research Intern at Indian Statistical Institute, Kolkata: mathematical model "
                "capturing the multiphasic response of population fitness (AERU).",
                "Subject Matter Expert in Probability & Statistics at Chegg and Research Pixie.",
            ],
            "tags": ["Statistics", "R", "Python", "Research"],
        },
    ],

    # ---------------------------------------------------------------- projects
    "projects": [
        {
            "title": "Geospatial Pricing Intelligence Engine",
            "subtitle": "Branch-level pricing benchmarks at scale",
            "description": (
                "End-to-end engine on BigQuery + Python that dynamically computes branch-level "
                "price percentiles using 2D KS distribution similarity, proximity logic, customer "
                "segmentation, and auto-recovery fallback mechanisms."
            ),
            "tech": ["Python", "BigQuery", "Geospatial", "Statistics"],
            "link": "",
            "accent": "#00f5ff",
        },
        {
            "title": "AI Price-Optimization Platform",
            "subtitle": "Natural language → optimal pricing strategy",
            "description": (
                "Interprets plain-English instructions to detect optimization intent, parse "
                "objectives, constraints and bounds, run price simulations, and formulate & solve "
                "LPP with PuLP — delivering optimal pricing strategies automatically."
            ),
            "tech": ["LLMs", "PuLP", "Simulation", "Python"],
            "link": "",
            "accent": "#ff2ec4",
        },
        {
            "title": "ReadDocAI",
            "subtitle": "Billion-scale, zero-hallucination document RAG",
            "description": (
                "Multi-tenant document intelligence over PDF, Word, Excel and text. Local embeddings "
                "+ reranking via Ollama, answer synthesis with Claude, Milvus/pgvector storage. Every "
                "answer is grounded and cited — or an honest abstention."
            ),
            "tech": ["Claude", "Milvus", "Ollama", "FastAPI", "Docker"],
            "link": "",
            "accent": "#9d4dff",
        },
        {
            "title": "SPS Switching-Matrix Explorer",
            "subtitle": "SKU × SKU switching behavior · 97.5% time saved",
            "description": (
                "Interactive Seriated Purchase Structure Symmetric Switching Matrix built with "
                "Python, Streamlit and Pandas — dynamic exploration of switching behavior across "
                "single and multi-attribute configurations for portfolio optimization."
            ),
            "tech": ["Streamlit", "Pandas", "Market Structure"],
            "link": "",
            "accent": "#00d68f",
        },
        {
            "title": "SmartArt → Excel Automation",
            "subtitle": "Hours of manual work → seconds · 99.8% faster",
            "description": (
                "Streamlit app that parses XML SmartArt structures with lxml, automates hierarchy "
                "extraction, attribute mapping and PPG-level volume aggregation, and generates "
                "multi-sheet Excel outputs through an intuitive UI."
            ),
            "tech": ["Python", "lxml", "Streamlit", "Excel"],
            "link": "",
            "accent": "#ffb340",
        },
        {
            "title": "RiskAI — RBI Guidelines RAG",
            "subtitle": "Multi-agent compliance assistant",
            "description": (
                "CrewAI Researcher + Communicator agents over RBI Master Directions: hybrid "
                "retrieval (FAISS + BM25, RRF), cross-encoder reranking, HyDE query expansion, "
                "compliance-gap analysis and a live observability tab."
            ),
            "tech": ["CrewAI", "FAISS", "BM25", "Groq", "Streamlit"],
            "link": "",
            "accent": "#00d68f",
        },
        {
            "title": "LTF Risk AI — Credit Risk Suite",
            "subtitle": "Basel-style risk stack · 9-agent crew",
            "description": (
                "Multi-agent credit-risk POC on 255K loans: PD/LGD/EAD model tournaments "
                "(XGBoost, LightGBM, CatBoost, stacking), Expected Loss, WOE scorecards, fraud "
                "detection + early warning, and SHAP explainability — served in Streamlit."
            ),
            "tech": ["Multi-Agent", "XGBoost", "SHAP", "Scorecards"],
            "link": "",
            "accent": "#ff2ec4",
        },
        {
            "title": "OrderAI — Voice Groceries",
            "subtitle": "6-agent family grocery pipeline",
            "description": (
                "Parents speak a grocery list; agents transcribe (Whisper), parse (LLM), search "
                "prices, optimize the cheapest cart, notify via Twilio and take payment via "
                "Razorpay/Stripe — with the teenager approving in one tap. FastAPI + web UI."
            ),
            "tech": ["FastAPI", "Whisper", "LLM Agents", "Twilio"],
            "link": "",
            "accent": "#00f5ff",
        },
        {
            "title": "CareFinder — Emergency Care Hub",
            "subtitle": "Keyless geo-search for senior care",
            "description": (
                "Streamlit app locating nearby healthcare, emergency and daily-living help via "
                "Uber's H3 hexagonal grid over OpenStreetMap/Overpass — with GPS-aware emergency "
                "SOS dialing and zero API keys."
            ),
            "tech": ["H3 Grid", "OpenStreetMap", "Geospatial"],
            "link": "",
            "accent": "#9d4dff",
        },
        {
            "title": "Reclytics AI",
            "subtitle": "Chat & recommendations for research papers",
            "description": (
                "Five-agent framework — Document Parser, Summarizer, Segmentation, Recommendation "
                "and Chat — over research papers, on free-tier Groq Llama, Gemini and Qwen with "
                "local sentence-transformer embeddings."
            ),
            "tech": ["Multi-Agent", "RAG", "Groq", "Gemini", "Ollama"],
            "link": "https://reclyticsai.streamlit.app/",
            "accent": "#ffb340",
        },
        {
            "title": "PyTestIQ",
            "subtitle": "Agentic AI pytest generator · max branch coverage",
            "description": (
                "Agentic AI tool that auto-generates pytest suites, coverage reports and code-"
                "relationship graphs from GitHub/GitLab repos or ZIP files — multi-LLM (Ollama, "
                "Groq, Hugging Face + paid APIs) for flexible, scalable test generation."
            ),
            "tech": ["Agentic AI", "Groq", "Ollama", "pytest"],
            "link": "https://pytestiq.streamlit.app/",
            "accent": "#4d9dff",
        },
        {
            "title": "keytext · LLMFLOPS",
            "subtitle": "Open-source & publications",
            "description": (
                "keytext: a published Python package for keyword-based text extraction. "
                "LLMFLOPS: an estimator for large-language-model FLOPs, memory, latency and "
                "energy. Plus a published ML approach for predicting groundwater quality (SDG 6.0)."
            ),
            "tech": ["Python Package", "LLM Systems", "Research"],
            "link": "",
            "links": [
                ("keytext · PyPI", "https://pypi.org/project/keytext/"),
                ("llm-flops · PyPI", "https://pypi.org/project/llm-flops/"),
            ],
            "accent": "#4d9dff",
        },
    ],

    # ------------------------------------------------------------------ skills
    "skills": {
        "Data Science & Optimization": [
            ("Statistical Modeling & Simulation", 95),
            ("Machine Learning", 90),
            ("Pricing & Portfolio Optimization (PuLP · LPP)", 92),
            ("NLP & Sentiment Analysis", 90),
            ("Market Structure Analysis (HMSA · ASM)", 88),
        ],
        "GenAI & LLMs": [
            ("GPT-4 / Azure OpenAI", 90),
            ("Prompt Engineering & Fine-tuning", 88),
            ("RAG & AI Agents", 85),
            ("Claude · Gemini · Groq", 82),
        ],
        "Engineering & Platforms": [
            ("Python", 95),
            ("SQL · BigQuery · Snowflake", 88),
            ("PySpark · Databricks", 85),
            ("LangChain · LangGraph", 85),
            ("Streamlit · Docker", 88),
            ("AWS · Azure · GCP", 82),
        ],
        "Tools & Collaboration": [
            ("Git · GitHub · GitLab · Bitbucket", 90),
            ("JIRA · Smartsheet", 86),
            ("SSIS · ETL Pipelines", 84),
            ("Power BI · Tableau · Spotfire", 86),
        ],
        "Delivery Leadership": [
            ("Technical Project Management", 90),
            ("AI-Powered Platform Design", 90),
            ("AI Agent-Assisted Delivery (Claude · Antigravity · KIRO)", 88),
            ("Vibe Coding / AI Pair Programming (Claude Code)", 90),
            ("Zero-Cost POC Deployment (Vercel · Streamlit)", 92),
        ],
    },

    # every skill below also orbits inside the 3D skill globe
    "globe_skills": [
        "Python", "SQL", "BigQuery", "Snowflake", "PySpark", "Databricks",
        "LangChain", "LangGraph", "GPT-4", "Claude", "Gemini", "Deepseek",
        "Groq", "RAG", "Prompt Eng", "AWS", "Azure", "GCP", "Streamlit",
        "Docker", "PuLP", "NLP", "ML", "Statistics", "Power BI", "Spotfire",
        "SSIS", "Selenium", "Git", "GitLab", "JIRA", "Smartsheet", "Pandas", "R",
    ],

    # --------------------------------------------------------------- education
    "education": [
        {
            "degree": "Master's degree, Biostatistics",
            "school": "International Institute for Population Sciences",
            "period": "2018 — 2020",
            "detail": "Govt. of India Fellowship recipient.",
        },
        {
            "degree": "Bachelor's degree, Statistics, Mathematics & Computer Science",
            "school": "Ramakrishna Mission Residential College",
            "period": "2015 — 2018",
            "detail": "Foundation in statistics, mathematics and computing.",
        },
        {
            "degree": "Higher Secondary, Science with Statistics",
            "school": "Hindu School, Kolkata",
            "period": "2012 — 2014",
            "detail": "Madhyamik (2010–2012) at the same school.",
        },
    ],

    # ----------------------------------------------------------- certifications
    "certifications": [
        "Lean Certified & Green Belt (GB) Trained and Tested",
        "Oracle SQL",
        "Natural Language Processing Real-World Projects in Python",
        "Image Processing with Keras in Python",
        "Introduction to Clinical Research",
        "Introduction to Python",
    ],

    # ------------------------------------------------------------- honors etc.
    "honors": [
        "Govt. of India Fellowship",
        "Special Project Silver Award",
        "Bronze Award",
        "Spot Award",
    ],
    "publications": [
        "Basak, S. et al. (2024) — ML Approach for Predicting Groundwater Quality (SDG 6.0), "
        "in Data and AI for Sustainability, Taylor & Francis",
        "keytext — keyword-based text-extraction toolkit · PyPI (2024)",
        "llm-flops — LLM FLOPs / memory / latency / energy / cost estimator · PyPI (2026)",
    ],

    # -------------------------------------------------------------- marquee strip
    "marquee": [
        "Data Science", "Pricing Intelligence", "GenAI", "Optimization",
        "NLP", "Simulation", "LLM Agents", "Still optimizing",
    ],

    # ------------------------------------------------------ impact dashboard
    # (value, suffix, headline, context) — numbers count up on load
    "impact": [
        ("99.8", "%", "Faster processing", "SmartArt→Excel automation: hours of manual work → seconds"),
        ("97.5", "%", "Analysis time saved", "SPS switching-matrix explorer for SKU-level decisions"),
        ("98", "%", "Functional time cut", "Amex P-Card reconciliation rebuilt in Python"),
        ("94", "%", "FT savings", "Vizient Vistex optimization with SQL + SSIS"),
        ("30", "%", "Accuracy lift", "GPT-4 fine-tuned on medical Voice-of-Customer data"),
        ("1", "M+", "Records processed", "Real-time NLP on Azure OpenAI · Databricks · PySpark"),
    ],

    # ------------------------------------------------------------ principles
    "principles": [
        ("Zoom out before zooming in",
         "Every model starts from the business decision it must improve. I map the problem, "
         "the workflow and the stakeholders before writing a line of code."),
        ("Impact only counts when it's measured",
         "From 97.5% analysis-time savings to a 30% sentiment-accuracy lift — I instrument "
         "everything I ship and let the numbers argue for the work."),
        ("Build systems, not scripts",
         "Pricing engines, RAG platforms, automation pipelines — I build reusable systems "
         "that outlive their first use case and scale with the business."),
    ],

    # ---------------------------------------------------- client slideshow
    "clients": [
        ("Unilever", "FMCG", "Market-structure & pricing analytics — HMSA, switching matrices, PVP simulators"),
        ("Travis Perkins", "Building Materials", "Geospatial pricing intelligence — branch-level percentiles via 2D-KS similarity"),
        ("GSK", "Biopharma", "GPT-4 Medical Voice-of-Customer analytics across 1M+ records"),
        ("McKesson", "Healthcare", "AR/AP automation, data APIs & reporting — 98% faster reconciliation"),
        ("GE Aerospace", "Aviation", "Pricing MDM, invoice & AP automation — up to 99% time saved"),
        ("UNICEF · KTH", "Public Health", "Groundwater-quality prediction for Bangladesh (SDG 6.0)"),
        ("NIPFP", "Public Policy", "Survey analytics & socio-economic research in R"),
    ],

    # ------------------------------------------------------------- contact links
    "links": [
        ("✉ Email Me", "mailto:soumyajit.basak2014@gmail.com", "solid"),
        ("in LinkedIn", "https://www.linkedin.com/in/soumyajit-basak996/", "ghost"),
        ("⌥ GitHub", "https://github.com/B-Soumya", "ghost"),
        ("🌐 Website", "https://sites.google.com/view/basakstat", "ghost"),
        ("🎓 DatabreaksAI", "https://www.databreaksai.co.in/", "ghost"),
    ],
}
