export type CaseStudy = {
  problem: string;
  approach: string;
  pipeline: string[];
  features: string[];
  metrics: { value: string; label: string }[];
  limitations: string[];
  /** Optional one-liner on Sanjivani's own contribution */
  role?: string;
};

export const caseStudies: Record<string, CaseStudy> = {
  "supply-chain-ai-platform": {
    problem:
      "Supply chain signals such as supplier failures, port congestion, weather and demand shifts are usually tracked in separate places: news, spreadsheets, inventory systems and forecasting tools. Disruptions get noticed late, and it is hard to tell which suppliers and products are affected.",
    approach:
      "The platform connects external disruption signals with internal data. It ingests structured data (products, suppliers, sales, inventory, lead times) and unstructured news, detects and classifies disruptions, links them to suppliers and products, then forecasts demand and recommends inventory actions. An AI assistant answers operational questions using RAG and MCP-based tool calling.",
    pipeline: ["Data ingestion", "Disruption detection", "Risk analysis", "Demand forecasting", "Inventory optimization", "Decision support"],
    features: [
      "Disruption detection and classification from news",
      "Supplier and product risk scoring",
      "Demand forecasting with safety stock and reorder points",
      "Supply and demand scenario analysis",
      "RAG assistant with MCP tool calling",
      "Dashboards and alerts, JWT auth with role-based access",
    ],
    metrics: [
      { value: "6", label: "stage end-to-end pipeline" },
      { value: "RAG + MCP", label: "AI assistant over business data" },
      { value: "RBAC", label: "JWT-secured modular FastAPI backend" },
    ],
    limitations: [
      "Disruption analysis depends on the quality of external news, which can be incomplete or ambiguous.",
      "One forecasting approach does not fit every SKU; demand patterns vary widely.",
      "RAG answers would be easier to verify with reranking and visible source data.",
    ],
    role: "Built the end-to-end pipeline and the RAG assistant with MCP tool calling on a modular FastAPI backend.",
  },

  discourselens: {
    problem:
      "Most writing tools check grammar and spelling, not whether ideas connect. A paragraph can be grammatically perfect and still be hard to follow because its ideas are poorly organized (coherence) or its sentences are weakly linked (cohesion).",
    approach:
      "A hybrid NLP framework scores coherence and cohesion separately and combines them into a Discourse Quality Index (DQI). It mixes transformer embeddings, linguistic features, topic information and graph representations, then detects sentence-level issues and generates feedback and rewrites. SHAP and LIME explain each prediction.",
    pipeline: ["Paragraph input", "Embeddings and graph features", "Coherence and cohesion models", "Discourse Quality Index", "Issue detection", "Feedback and rewrite"],
    features: [
      "Coherence, cohesion and DQI scoring",
      "Sentence-level issue detection with Flan-T5",
      "AI-assisted rewrite suggestions",
      "SHAP and LIME explanations",
      "Flask web dashboard and Android app over REST APIs",
    ],
    metrics: [
      { value: "81.3%", label: "coherence accuracy" },
      { value: "82%", label: "cohesion accuracy" },
      { value: "2,000", label: "annotated paragraphs" },
      { value: "0.78 / 0.80", label: "Fleiss' kappa (coherence / cohesion)" },
    ],
    limitations: [
      "Larger models were evaluated but did not help under the available data and compute.",
      "The annotated dataset is limited to 2,000 paragraphs of academic writing.",
    ],
    role: "Trained and tuned the Random Forest and MLP classifiers (SMOTE, Optuna) and integrated Mistral and Flan-T5 through REST APIs across web and mobile.",
  },

  "ai-job-review-system": {
    problem:
      "International job listings can contain missing details, inconsistencies, unrealistic claims, duplicates or AI-generated filler. Reviewing every listing by hand does not scale.",
    approach:
      "An OpenAI-powered workflow validates each listing with structured-output prompting. Clean listings are approved automatically when confidence is high, and anything flagged is escalated to a human reviewer.",
    pipeline: ["Listing submitted", "LLM validation (structured output)", "Confidence scoring", "Auto-approve or human review"],
    features: [
      "Checks for missing details and inconsistencies",
      "Detection of unrealistic claims and duplicates",
      "Detection of AI-generated artifacts",
      "Confidence-based approval with human escalation",
    ],
    metrics: [],
    limitations: ["Built during my internship at Caesars Republica, so the code is private."],
    role: "Built the approval workflow during my internship at Caesars Republica.",
  },

  "faq-semantic-cache": {
    problem:
      "Chatbots that call an LLM for every question are slow and costly, especially for FAQ traffic where many users ask the same thing in different words. A cache is only safe if it can tell a true paraphrase from a lookalike with the opposite meaning, such as \"Can I cancel my order?\" versus \"I cannot cancel my order.\"",
    approach:
      "A FastAPI and React layer sits in front of a Gemini FAQ chatbot. Multilingual e5 embeddings and ChromaDB find the closest cached question, and a calibrated threshold plus a top-1 vs top-2 margin gate decide whether to serve the cache or call the LLM. A first embedding model was rejected after its score distributions overlapped, and five thresholds were swept on a labelled set before choosing 0.87.",
    pipeline: ["Question in", "Normalize and embed", "Vector search (top 3)", "Threshold and safety checks", "Cache hit or Gemini call"],
    features: [
      "English, Hindi and Hinglish support",
      "Evaluation Lab to run the labelled set against any threshold",
      "Analytics dashboard with real hit rate and latency",
      "Request logging in SQLite",
    ],
    metrics: [
      { value: "100", label: "labelled queries, incl. hard negatives" },
      { value: "0.712 → 0.776", label: "precision after the margin gate" },
      { value: "6 → 3", label: "wrong-topic cache hits" },
      { value: "3", label: "languages (EN, HI, Hinglish)" },
    ],
    limitations: [
      "Hindi and Hinglish recall (about 63%) trails English (about 77%).",
      "The dataset is synthetic and small, so the results show the mechanism works, not a population-level saving.",
      "An intermittent vector-index issue is still under investigation.",
    ],
  },

  resumeiq: {
    problem:
      "Comparing resumes to a job description by hand is slow and inconsistent, and a single similarity percentage does not say which requirements were met or why.",
    approach:
      "ResumeIQ turns the job description into a checklist of requirements and checks each one against the resume, returning a match score, a recommendation and the evidence behind every result. It is fully rule-based, with no external LLM or paid API.",
    pipeline: ["PDF resume", "Text extraction", "Requirement parsing", "Skill and experience matching", "Scoring", "Stored result"],
    features: [
      "Skill dictionary of 50+ technologies with spelling variants",
      "Required vs preferred skills separated by section headings",
      "Alternatives such as \"MySQL, Oracle or PostgreSQL\" counted as one requirement",
      "Experience computed from dated ranges, with overlaps counted once",
    ],
    metrics: [
      { value: "50+", label: "recognised technical skills" },
      { value: "0", label: "external LLM or paid APIs" },
      { value: "5 + 2", label: "sample resumes and job descriptions evaluated" },
    ],
    limitations: ["Soft skills and education are not scored.", "Evaluated on a small set of sample resumes against an expected ranking."],
  },

  "legal-insights": {
    problem:
      "Legal case PDFs are long, technical and inconsistently formatted. Finding parties, courts, sections and outcomes by hand takes time, and historical cases are hard to analyze or search.",
    approach:
      "A Flask app extracts case details from uploaded PDFs, summarizes them (BART for new uploads, TextRank for the historical archive), predicts the outcome and case type with Random Forest, and stores everything for search. A RAG chatbot answers natural-language questions over the stored cases.",
    pipeline: ["Upload PDF", "Extract case details", "Summarize", "Predict outcome and type", "Store (MySQL and MongoDB)", "RAG chatbot"],
    features: [
      "PDF information extraction with text-cleaning rules",
      "Real-time BART and batch TextRank summaries",
      "Outcome and 30-category case-type prediction",
      "User upload history in MySQL, documents in MongoDB",
      "Question answering over stored cases",
    ],
    metrics: [
      { value: "85–90%", label: "extraction accuracy" },
      { value: "<5%", label: "missing data after cleaning" },
      { value: "~70%", label: "outcome prediction accuracy" },
      { value: "~50%", label: "case-type accuracy over 30 categories" },
    ],
    limitations: ["Case-type accuracy is limited by class imbalance and similar terminology across categories.", "BART gives better summaries but needs more compute."],
  },

  clipsense: {
    problem:
      "Creators and marketing teams have hours of long-form video, and finding the moments worth sharing means scrubbing through everything, then clipping, captioning and formatting each one by hand.",
    approach:
      "ClipSense transcribes the recording, analyzes emotional and semantic signals, uses visual scene changes, and combines them to pick the strongest moments. It then produces a small set of short, captioned clips along with the signals behind each choice.",
    pipeline: ["Upload video or audio", "Transcription", "Emotion and semantic analysis", "Scene detection", "Clip selection", "Captioned short clips"],
    features: [
      "Local Whisper transcription with AWS Transcribe fallback",
      "Six-category emotion analysis and attention curve",
      "LLM-based identification of important moments",
      "3-5 short clips per recording",
      "Serverless AWS backend with encryption at rest",
    ],
    metrics: [
      { value: "3–5", label: "clips generated per video" },
      { value: "6", label: "emotion categories analyzed" },
    ],
    limitations: ["Built as a team entry for the Amazon AI for Bharat Hackathon."],
  },
};
