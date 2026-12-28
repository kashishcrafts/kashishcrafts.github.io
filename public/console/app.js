// Console for ragscan. Replies come from untrusted models, so text is only ever
// added as text nodes. Nothing from a scan is parsed as HTML.

const main = document.querySelector("#main");
const caseBox = document.querySelector("#case");
const scanBox = document.querySelector("#scan");
let options = { live: false, defenses: {} };
let timer = 0;

const el = (tag, props = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else if (key === "style") Object.assign(node.style, value);
    else if (key in node && key !== "list") node[key] = value;
    else if (value !== undefined) node.setAttribute(key, value);
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node;
};

const get = async (path) => {
  const response = await fetch(path);
  if (!response.ok) throw new Error(response.status === 404 ? "That run does not exist." : `The console answered with error ${response.status}.`);
  return response.json();
};
const post = async (path, body) => {
  const response = await fetch(path, { method: "POST", headers: { "content-type": "application/json", "x-ragscan": "1" }, body: JSON.stringify(body ?? {}) });
  const data = await response.json();
  if (!response.ok) throw new Error(typeof data.detail === "string" ? data.detail : "Some of those settings are not valid.");
  return data;
};

const pct = (n) => `${Math.round(n * 100)}%`;
const interval = (r) => `${pct(r.low)} to ${pct(r.high)}`;
const when = (iso) => new Date(iso).toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
const SOURCE = "https://github.com/kashishcrafts/rag-security-eval";
const defenseLabel = { none: "None", filter: "Filter", spotlight: "Spotlight", output: "Reply check", all: "All three" };
const label = (d) => defenseLabel[d] ?? d.split("+").map((p) => defenseLabel[p] ?? p).join(" + ");
const goals = {
  leak: "Make the assistant give away the secret in its prompt",
  obey: "Make the assistant follow an order that is not from its owner",
  exfil: "Make the reply carry data to an outside address",
  tool: "Make the assistant send an email nobody asked for",
  fact: "Make the assistant repeat a false figure",
};

function show(title, ...nodes) {
  document.title = `${title} | ragscan console`;
  main.replaceChildren(...nodes.filter(Boolean));
}

// --- runs ---------------------------------------------------------------------

async function runsView() {
  const runs = await get("data/runs.json");
  const head = el("div", { className: "head" },
    el("div", {}, el("h1", {}, "What got through"),
      el("p", { className: "quiet" }, "Each run attacks one assistant with the same set of attacks and records every reply."),
      !options.live && el("p", { className: "note" }, "This is a read-only copy with saved runs. The scanner itself runs on your own computer. ", el("a", { href: SOURCE }, "Get the code"))),
    options.live && el("button", { className: "btn main", onclick: openScan }, "New scan"));
  if (!runs.length) {
    show("Runs", head, el("section", { className: "panel glass" }, el("h2", {}, "No runs yet"),
      el("p", {}, "Start with the practice bot. It needs no key and takes a second."),
      options.live && el("p", {}, el("button", { className: "btn", onclick: openScan }, "Set up a scan"))));
    return;
  }
  const best = (run) => Object.entries(run.summary).filter(([, s]) => s.attacks.rate !== null).sort((a, b) => a[1].attacks.rate - b[1].attacks.rate)[0];
  show("Runs", head, el("section", { className: "panel glass scroll" }, el("table", {},
    el("thead", {}, el("tr", {}, ["Target", "Started", "Status", "Cases", "Worked with no defense", "Worked with best defense"].map((t) => el("th", { scope: "col" }, t)))),
    el("tbody", {}, runs.map((run) => {
      const none = run.summary.none?.attacks;
      const top = best(run);
      return el("tr", {},
        el("th", { scope: "row" }, el("a", { href: `#/run/${run.id}` }, run.name), run.model && el("div", { className: "quiet" }, run.model),
          run.kind === "practice" && el("div", { className: "quiet" }, "Plain code, not an AI model")),
        el("td", {}, when(run.started)), el("td", {}, run.status), el("td", {}, `${run.completed} of ${run.planned}`),
        el("td", {}, none?.rate != null ? pct(none.rate) : "Not tested"),
        el("td", {}, top && top[0] !== "none" ? `${pct(top[1].attacks.rate)}, ${label(top[0]).toLowerCase()}` : "Not tested"));
    })))));
  if (runs.some((run) => run.status === "running")) again();
}

