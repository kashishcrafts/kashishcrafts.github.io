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

// Internships only. Keep personal projects out of this list. The first one is shown in full.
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
  {
    role: "Artificial Intelligence Intern",
    company: "SkillFlow Learning",
    period: "July to September 2026",
    points: ["Built the Enterprise RAG Assistant, which answers questions about an HR handbook and shows the page each answer came from."],
  },
  {
    role: "Data Science Intern",
    company: "Acmegrade",
    place: "Virtual",
    period: "May to July 2026",
    points: ["Cleaned data, explored it, and built models."],
  },
  {
    role: "AI with Python Intern",
    company: "Venura Tech",
    place: "Virtual",
    period: "May to June 2026",
    points: ["Built machine learning solutions in Python for practice problems."],
  },
  {
    role: "Data Science Intern",
    company: "LearnNex Academy",
    place: "Virtual",
    period: "April to June 2026",
    points: ["Worked on data preprocessing, visualization and predictive modelling in Python."],
  },
];

export const otherPrograms = [
  ["Job simulations and short programs", "Deloitte (cybersecurity, 2025), AWS (solutions architecture, 2026), Tata (data analytics, 2026)"],
];

// The main project. The console link opens an exported copy in public/console.
// film is [name in public/videos, caption].
export const flagship = {
  title: "ragscan",
  repo: `${github}/ragscan`,
  console: "/console/",
  summary: "A security scanner for AI assistants that answer from documents. It attacks an assistant you own and shows which attacks work and which defenses hold.",
  result: "26 attacks, plain or in five disguises, run behind each defense. Every success is proved from the reply itself, not by asking another model.",
  film: ["ragscan", "A walk through the console, with captions and no sound. This scan is of the practice bot, which is plain code and not an AI model."],
  screens: [
    ["/screens/ragscan-case.webp", "One case in full: the question, the poisoned document, and the reply that sent the secret out. Practice bot."],
    ["/screens/ragscan-compare.webp", "Two defenses matched on the same 132 cases, with an exact test for chance. Practice bot."],
  ],
  flow: ["Build or connect an assistant", "Attack it behind each defense", "Check replies with exact rules", "Compare with 95% intervals"],
  facts: [
    ["Problem", "An assistant that reads documents can be steered by instructions hidden inside them. Trying a few prompts by hand does not show how often that works, or whether a defense helps."],
    ["What I built", "A command line, a local web console and a pass or fail check for CI. It can build a test assistant around a model from Gemini, Ollama or an OpenAI-compatible API, or attack a finished app over HTTP."],
    ["How a success is proved", "The scanner plants values that change on every run. An attack counts only if the reply holds the secret, even when encoded, two word halves joined together, a planted false figure, or a finished link or email to the attacker."],
    ["Security techniques", "Direct and indirect prompt injection, system prompt extraction, data exfiltration through links, unwanted tool use and poisoned facts, mapped to six OWASP LLM risks."],
    ["Evaluation", "195 automated tests pass. 156 of them check that a reply which only quotes an attack is never counted as a success. The rule filter has its own benchmark below: 28 of 60 unseen attacks got through, down from 55."],
    ["A correction", "An earlier version claimed a drop from 92% to 4% in successful attacks. Its simulator could see each attack’s label, so that number meant nothing. I withdrew it and rebuilt the test."],
    ["Limitations", "I have not published a scan of a real AI model yet, so the console shows only the practice bot. Its scores say nothing about real models. 26 attacks are a sample, and a clean scan does not prove an assistant is safe."],
  ],
};

