// The logistic regression from models/churn_model.pkl, with the same encoding as app.py.
export const CHOICES = {
  Contract: ["Month-to-month", "One year", "Two year"],
  "Internet Service": ["DSL", "Fiber optic", "No"],
  "Payment Method": ["Bank transfer (automatic)", "Credit card (automatic)", "Electronic check", "Mailed check"],
  Dependents: ["No", "Yes"], Partner: ["No", "Yes"], "Senior Citizen": ["No", "Yes"], Gender: ["Female", "Male"],
  "Phone Service": ["No", "Yes"], "Multiple Lines": ["No", "Yes"], "Paperless Billing": ["No", "Yes"],
  "Online Security": ["No", "Yes"], "Online Backup": ["No", "Yes"], "Device Protection": ["No", "Yes"],
  "Tech Support": ["No", "Yes"], "Streaming TV": ["No", "Yes"], "Streaming Movies": ["No", "Yes"],
};
export const ADD_ONS = ["Online Security", "Online Backup", "Device Protection", "Tech Support", "Streaming TV", "Streaming Movies"];

export function encode(model, customer) {
  const answers = { ...customer };
  if (answers["Internet Service"] === "No") for (const name of ADD_ONS) answers[name] = "No internet service";
  if (answers["Phone Service"] === "No") answers["Multiple Lines"] = "No phone service";
  return model.features.map((feature) => {
    if (feature in answers) return Number(answers[feature]);
    const cut = feature.lastIndexOf("_");
    return answers[feature.slice(0, cut)] === feature.slice(cut + 1) ? 1 : 0;
  });
}

// Each part says how far this customer's value moves the score from the average customer.
export function score(model, row) {
  const parts = row.map((value, i) => ((value - model.mean[i]) / model.scale[i]) * model.coef[i]);
  const total = parts.reduce((sum, part) => sum + part, model.intercept);
  return { parts, base: model.intercept, total, probability: 1 / (1 + Math.exp(-total)) };
}
