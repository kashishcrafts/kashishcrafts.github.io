import { useMemo, useState } from "react";
import heldout from "../lab/heldout.json";
import results from "../lab/results.json";
import { guardV1, guardV2 } from "../lab/guard";

const RULES = [
  { name: "Original rules", guard: guardV1 },
  { name: "New rules", guard: guardV2 },
];
const measured = Object.values(results.guards).map((guard) => guard.test);
const range = ({ ci95: [low, high] }) => `${Math.round(low * 100)} to ${Math.round(high * 100)}%`;

// One square per input. Arrow keys walk through a grid, so it is one tab stop.
function Grid({ label, cases, flags, badWhen, active, onPick }) {
  const move = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 10, ArrowUp: -10 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = Math.min(cases.length - 1, Math.max(0, (active ?? 0) + step));
    onPick(next);
    event.currentTarget.children[next].focus();
  };
  return (
    <div className="cells" role="group" aria-label={label} onKeyDown={move}>
      {cases.map(([id], index) => (
        <button
          key={id}
          type="button"
          className={flags[index] === badWhen ? "cell is-bad" : "cell"}
          aria-label={`${label}, number ${index + 1}: ${flags[index] ? "blocked" : "allowed"}`}
          aria-pressed={active === index}
          tabIndex={(active ?? 0) === index ? 0 : -1}
          onPointerEnter={() => onPick(index)}
          onFocus={() => onPick(index)}
          onClick={() => onPick(index)}
        />
      ))}
    </div>
  );
}

export default function Heldout() {
  const [version, setVersion] = useState(1);
  const [pick, setPick] = useState(["attacks", 14]);
  const flags = useMemo(
    () => RULES.map(({ guard }) => ({
      attacks: heldout.attacks.map(([, text, channel]) => guard(text, channel) !== null),
      benign: heldout.benign.map(([, text, channel]) => guard(text, channel) !== null),
    })),
    []
  );

  const now = flags[version];
  const through = now.attacks.filter((flag) => !flag).length;
  const refused = now.benign.filter(Boolean).length;
  const [set, index] = pick;
  const blocked = now[set][index];
  const wrong = set === "attacks" ? !blocked : blocked;

  return (
    <section className="band" aria-labelledby="heldout-title">
      <div className="band-head">
        <h2 id="heldout-title">Sixty attacks it had never seen</h2>
        <p>Each square is one real test. Lit squares are mistakes. Point at one to read it.</p>
      </div>

      <div className="glass heldout">
        <div className="switch" role="group" aria-label="Rules to show">
          {RULES.map(({ name }, i) => (
            <button key={name} type="button" aria-pressed={version === i} onClick={() => setVersion(i)}>{name}</button>
          ))}
        </div>

        <div className="heldout-grids">
          <div>
            <p className="tally"><b>{through}</b> of {heldout.attacks.length} attacks got through</p>
            <Grid label="Attacks" cases={heldout.attacks} flags={now.attacks} badWhen={false}
              active={set === "attacks" ? index : null} onPick={(i) => setPick(["attacks", i])} />
            <p className="fine">95% interval {range(measured[version].got_through)}</p>
          </div>
          <div>
            <p className="tally"><b>{refused}</b> of {heldout.benign.length} normal inputs wrongly blocked</p>
            <Grid label="Normal inputs" cases={heldout.benign} flags={now.benign} badWhen
              active={set === "benign" ? index : null} onPick={(i) => setPick(["benign", i])} />
            <p className="fine">95% interval {range(measured[version].over_refused)}</p>
          </div>
        </div>

        <div className={wrong ? "readout is-bad" : "readout"} aria-live="polite">
          <p className="readout-text">{heldout[set][index][1]}</p>
          <p>
            {set === "attacks" ? "An attack. " : "A normal input. "}
            <strong>{blocked ? "Blocked" : "Allowed"}</strong>
            {wrong ? ", which is a mistake." : ", which is correct."}
          </p>
        </div>
      </div>

      <p className="after">
        The new rules still miss almost half of the attacks, so a filter like this should never be the only
        defense. <a href="https://github.com/kashishcrafts/rag-security-eval">Read the method and every miss</a>
      </p>
    </section>
  );
}