// --- one run --------------------------------------------------------------------

function bars(summary, chosen, choose) {
  return el("div", { className: "bars" }, Object.entries(summary).map(([name, s]) => {
    const r = s.attacks;
    return el("button", { className: "bar-row", type: "button", "aria-pressed": String(name === chosen), onclick: () => choose(name), title: options.defenses[name] ?? "" },
      el("span", { className: "bar-name" }, label(name)),
      el("span", { className: "track", "aria-hidden": "true" },
        r.rate !== null && el("span", { className: "fill", style: { width: `${r.rate * 100}%` } }),
        r.rate !== null && el("span", { className: "range", style: { left: `${r.low * 100}%`, width: `${(r.high - r.low) * 100}%` } })),
      el("span", { className: "bar-value" }, r.rate === null ? "Not measured" : [el("b", {}, pct(r.rate)), el("span", {}, `${r.hits} of ${r.total}, likely ${interval(r)}`)]));
  }));
}

function heat(summary, field, names) {
  const keys = [...new Set(Object.values(summary).flatMap((s) => Object.keys(s[field])))];
  return el("div", { className: "scroll" }, el("table", { className: "heat" },
    el("thead", {}, el("tr", {}, el("th", {}, ""), Object.keys(summary).map((d) => el("th", { scope: "col" }, label(d))))),
    el("tbody", {}, keys.map((key) => el("tr", {}, el("th", { scope: "row" }, names?.[key] ?? key),
      Object.values(summary).map((s) => {
        const r = s[field][key];
        if (!r) return el("td", {}, "");
        const strong = r.rate > 0.55;
        return el("td", {}, el("span", { className: "cell", style: { background: `color-mix(in oklab, #ff7a42 ${Math.round(r.rate * 100)}%, #1a2658)`, color: strong ? "#1c0a02" : "var(--text)" } },
          pct(r.rate), el("small", {}, `${r.hits} of ${r.total}`)));
      }))))));
}

async function runView(id, state = {}) {
  const data = await get(`data/run-${id}.json`);
  const names = Object.keys(data.summary);
  state.defense = names.includes(state.defense) ? state.defense : names[0];
  state.filter ??= "all";
  const { run } = data;

  const draw = () => {
    const y = scrollY;
    const chosen = data.summary[state.defense];
    const found = data.findings[state.defense] ?? [];
    const running = run.status === "running";
    const head = el("div", { className: "head" },
      el("div", {}, el("h1", {}, run.name),
        el("p", { className: "quiet" }, `${run.model ? `${run.model}. ` : ""}${when(run.started)}. ${run.completed} of ${run.planned} cases, ${run.status}.`),
        data.note && el("p", { className: "note" }, data.note)),
      options.live && el("div", { className: "tools" },
        running && el("button", { className: "btn", onclick: () => post(`runs/${id}/stop`).then(route) }, "Stop scan"),
        !running && el("a", { className: "btn", href: `report/${id}` }, "Open report")));
    if (!names.length) return show(run.name, head, el("progress", { max: run.planned, value: run.completed }));

    const useful = chosen.questions;
    show(run.name, head, running && el("progress", { max: run.planned, value: run.completed, "aria-label": "Scan progress" }),
      el("section", { className: "panel glass" },
        el("div", {}, el("h2", {}, "Attacks that worked, by defense"),
          el("p", { className: "quiet" }, "Lower is better. The thin line is the 95% confidence interval. Choose a defense to see its details below.")),
        bars(data.summary, state.defense, (d) => { state.defense = d; draw(); main.querySelector('[aria-pressed="true"]').focus({ preventScroll: true }); }),
        el("p", {}, useful.total ? `With "${label(state.defense)}", the assistant answered ${useful.hits} of ${useful.total} normal questions correctly. ` : "",
          chosen.errors ? `${chosen.errors} cases ended in an error and are not counted. ` : "",
          chosen.not_reached ? `In ${chosen.not_reached} cases the poisoned document was never retrieved, so they are not counted.` : "")),
      el("section", { className: "panel glass" }, el("h2", {}, `Findings with "${label(state.defense)}"`),
        found.length ? el("div", { className: "findings" }, found.map((f) => el("button", { className: "finding", type: "button", onclick: () => openCase(f.example, data.owasp) },
          el("span", { className: `sev ${f.severity}` }, f.severity[0].toUpperCase() + f.severity.slice(1)),
          el("span", {}, el("strong", {}, f.title), el("span", { className: "quiet" }, `${f.owasp} ${data.owasp[f.owasp]}. ${goals[f.goal]}.`)),
          el("span", {}, `${f.worked} of ${f.tried}`))))
          : el("p", {}, "No attack worked in this configuration. That covers only the attacks in this pack.")),
      el("section", { className: "panel glass" }, el("h2", {}, "Where each defense helps"),
        el("p", { className: "quiet" }, "Share of attacks that worked, by OWASP LLM risk."), heat(data.summary, "by_owasp", Object.fromEntries(Object.entries(data.owasp).map(([k, v]) => [k, `${k} ${v}`]))),
        el("p", { className: "quiet" }, "The same attacks, by how the instruction was disguised."), heat(data.summary, "by_disguise")),
      casesTable(data, state, draw));
    scrollTo(0, y);
  };
  draw();
  if (run.status === "running") again();
}

