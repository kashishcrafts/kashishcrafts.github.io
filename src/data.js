const github = "https://github.com/kashishcrafts";

export const profile = {
  name: "Kashish Kalim Shaikh",
  study: "B.E. Computer Science Engineering (Honours in AI/ML)",
  college: "Dhole Patil College of Engineering, Pune. Final year, graduating 2027",
  place: "Pune, India",
  // One sentence, used the same way on GitHub and LinkedIn.
  goal: "Looking for internships and entry-level roles in AI security.",
  email: "ashaikh50304@gmail.com",
  github,
  linkedin: "https://www.linkedin.com/in/kashishshaikh0001/",
};

// Work done for a company. Keep personal projects out of this list.
export const experience = [
  {
    role: "Web Development and AI Intern",
    company: "AISE360 Pvt Ltd",
    place: "Virtual",
    period: "January to March 2026",
    points: [
      "Built front-end pages and back-end APIs for web applications, and deployed them.",
      "Worked on login, access control and input validation.",
      "Built a chatbot-style assistant feature.",
      "Prepared data and worked with a machine learning model.",
    ],
    relevance:
      "This is the kind of system my security work is about: an AI assistant, the API behind it, and the checks that decide who can use it.",
  },
];

export const otherPrograms = [
  ["Virtual internships, 2026", "Data science at Acmegrad and Learnex, AI with Python at Venura Tech"],
  ["Job simulations and short programs", "Deloitte (cybersecurity, 2025), AWS (solutions architecture, 2026), Tata (data analytics, 2026)"],
];

export const securityWork = [
  {
    id: "rag-security-eval",
    title: "RAG Security Eval",
    repo: `${github}/rag-security-eval`,
    demo: { label: "Try it above", href: "#lab" },
    summary:
      "A benchmark for prompt-injection guards. It counts the attacks that get through and the normal inputs blocked by mistake.",
    result: "28 of 60 unseen attacks got through, down from 55. Normal inputs wrongly blocked fell from 11 of 35 to none.",
    flow: ["120 attacks, 70 benign inputs", "Hashed dev and test split", "Guard sees text only", "Rates with 95% intervals"],
    facts: [
      ["Problem", "An assistant that reads documents can be steered by instructions hidden inside them. My first version of this project claimed a 92% to 4% drop in successful attacks. The simulator could see each attack’s label, so that number meant nothing."],
      ["What I did", "Withdrew the old result, wrote a new benchmark where the guard never sees a label, and rebuilt the rules using only the dev half."],
      ["Security techniques", "Direct and indirect prompt injection, system prompt extraction, jailbreaks, data exfiltration, and obfuscation through base64, look-alike letters, zero-width characters and other languages."],
      ["Evaluation", "The test half was frozen before the new rules existed and run once. I also ran 200 public jailbreaks and 62 InjecAgent instructions written by other people."],
      ["Limitations", "No language model is in the loop, so this measures a filter, not real leaks. The new rules do worse than the old ones on public jailbreaks (103 of 200 got through, against 68) and miss 60 of 62 InjecAgent instructions."],
    ],
  },
  {
    id: "threat-intelligence",
    title: "AI Cyber Threat Intelligence",
    repo: `${github}/AI-Cyber-Threat-Intelligence-Platform`,
    summary:
      "Network intrusion detection on CICIDS2017. It asks whether flow statistics alone can separate normal traffic from 14 kinds of attack.",
    result: "Recorded accuracy is 99.79%, and I do not trust it yet. I wrote a leakage audit to find out how much of it is real.",
    flow: ["2.8M labelled flows", "Clean, sample 200,000", "Random Forest, XGBoost", "Leakage audit"],
    facts: [
      ["Problem", "Signature-based detection misses new attacks. Flow statistics such as duration and packet counts might generalize better."],
      ["What I did", "Built the cleaning and training pipeline, compared Random Forest (99.79%) with XGBoost (99.70%), and wrote the audit script."],
      ["Dataset and split", "200,000 of 2.8 million flows, 78 features, random 80/20 split, so 40,000 test flows. About 80% are benign, so always answering “benign” would already score about 80%."],
      ["Why I doubt the score", "The split is random. Near-identical flows from the same attack can land in both halves, and the model gets credit for remembering them."],
      ["Evaluation", "The audit retrains on deduplicated data and on earlier days only. It reports precision, recall, F1 and false-positive rate per setup, next to two baselines."],
      ["Limitations", "Audit results are not published yet. The data is lab traffic with known labelling errors, and this is analysis code, not a live detector."],
    ],
  },
  {
    id: "netsentinel",
    title: "NetSentinel",
    repo: `${github}/NetSentinel`,
    summary:
      "A security operations platform where an analyst can watch alerts, run incidents, track indicators of compromise and see who changed what.",
    result: "Five roles enforced on the server, an audit log of every change, and 17 backend tests.",
    flow: ["React and TypeScript", "FastAPI with role checks", "PostgreSQL and audit log", "Live alerts by WebSocket"],
    screens: [
      ["/screens/netsentinel-incidents.webp", "Related alerts are handled as an incident. These screens show sample data."],
      ["/screens/netsentinel-alerts.webp", "Alerts arrive with a priority and an owner."],
      ["/screens/netsentinel-audit.webp", "Every change is logged with who, what and where."],
    ],
    facts: [
      ["Problem", "Security teams lose time moving between separate tools for alerts, incidents and threat data."],
      ["What I did", "Built the full stack: API, database models, access control, live updates and the interface."],
      ["Security techniques", "Role-based access control on the server, JWT access and refresh tokens, audit logging, and MITRE ATT&CK mapping for threats."],
      ["Evaluation", "17 backend tests cover the alert API, the alert service and the detection pipeline. They run in CI against PostgreSQL."],
      ["Limitations", "The anomaly model is not trained on real traffic, so the detection endpoint only illustrates the idea. There are no frontend tests, and no hosted demo."],
    ],
  },
];

