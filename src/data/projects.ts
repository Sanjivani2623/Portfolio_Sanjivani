export type Project = {
  slug: string;
  title: string;
  tagline: string;
  tags: string[];
  stack: string[];
  highlight: string;
  repo?: string;
  demo?: string;
  /** Shown as a badge on the card, e.g. team or hackathon context */
  context?: string;
};

export const projects: Project[] = [
  {
    slug: "supply-chain-ai-platform",
    title: "Supply Chain Intelligence Platform",
    tagline: "Risk prediction and AI-assisted decisions across the supply chain.",
    tags: ["AI/ML", "Full-stack"],
    stack: ["Python", "FastAPI", "XGBoost", "RAG", "Next.js", "MCP", "JWT"],
    highlight:
      "Connects news-based disruption signals with suppliers, inventory and demand forecasts, with a RAG assistant using MCP tool calling.",
    repo: "https://github.com/Sanjivani2623/Supply-Chain-AI-Platform",
  },
  {
    slug: "discourselens",
    title: "DiscourseLens",
    tagline: "Coherence and cohesion scoring for academic writing.",
    tags: ["AI/ML", "NLP", "Research"],
    stack: ["Python", "PyTorch", "SBERT", "Flan-T5", "Flask", "Android"],
    highlight:
      "Discourse Quality Index with 81.3% coherence and 82% cohesion accuracy, SHAP/LIME explanations and AI-assisted rewriting.",
    repo: "https://github.com/ppati-git/DocumentQualityIndex",
    context: "Final year group project",
  },
  {
    slug: "ai-job-review-system",
    title: "AI Job Review System",
    tagline: "Automated validation of international job listings.",
    tags: ["AI/ML", "Full-stack"],
    stack: ["OpenAI API", "Python", "AWS Lambda", "DynamoDB"],
    highlight:
      "Structured-output LLM checks for missing details, inconsistencies, duplicates and AI-generated text, with confidence-based approval and human escalation.",
  },
  {
    slug: "faq-semantic-cache",
    title: "FAQ Semantic Cache",
    tagline: "A multilingual semantic caching layer for an AI FAQ chatbot.",
    tags: ["AI/ML", "NLP", "Full-stack"],
    stack: ["FastAPI", "React", "TypeScript", "ChromaDB", "Gemini"],
    highlight:
      "Handles English, Hindi and Hinglish; thresholds were measured on 100 labelled queries, with a safety margin gate raising precision to 0.776.",
    repo: "https://github.com/Sanjivani2623/FAQ-semantic-cache",
  },
  {
    slug: "resumeiq",
    title: "ResumeIQ",
    tagline: "Explainable resume and job description matching.",
    tags: ["Full-stack"],
    stack: ["Java 17", "Spring Boot", "PDFBox", "React", "MySQL"],
    highlight:
      "Turns a job description into a requirement checklist and shows the evidence behind each score, with no external LLM.",
    repo: "https://github.com/Sanjivani2623/ResumeIQ",
  },
  {
    slug: "legal-insights",
    title: "Legal Insights",
    tagline: "Legal document analysis and outcome prediction.",
    tags: ["AI/ML", "NLP", "Full-stack"],
    stack: ["Flask", "BART", "Random Forest", "RAG", "MySQL", "MongoDB"],
    highlight:
      "Extracts case details from PDFs (85–90% accuracy), summarizes them, predicts outcomes (~70%) and answers questions with a RAG chatbot.",
  },
  {
    slug: "clipsense",
    title: "ClipSense",
    tagline: "Turns long videos into short, captioned clips.",
    tags: ["AI/ML", "Full-stack"],
    stack: ["Whisper", "AWS Transcribe", "LLMs", "React", "AWS"],
    highlight:
      "Combines transcription, emotion analysis and scene detection to pick 3-5 engaging moments from long-form content.",
    repo: "https://github.com/AdvikNarendran/ClipSense---Amazon-AI-For-Bharat-Hackathon",
    context: "Hackathon team project (Amazon AI for Bharat)",
  },
];

export type Publication = { title: string; venue: string; year: number };

export const publications: Publication[] = [
  { title: "MusiCrypt: Formal Automata and Blockchain-Based Framework for Secure Music Generation and Royalty Management", venue: "CONIT 2026", year: 2026 },
  { title: "Adaptive Energy Optimization in Cloud Computing Through Containerization", venue: "IEEE Access", year: 2025 },
  { title: "Emotion-Aware Text-to-Speech Synthesis for the Visually Impaired", venue: "ETCC 2025", year: 2025 },
  { title: "Genomic Epidemiology for Antibiotic Resistance Using BioBERT-Based Sequence Matching", venue: "SENNET 2025", year: 2025 },
  { title: "Performance Assessment of Algorithms for Ship Routing through AnyLogic Simulations", venue: "InCoWoCo 2024", year: 2024 },
  { title: "An IoT-Based Automated Music Therapy System for Stress Management", venue: "GCCIT 2024", year: 2024 },
  { title: "Statistical and Machine Learning Perspectives on Exoplanet Prediction and Classification", venue: "ICICEC 2024", year: 2024 },
  { title: "Two-Level Encryption and Decryption Using Caesar Cipher and Morse Code for a Chat Application", venue: "ICT4SD 2024", year: 2024 },
  { title: "Enhanced Gunshot Sound Detection Using AlexNet and XGBoost from Fourier Spectrograms", venue: "CONIT 2024", year: 2024 },
  { title: "Advanced Smart Filtration Techniques for Real-Time Air Quality Monitoring with ML Alert Systems", venue: "ICCCNT 2024", year: 2024 },
  { title: "Megan: A Sports Chatbot Using OpenAI APIs and Django Framework", venue: "IEEE I2CT 2024", year: 2024 },
];
