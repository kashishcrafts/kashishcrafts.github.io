export const profile = {
  name: "Kashish Kalim Shaikh",
  handle: "kashishcrafts",
  role: "Computer Engineering student building in data science and AI.",
  base: "Pune, India",
  summary:
    "I build data projects end to end: cleaning data, training models, and shipping them as working apps. Lately I have been testing LLM assistants for prompt injection and checking whether the numbers in my own projects hold up.",
  links: {
    github: "https://github.com/kashishcrafts",
    linkedin: "https://www.linkedin.com/in/kashishshaikh0001/",
    instagram: "https://www.instagram.com/kashhiisshhhh_",
  },
};

export const stats = [
  { value: 9, suffix: "+", label: "projects shipped" },
  { value: 12, suffix: "+", label: "technologies used" },
  { value: 23, suffix: "", label: "attack cases evaluated" },
  { value: 1, suffix: "yr", label: "learning in public" },
];

// All projects, one list. `image` projects have real in-repo screenshots
// and render as large cards; the rest render as terminal-style spec cards.
export const projects = [
  {
    title: "Customer Churn Prediction System",
    tag: "Data Science",
    description:
      "A logistic regression model that predicts whether a customer will churn, wrapped in a Streamlit app with prediction history and feature importance.",
    image: "/work/churn-dashboard.png",
    repo: "https://github.com/kashishcrafts/Customer-Churn-Prediction-System",
    metric: "ROC-AUC 84.29% · 80.67% accuracy",
    stack: ["Python", "Streamlit", "scikit-learn", "Plotly"],
  },
  {
    title: "Fraud Detection Intelligence Platform",
    tag: "ML / Full-stack",
    description:
      "An end-to-end fraud detection platform: Random Forest model, FastAPI backend, Streamlit dashboard, Docker Compose and PostgreSQL.",
    image: "/work/fraud-dashboard.png",
    repo: "https://github.com/kashishcrafts/Fraud-Detection-Intelligence-Platform",
    metric: "FastAPI · Docker · PostgreSQL",
    stack: ["FastAPI", "Streamlit", "PostgreSQL", "Docker"],
  },
  {
    title: "AI Cyber Threat Intelligence",
    tag: "ML / Research",
    description:
      "Intrusion detection on the CICIDS2017 dataset with Random Forest and XGBoost. The repo includes the research paper PDF and the notebook walkthrough.",
    image: "/work/cti-confusion.png",
    repo: "https://github.com/kashishcrafts/AI-Cyber-Threat-Intelligence-Platform",
    metric: "CICIDS2017 · RF 99.79% vs XGB 99.70%",
    stack: ["Python", "scikit-learn", "XGBoost", "Jupyter"],
  },
  {
    title: "RAG Security Eval",
    tag: "AI Security",
    description:
      "An offline evaluation suite for a RAG assistant: 23 prompt injection and jailbreak attacks across six categories, plus four rule-based mitigations measured against the same catalog. Compromise rate drops from 92% to 4%, with one known blind spot left in.",
    repo: "https://github.com/kashishcrafts/rag-security-eval",
    stack: ["Python", "RAG", "pytest"],
  },
  {
    title: "NetSentinel",
    tag: "Enterprise Full-stack",
    description:
      "A Security Operations Center platform with real-time alerting, incident response, RBAC, and AI-assisted analysis.",
    repo: "https://github.com/kashishcrafts/NetSentinel",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
  },
  {
    title: "Veritas AI Fake News Detector",
    tag: "NLP",
    description:
      "Fine-tuned transformer fake news classifier with a TF-IDF baseline, confusion matrices, and a leak check that found 21% train/test text overlap.",
    repo: "https://github.com/kashishcrafts/Veritas-AI-Fake-News-Detector",
    stack: ["Python", "Transformers", "Streamlit"],
  },
  {
    title: "Enterprise RAG Assistant",
    tag: "LLM / RAG",
    description:
      "A retrieval-augmented assistant over an HR policy handbook using FAISS, local embeddings and Gemini, with citations back to the source page.",
    repo: "https://github.com/kashishcrafts/enterprise-rag-assistant",
    stack: ["Python", "FAISS", "RAG", "Streamlit"],
  },
  {
    title: "MentorAI",
    tag: "LLM / Full-stack",
    description:
      "An AI career mentor platform: FastAPI backend, React frontend, a knowledge base, and a pluggable LLM engine.",
    repo: "https://github.com/kashishcrafts/mentorai",
    stack: ["FastAPI", "React", "LLM"],
  },
  {
    title: "Healthcare Diagnosis Assistant",
    tag: "Full-stack / Data",
    description:
      "A synthetic patient data pipeline feeding a diagnosis API with JWT auth and a React frontend.",
    repo: "https://github.com/kashishcrafts/AI-powered-Healthcare-Diagnosis-Assistant",
    stack: ["React", "FastAPI", "SQLite"],
  },
];

export const timeline = [
  {
    period: "Starting out",
    text:
      "Learned Python and SQL, then got comfortable with pandas, NumPy and making my first charts.",
  },
  {
    period: "First models",
    text:
      "Built classification projects end to end: cleaning data, training scikit-learn models, and writing up results.",
  },
  {
    period: "Shipping apps",
    text:
      "Started turning models into usable things: Streamlit dashboards, FastAPI backends, and Dockerized deploys.",
  },
  {
    period: "LLM tooling",
    text:
      "Moved into retrieval and language models: RAG pipelines, FAISS vector stores, and multi-agent designs.",
  },
  {
    period: "Testing AI security",
    text:
      "Started attacking my own RAG setups: prompt injection cases, a scored harness, and a leak check on the fake news data that changed how I report results.",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "JavaScript"] },
  {
    group: "Data & ML",
    items: ["pandas", "scikit-learn", "TensorFlow", "Jupyter"],
  },
  {
    group: "Web & APIs",
    items: ["FastAPI", "Streamlit", "React", "HTML/CSS"],
  },
  {
    group: "LLM & Retrieval",
    items: ["RAG", "FAISS", "transformers", "Gemini", "prompt injection testing"],
  },
  {
    group: "Tools & Infra",
    items: ["Git", "Docker", "PostgreSQL", "Linux", "pytest"],
  },
];
