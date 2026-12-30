// The rule engine from backend/app/services (retrieval.py and pipeline.py), rule for rule.
const BANDS = { "first-role": [0, 1], "career-switch": [1, 8], "promotion-growth": [2, 60], burnout: [1, 60] };
const words = (text) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];

export function retrieve(topics, question, profile, limit = 3) {
  const asked = new Set(words(`${profile.current_role} ${profile.goal ?? ""} ${question}`));
  const found = [];
  for (const card of topics) {
    const matched = card.keywords.filter((phrase) => words(phrase).length && words(phrase).every((word) => asked.has(word)));
    if (!matched.length) continue;
    const [low, high] = BANDS[card.slug] ?? [1, 0];
    const years = profile.years_experience;
    found.push({ card, matched, score: matched.length + (low <= years && years <= high ? 2 : 0) });
  }
  if (!found.length) return topics.filter((card) => card.slug === "starting-point").map((card) => ({ card, matched: [], score: 0 }));
  return found.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function unique(items, limit) {
  const seen = new Set();
  return items.filter((item) => {
    const key = item.trim().toLowerCase();
    return key && !seen.has(key) && seen.add(key);
  }).slice(0, limit);
}

export function advise(topics, question, profile) {
  const found = retrieve(topics, question, profile);
  return {
    found,
    steps: unique(found.flatMap(({ card }) => card.steps), 6),
    avoid: unique(found.flatMap(({ card }) => card.pitfalls), 4),
  };
}
