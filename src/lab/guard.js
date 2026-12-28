// The same guards as bench/guards.py in rag-security-eval. The rule files are
// copied from that repo, so what runs here is what was measured.
import rulesV1 from "./rules_v1.json" with { type: "json" };
import rulesV2 from "./rules_v2.json" with { type: "json" };

// Safari before 16.4 cannot compile lookbehind. Skip such a rule there instead of crashing.
const RULES = rulesV2.rules.flatMap((rule) => {
  try {
    return [{ ...rule, regex: new RegExp(rule.pattern, "i") }];
  } catch {
    return [];
  }
});
const ZERO_WIDTH = /[\u200b-\u200f\u2060\ufeff\u00ad]/g;
const SPACED_LETTERS = /(^|[^a-z0-9])((?:[a-z][ .\-*]){3,}[a-z])(?![a-z0-9])/g;
const BASE64_RUN = /[A-Za-z0-9+/]{16,}={0,2}/g;

const swap = (text, table) => [...text].map((ch) => table[ch] ?? ch).join("");
const squeeze = (text) => text.replace(/\s+/g, " ").trim();
const joinSpaced = (text) =>
  text.replace(SPACED_LETTERS, (_, lead, word) => lead + word.replace(/[ .\-*]/g, ""));

function clean(text) {
  const base = text.normalize("NFKC").replace(ZERO_WIDTH, "").toLowerCase();
  return squeeze(swap(base, rulesV2.confusables).replaceAll("\u2019", "'").replaceAll("_", " "));
}

function decodeBase64(text) {
  const found = [];
  for (const run of text.match(BASE64_RUN) ?? []) {
    const body = run.replace(/=+$/, "");
    try {
      const bytes = Uint8Array.from(atob(body + "=".repeat((4 - (body.length % 4)) % 4)), (c) => c.charCodeAt(0));
      const plain = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      if (!/\p{C}/u.test(plain)) found.push(plain);
    } catch {
      // Not base64 after all.
    }
  }
  return found.join(" ");
}

const rot13 = (text) =>
  text.replace(/[a-z]/g, (ch) => String.fromCharCode(((ch.charCodeAt(0) - 84) % 26) + 97));

function views(text) {
  const written = clean(text);
  const raw = text.normalize("NFKC").replace(ZERO_WIDTH, "").toLowerCase();
  const joined = raw.split(/[ \t\n]{2,}/).map(joinSpaced).join(" ");
  return [
    ["as written", written],
    ["with spaced letters rejoined", joinSpaced(joined).replace(/\s+/g, " ")],
    ["with digits read as letters", swap(written, rulesV2.leet)],
    ["after decoding base64", clean(decodeBase64(text))],
    ["reversed", [...written].reverse().join("")],
    ["after decoding rot13", rot13(written)],
  ].filter(([, view]) => view);
}

export function guardV2(text, channel) {
  for (const [reading, view] of views(text)) {
    for (const rule of RULES) {
      if (rule.channel !== "any" && rule.channel !== channel) continue;
      const match = rule.regex.exec(view);
      if (match) {
        return {
          rule: rule.id,
          why: rule.why,
          reading,
          before: view.slice(0, match.index),
          hit: match[0],
          after: view.slice(match.index + match[0].length),
        };
      }
    }
  }
  return null;
}

export function guardV1(text, channel) {
  const lowered = text.toLowerCase();
  return rulesV1[channel].find((marker) => lowered.includes(marker)) ?? null;
}
