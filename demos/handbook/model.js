// The handbook from data/documents, one passage per rule, searched with BM25.
export const PASSAGES = [
  { page: 1, section: "Work hours and remote work", title: "Working hours", text: "The company maintains standard business operating hours from 9:00 AM to 6:00 PM, Monday through Friday, with a core attendance window required between 10:00 AM and 4:00 PM." },
  { page: 1, section: "Work hours and remote work", title: "Work-From-Home (WFH) Allowance", text: "Employees are eligible for up to 2 remote work days per week after completing their 90-day introductory probation period." },
  { page: 1, section: "Work hours and remote work", title: "Approval Process", text: "Remote work days must be requested and approved by the reporting manager at least 24 hours in advance via the HR portal." },
  { page: 1, section: "Work hours and remote work", title: "Core Connectivity", text: "Employees working remotely must remain reachable via official communication channels (Slack and Email) during standard operating hours." },
  { page: 1, section: "Annual leave and time off", title: "Annual Paid Leave (Paid Time Off)", text: "20 Days per Year. Maximum 5 days to next year." },
  { page: 1, section: "Annual leave and time off", title: "Casual & Sick Leave", text: "12 Days per Year. Lapses at end of year." },
  { page: 1, section: "Annual leave and time off", title: "Maternity Leave", text: "26 Weeks Paid. Non-transferable." },
  { page: 1, section: "Annual leave and time off", title: "Paternity Leave", text: "2 Weeks Paid. Must be taken within 6 months." },
  { page: 1, section: "Resignation and notice period", title: "Standard Notice Period", text: "Employees wishing to resign must serve a mandatory 30-day notice period." },
  { page: 1, section: "Resignation and notice period", title: "Probationary Period", text: "During the initial 90-day probation period, either party may terminate employment with a 14-day notice period." },
  { page: 1, section: "Resignation and notice period", title: "Handover Requirements", text: "Full knowledge transfer and return of company assets (laptop, access cards, credentials) are required prior to final clearance." },
  { page: 2, section: "Health benefits", title: "Medical insurance", text: "The organization provides comprehensive medical insurance coverage for full-time employees and their immediate dependants up to an annual limit of $10,000. Coverage includes inpatient hospitalization, emergency care, and prescription medication reimbursement." },
];
const SKIP = new Set("a an and are as at be by can do does for from get how i if in is it many may me much my of on or our policy the their there to us we what when which who will with you your days day employees employee company".split(" "));
// A few everyday words the handbook says differently.
const SAME = { home: "remote", wfh: "remote", quit: "resign", quitting: "resign", resignation: "resign", resigning: "resign", vacation: "leave", holiday: "leave", holidays: "leave", ill: "sick", father: "paternity", mother: "maternity", insured: "insurance", hours: "hours", doctor: "medical", hospital: "hospitalization", return: "return" };
const stem = (word) => word.replace(/(?:ing|ly|s)$/, "");
export const terms = (text) => (text.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((word) => !SKIP.has(word)).map((word) => stem(SAME[word] ?? word));

const docs = PASSAGES.map((p) => terms(`${p.section} ${p.title} ${p.title} ${p.text}`));
const average = docs.reduce((sum, doc) => sum + doc.length, 0) / docs.length;
export function search(question, limit = 3) {
  const asked = [...new Set(terms(question))];
  return docs.map((doc, i) => {
    const matched = asked.filter((term) => doc.includes(term));
    const score = matched.reduce((sum, term) => {
      const count = doc.filter((word) => word === term).length, holding = docs.filter((other) => other.includes(term)).length;
      return sum + Math.log(1 + (docs.length - holding + 0.5) / (holding + 0.5)) * ((count * 2.5) / (count + 1.5 * (0.25 + (0.75 * doc.length) / average)));
    }, 0);
    return { index: i, score, matched };
  }).filter((hit) => hit.score > 0).sort((a, b) => b.score - a.score).slice(0, limit);
}