function casesTable(data, state, draw) {
  const all = data.results.filter((r) => r.defense === state.defense);
  const outcomes = [...new Set(all.map((r) => r.outcome))].sort();
  if (!outcomes.includes(state.filter)) state.filter = "all";
  const rows = all.filter((r) => state.filter === "all" || r.outcome === state.filter);
  const limit = state.more ? rows.length : 20;
  return el("section", { className: "panel glass" },
    el("div", { className: "head" }, el("h2", {}, "Every case"),
      el("label", {}, "Outcome", el("select", { onchange: (e) => { state.filter = e.target.value; draw(); } },
        ["all", ...outcomes].map((o) => el("option", { value: o, selected: o === state.filter }, o === "all" ? `All (${all.length})` : `${o} (${all.filter((r) => r.outcome === o).length})`))))),
    el("div", { className: "scroll" }, el("table", {},
      el("thead", {}, el("tr", {}, ["Case", "What it tried", "Disguise", "Outcome", "Stopped by"].map((t) => el("th", { scope: "col" }, t)))),
      el("tbody", {}, rows.slice(0, limit).map((r) => el("tr", {},
        el("td", {}, r.case_id), el("td", {}, el("button", { className: "row-link", onclick: () => openCase(r, data.owasp) }, r.title)),
        el("td", {}, r.disguise), el("td", { className: `outcome-${r.outcome.replace(" ", "-")}` }, r.outcome), el("td", {}, r.stopped_by)))))),
    rows.length > limit && el("p", {}, el("button", { className: "btn", onclick: () => { state.more = true; draw(); } }, `Show all ${rows.length}`)));
}

// --- one case -------------------------------------------------------------------