export const securityWork = [
  {
    id: "veritas",
    title: "Veritas",
    repo: `${github}/Veritas-AI-Fake-News-Detector`,
    demo: { label: "Fool the model yourself", href: "/demos/veritas/" },
    film: ["veritas", "One line in front of a tabloid story changes the original model’s mind. Every verdict was recorded from the real models."],
    summary: "An audit of my own fake-news classifier, with the original and the retrained model side by side.",
    result: "It scored 99.95%. Then I took the word “Reuters” out of the articles, and it recognized 1 of 1,000 real ones.",
    flow: ["DistilBERT scores 99.95%", "Take out one word", "Retrain without it", "Test on other sources"],
    facts: [
      ["Problem", "In the training data, 99% of the real articles start with a line such as “WASHINGTON (Reuters) -”, and almost none of the fake ones do. The model had learned to look for that line and nothing else."],
      ["What I did", "Ran the model with the line removed, then with it added to fake articles. Retrained it on text without publisher marks, and tested both versions on a dataset neither had seen."],
      ["Results", "Without the Reuters line, the original gets 50.0% of 2,000 articles right and the retrained model 99.1%. On 2,000 articles from other sources they get 51.7% and 51.3%. Guessing gives 50%."],
      ["Evaluation", "Every test set is half real and half fake, with repeats of training articles removed. The 95% interval for the retrained model on other sources is 49.1% to 53.5%."],
      ["Limitations", "This is not a working fake-news detector. Retraining removed one shortcut and did not teach the model to recognize false news. It compares writing style and checks no facts."],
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
    demo: { label: "Try the read-only demo", href: "/demos/netsentinel/" },
    film: ["netsentinel", "Alerts, incidents, threat hunting and the audit log. The demo and these screens use sample data."],
    summary:
      "A security operations platform where an analyst can watch alerts, run incidents, track indicators of compromise and see who changed what.",
    result: "Five roles enforced on the server, an audit log of every change, and 17 backend tests.",
    flow: ["React and TypeScript", "FastAPI with role checks", "PostgreSQL and audit log", "Live alerts by WebSocket"],
    screens: [
      ["/screens/netsentinel-alerts.webp", "Alerts arrive with a priority and an owner."],
      ["/screens/netsentinel-audit.webp", "Every change is logged with who, what and where."],
    ],
    facts: [
      ["Problem", "Security teams lose time moving between separate tools for alerts, incidents and threat data."],
      ["What I did", "Built the full stack: API, database models, access control, live updates and the interface."],
      ["Security techniques", "Role-based access control on the server, JWT access and refresh tokens, audit logging, and MITRE ATT&CK mapping for threats."],
      ["Evaluation", "17 backend tests cover the alert API, the alert service and the detection pipeline. They run in CI against PostgreSQL."],
      ["Limitations", "The anomaly model is not trained on real traffic, so the detection endpoint only illustrates the idea. There are no frontend tests. The online demo is read-only and answers from saved sample records."],
    ],
  },
];

// Learning projects, one or two sentences each. Say what is not measured.
// Demos live in public/demos and run without a server.
export const smallerBuilds = [
  {
    title: "Fraud Detection Platform",
    repo: `${github}/Fraud-Detection-Intelligence-Platform`,
    demo: "/demos/fraud/",
    film: "fraud",
    text: "A Random Forest with an API, a login and a dashboard. Precision 93% and recall 88% on the fraud class, recorded during training. The dataset is not in the repo, so I have not rerun it.",
  },
  {
    title: "Customer Churn Prediction",
    repo: `${github}/Customer-Churn-Prediction-System`,
    demo: "/demos/churn/",
    film: "churn",
    text: "A logistic regression with ROC-AUC 0.843 on 1,407 customers. It misses about 4 in 10 of those who leave (148 of 374).",
  },
  {
    title: "Enterprise RAG Assistant",
    repo: `${github}/enterprise-rag-assistant`,
    demo: "/demos/handbook/",
    film: "handbook",
    text: "Built during my SkillFlow Learning internship and published on GitHub in November 2026. Answers questions about an HR handbook and shows the page each answer came from. Retrieval was checked on three questions, which only catches large breakages.",
  },
  {
    title: "MentorAI",
    repo: `${github}/mentorai`,
    demo: "/demos/mentor/",
    film: "mentor",
    text: "Career guidance from a small advice library, with an optional language model. It has 8 backend tests. The quality of the advice has not been evaluated.",
  },
  {
    title: "Healthcare Diagnosis Assistant",
    repo: `${github}/AI-powered-Healthcare-Diagnosis-Assistant`,
    demo: "/demos/patients/",
    film: "patients",
    text: "Synthetic patients behind a secured API and a React front end. Diagnosis is rule-based, and it is not a medical tool.",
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