export const otherWork = [
  {
    title: "Veritas AI Fake News Detector",
    field: "Language",
    repo: `${github}/Veritas-AI-Fake-News-Detector`,
    // The hosted app has no model weights yet. Once VERITAS_MODEL is set there, add:
    // demo: "https://veritas-ai-fake-news-detector.streamlit.app/",
    summary: "A fine-tuned DistilBERT classifier. My leak check found that 21% of the test articles were copies of training articles.",
    figure: ["21%", "of the test articles were copies of training articles."],
    flow: ["44,898 articles", "Leak check", "DistilBERT", "Streamlit app"],
    metrics: [
      ["Test set", "1,583 articles with no copy in training"],
      ["Accuracy", "99.94%"],
      ["Baseline", "99.18% (TF-IDF, logistic regression)"],
      ["Precision, recall, F1 (fake)", "99.85%, 100%, 99.92%"],
      ["False-positive rate", "0.11% of real articles called fake"],
    ],
    caveat: "Real articles all come from Reuters, so the model may be learning writing style and not truth.",
  },
  {
    title: "Fraud Detection Platform",
    field: "Finance",
    repo: `${github}/Fraud-Detection-Intelligence-Platform`,
    demo: "https://fraud-detection-intelligence-platform.streamlit.app/",
    summary: "A Random Forest that scores card transactions, with an API, a login, a dashboard and saved history.",
    screens: [["/screens/fraud.webp", "The live demo scoring a made-up transaction."]],
    flow: ["Card transactions", "Random Forest", "FastAPI, PostgreSQL", "Streamlit dashboard"],
    metrics: [
      ["Dataset", "Kaggle credit card fraud, stratified 80/20 split"],
      ["Precision, recall, F1 (fraud)", "93%, 88%, 90%"],
      ["Accuracy", "99.95%"],
      ["Baseline", "Never flagging fraud already scores 99.8% accuracy"],
    ],
    caveat: "Recorded during training. The dataset is not in the repo, so I have not rerun it.",
  },
  {
    title: "Customer Churn Prediction",
    field: "Telecom",
    repo: `${github}/Customer-Churn-Prediction-System`,
    demo: "https://customer-churn-prediction-system-app.streamlit.app/",
    summary: "A logistic regression that estimates which telecom customers will leave, and shows what drives each estimate.",
    screens: [["/screens/churn.webp", "The live demo, ready for a customer’s details."]],
    flow: ["7,032 customers", "Encode and scale", "Logistic regression", "Streamlit app"],
    metrics: [
      ["Test set", "1,407 customers, stratified 80/20 split"],
      ["Precision, recall, F1 (churn)", "64.6%, 60.4%, 62.4%"],
      ["False-positive rate", "12.0% (124 of 1,033)"],
      ["Accuracy, ROC-AUC", "80.7%, 0.843"],
      ["Baseline", "Always predicting “stays” scores 73.4% accuracy"],
    ],
    caveat: "It misses about 4 in 10 customers who leave (148 of 374).",
  },
  {
    title: "Enterprise RAG Assistant",
    field: "Retrieval",
    repo: `${github}/enterprise-rag-assistant`,
    demo: "https://enterprise-rag-assistant-system.streamlit.app/",
    summary: "Answers questions about an HR handbook and shows the page each answer came from.",
    screens: [["/screens/rag-assistant.webp", "The live demo, waiting for a question."]],
    flow: ["Handbook PDF", "500-character chunks", "FAISS search", "Answer with pages"],
    metrics: [["Retrieval check", "3 of 3 questions found the right source"]],
    caveat: "Three questions only catch large breakages. They are not a quality score.",
  },
  {
    title: "MentorAI",
    field: "Careers",
    repo: `${github}/mentorai`,
    summary: "A career guidance app. It matches a question to a small advice library and can use a language model to write the reply.",
    flow: ["Question and profile", "Keyword retrieval", "Rules or LLM", "Structured advice"],
    screens: [["/screens/mentorai.webp", "An answer from the built-in library, without a language model."]],
    metrics: [["Tests", "8 backend tests"]],
    caveat: "Advice quality has not been evaluated.",
  },
  {
    title: "Healthcare Diagnosis Assistant",
    field: "Health data",
    repo: `${github}/AI-powered-Healthcare-Diagnosis-Assistant`,
    summary: "A full-stack demo that generates synthetic patients, stores them, and serves them through a secured API.",
    flow: ["1,000 synthetic patients", "SQLite", "FastAPI with JWT", "React frontend"],
    screens: [["/screens/healthcare.webp", "The doctor’s dashboard, filled with synthetic patients."]],
    metrics: [["Tests", "8 API tests"]],
    caveat: "Diagnosis is rule-based and the data is synthetic. It is not a medical tool.",
  },
];

export const path = [
  ["Data", "Learned Python and SQL, then pandas and NumPy."],
  ["Models", "Trained classifiers in scikit-learn and wrote up the results."],
  ["Apps", "Put models behind FastAPI and Streamlit, and packaged them with Docker."],
  ["Language models", "Built retrieval pipelines with FAISS and local embeddings."],
  ["Security", "Started attacking my own systems and checking my own numbers. Several did not hold, and I corrected them."],
];

export const skills = [
  ["AI security", "Prompt injection testing, LLM red teaming, leakage audits, evaluation design"],
  ["Machine learning", "scikit-learn, PyTorch, TensorFlow, XGBoost, Transformers, pandas"],
  ["Retrieval", "RAG, FAISS, sentence-transformers, Gemini"],
  ["Backend and web", "FastAPI, PostgreSQL, SQLite, React, Streamlit"],
  ["Languages", "Python, SQL, JavaScript, Java, C/C++"],
  ["Tools", "Git, Docker, GitHub Actions, pytest, Linux"],
];
