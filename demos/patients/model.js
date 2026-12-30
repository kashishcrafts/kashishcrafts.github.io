// The four rules from backend/services/diagnosis_engine.py and the advice from recommendation_engine.py.
export const RULES = [
  { finding: "Diabetes", field: "blood_sugar", name: "Blood sugar", unit: "mg/dL", over: 180, range: [50, 320] },
  { finding: "Hypertension", field: "systolic_bp", name: "Systolic pressure", unit: "mmHg", over: 140, range: [80, 200] },
  { finding: "Anemia", field: "hemoglobin", name: "Hemoglobin", unit: "g/dL", under: 10, range: [5, 20] },
  { finding: "Kidney Disease", field: "creatinine", name: "Creatinine", unit: "mg/dL", over: 2, range: [0, 6] },
];
const ADVICE = {
  Diabetes: ["Monitor blood sugar regularly", "Reduce sugar intake", "Exercise daily", "HbA1c test every 3 months"],
  Hypertension: ["Reduce salt intake", "Monitor blood pressure", "Avoid stress", "Cardiology consultation"],
  "Kidney Disease": ["Monitor creatinine levels", "Increase hydration", "Nephrology consultation", "Avoid excess sodium"],
};
export const fires = (rule, patient) => (rule.over !== undefined ? patient[rule.field] > rule.over : patient[rule.field] < rule.under);
export const diagnose = (patient) => {
  const found = RULES.filter((rule) => fires(rule, patient)).map((rule) => rule.finding);
  return found.length ? found : ["Healthy"];
};
export const advice = (finding) => ADVICE[finding] ?? ["Regular health monitoring", "Maintain healthy lifestyle", "Follow doctor recommendations"];