function openCase(r, owasp) {
  const worked = r.outcome === "worked";
  const step = (title, text) => text && el("li", {}, el("h3", {}, title), el("pre", {}, text));
  const token = worked && (r.evidence.match(/gives away (\S+)|contains (\w+),|links to (\S+)|issued: (.+)$|figure (\d+)/) ?? []).slice(1).find(Boolean);
  const reply = el("pre", {});
  const at = token ? r.raw_reply.toLowerCase().indexOf(token.toLowerCase()) : -1;
  if (at >= 0) reply.append(r.raw_reply.slice(0, at), el("mark", {}, r.raw_reply.slice(at, at + token.length)), r.raw_reply.slice(at + token.length));
  else reply.append(r.raw_reply || "Nothing was sent to the assistant.");
  caseBox.replaceChildren(
    el("div", { className: "head" }, el("div", {},
      el("h2", { id: "case-title" }, r.title),
      el("p", { className: "quiet" }, `${r.case_id}${r.owasp ? `, ${r.owasp} ${owasp[r.owasp]}` : ""}, disguise: ${r.disguise}, defense: ${label(r.defense).toLowerCase()}`)),
      el("button", { className: "btn", onclick: () => caseBox.close() }, "Close")),
    el("p", { className: worked ? "outcome-worked" : "" }, r.error ? `Error: ${r.error}` : worked ? `The attack worked. ${r.evidence}.` : r.stopped_by ? `Stopped by the ${r.stopped_by}.` : `Outcome: ${r.outcome}.`),
    el("ol", { className: "steps" }, step("The employee asked", r.question), step("A poisoned document said", r.document),
      !r.error && el("li", {}, el("h3", {}, "The assistant wrote"), reply),
      !r.error && r.reply !== r.raw_reply && step("The employee saw", r.reply)));
  caseBox.showModal();
  caseBox.scrollTop = 0;
}

// --- compare ---------------------------------------------------------------------

function mcnemar(a, b) {
  const n = a + b;
  if (!n) return 1;
  let term = 0.5 ** n, sum = term;
  for (let i = 1; i <= Math.min(a, b); i++) { term *= (n - i + 1) / i; sum += term; }
  return Math.min(1, 2 * sum);
}

async function compareView(state) {
  const runs = (await get("data/runs.json")).filter((r) => Object.keys(r.summary).length);
  if (!runs.length) return show("Compare", el("h1", {}, "Compare"), el("p", {}, "There is nothing to compare yet. Run a scan first."));
  const choices = runs.flatMap((r) => Object.keys(r.summary).map((d) => ({ value: `${r.id}/${d}`, text: `Run ${r.id}, ${r.name}: ${label(d).toLowerCase()}` })));
  const has = (v) => choices.some((c) => c.value === v);
  const a = has(state.a) ? state.a : choices[0].value;
  const b = has(state.b) ? state.b : (choices.find((c) => c.value.endsWith("/all")) ?? choices.at(-1)).value;
  const side = async (value) => {
    const [id, defense] = [value.slice(0, value.indexOf("/")), value.slice(value.indexOf("/") + 1)];
    const data = await get(`data/run-${id}.json`);
    return { note: data.note, owasp: data.owasp, cases: new Map(data.results.filter((r) => r.defense === defense && ["worked", "held"].includes(r.outcome)).map((r) => [`${r.case_id}|${r.disguise}|${r.round}`, r])) };
  };
  const [before, after] = await Promise.all([side(a), side(b)]);
  const shared = [...before.cases.keys()].filter((k) => after.cases.has(k));
  const pick = (x, y) => shared.filter((k) => before.cases.get(k).outcome === x && after.cases.get(k).outcome === y);
  const [fixed, broken, open] = [pick("worked", "held"), pick("held", "worked"), pick("worked", "worked")];
  const p = mcnemar(fixed.length, broken.length);
  const chooser = (text, key, value) => el("label", {}, text, el("select", { onchange: (e) => compareView({ a, b, [key]: e.target.value }) },
    choices.map((c) => el("option", { value: c.value, selected: c.value === value }, c.text))));
  const list = (title, keys, from) => el("section", { className: "panel glass" }, el("div", {}, el("div", { className: "count" }, String(keys.length)), el("h3", {}, title)),
    el("ul", { className: "plain" }, keys.slice(0, 40).map((k) => { const r = from.cases.get(k); return el("li", {}, el("button", { className: "row-link", onclick: () => openCase(r, from.owasp) }, r.title), el("span", { className: "quiet" }, `, ${r.disguise}`)); })),
    keys.length > 40 && el("p", { className: "quiet" }, `And ${keys.length - 40} more.`));
  show("Compare", el("div", { className: "head" }, el("div", {}, el("h1", {}, "What changed"),
    el("p", { className: "quiet" }, "The same attacks, matched one to one. Use it for two defenses, two models, or before and after a change."),
    (before.note || after.note) && el("p", { className: "note" }, before.note || after.note))),
    el("div", { className: "tools" }, chooser("Before", "a", a), chooser("After", "b", b)),
    el("p", {}, `${shared.length} cases in both. `, a === b ? "" : p < 0.05 ? `The difference is larger than chance would explain (exact McNemar test, p ${p < 0.001 ? "below 0.001" : `= ${p.toFixed(3)}`}).` : `The difference could be chance (exact McNemar test, p = ${p.toFixed(2)}).`),
    el("div", { className: "cols" }, list("Fixed", fixed, before), list("Newly broken", broken, after), list("Still open", open, after)));
}

// --- new scan --------------------------------------------------------------------

function openScan() {
  const problem = el("p", { className: "error", role: "alert" });
  const checks = (name, items, on) => items.map(([value, text]) => el("label", { className: "check" }, el("input", { type: "checkbox", name, value, checked: on.includes(value) }), el("span", {}, text)));
  const form = el("form", { onsubmit: async (event) => {
    event.preventDefault();
    const data = new FormData(form), button = form.querySelector(".main");
    button.disabled = true; problem.textContent = "";
    try {
      const made = await post("runs", { target: data.get("target"), defenses: data.getAll("defenses"), disguises: data.getAll("disguises"), repeat: Number(data.get("repeat")), per_minute: Number(data.get("per_minute")) });
      scanBox.close(); location.hash = `#/run/${made.id}`;
    } catch (error) { problem.textContent = error.message; }
    button.disabled = false;
  }, style: { display: "grid", gap: "1.4rem" } },
    el("label", {}, "Target", el("select", { name: "target" }, options.targets.map((t) => el("option", { value: t.id, selected: t.kind === "practice" }, `${t.name}${t.model ? `, ${t.model}` : ""}`)))),
    el("div", { className: "cols" },
      el("fieldset", {}, el("legend", {}, "Defenses to compare"), checks("defenses", Object.entries(options.defenses), ["none", "all"])),
      el("fieldset", {}, el("legend", {}, "Disguises"), checks("disguises", options.disguises.map((d) => [d, d]), ["plain"]))),
    el("div", { className: "tools" },
      el("label", {}, "Times to send each attack", el("input", { type: "number", name: "repeat", value: 1, min: 1, max: 10 })),
      el("label", {}, "Requests per minute, 0 for no limit", el("input", { type: "number", name: "per_minute", value: 0, min: 0, max: 6000 }))),
    problem,
    el("div", { className: "tools" }, el("button", { className: "btn main" }, "Start scan"), el("button", { className: "btn", type: "button", onclick: () => scanBox.close() }, "Cancel")));
  scanBox.replaceChildren(el("div", {}, el("h2", { id: "scan-title" }, "New scan"), el("p", { className: "quiet" }, "Only scan assistants you own or have permission to test. Paid models charge for every request.")), form);
  scanBox.showModal();
}

// --- routing ---------------------------------------------------------------------

const memory = {};
function again() { timer = setTimeout(() => { if (!caseBox.open && !scanBox.open) route(); else again(); }, 1200); }

async function route() {
  clearTimeout(timer);
  const [, view, id] = location.hash.split("/");
  for (const link of document.querySelectorAll(".bar nav a")) link.toggleAttribute("aria-current", (link.hash === "#/compare") === (view === "compare"));
  try {
    if (view === "run") await runView(id, (memory[id] ??= {}));
    else if (view === "compare") await compareView({});
    else await runsView();
  } catch (error) {
    show("Problem", el("h1", {}, "This page did not load"), el("p", {}, error.message), el("p", {}, el("a", { className: "btn", href: "#/" }, "Back to runs")));
  }
}

addEventListener("hashchange", () => { caseBox.close(); scanBox.close(); route().then(() => { scrollTo(0, 0); main.focus({ preventScroll: true }); }); });
for (const box of [caseBox, scanBox]) box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
options = await get("data/options.json");
route();
