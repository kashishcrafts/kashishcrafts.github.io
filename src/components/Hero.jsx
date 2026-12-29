import { useEffect, useRef } from "react";
import { profile } from "../data";
import { EmailLink, ResumeLink } from "./Links";

const SEEN = ["Building intelligent systems.", "Securing them against", "adversarial threats."];

// Moves the lens. Until the visitor takes over, it drifts across the headline.
function useLens(ref) {
  useEffect(() => {
    const stage = ref.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at = { x: 0.7, y: 0.5 };
    const aim = { ...at };
    let held = false;
    let visible = true;
    let frame = 0;
    const place = () => {
      stage.style.setProperty("--x", `${(at.x * 100).toFixed(2)}%`);
      stage.style.setProperty("--y", `${(at.y * stage.clientHeight).toFixed(1)}px`);
    };
    const move = (event) => {
      const box = stage.getBoundingClientRect();
      held = true;
      aim.x = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
      aim.y = Math.min(1.05, Math.max(-0.05, (event.clientY - box.top) / box.height));
      if (calm) {
        Object.assign(at, aim);
        place();
      }
    };
    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      if (!visible) return;
      if (!held) {
        aim.x = 0.5 + 0.34 * Math.sin(now / 2600 + 0.7);
        aim.y = 0.5 + 0.3 * Math.sin(now / 1900);
      }
      at.x += (aim.x - at.x) * 0.12;
      at.y += (aim.y - at.y) * 0.12;
      place();
    };
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    watcher.observe(stage);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerdown", move);
    if (!calm) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerdown", move);
    };
  }, [ref]);
}

export default function Hero() {
  const stage = useRef(null);
  useLens(stage);
  return (
    <section id="top" className="hero">
      <div className="stage" ref={stage}>
        <h1>
          {SEEN.map((line) => <span key={line}>{line} </span>)}
        </h1>
        <div className="lens" aria-hidden="true" />
        <div className="hidden-text" aria-hidden="true" />
      </div>

      <div className="hero-foot">
        <p className="lens-note">Move the lens. Prompt injection is text that a person never sees and an AI obeys.</p>
        <div className="glass id-card">
          <div className="who">
            <strong>{profile.name}</strong>
            <span>{profile.study}</span>
            <span>{profile.college}</span>
            <a href="#experience">Full-stack web intern at AISE360, 2026</a>
          </div>
          <div className="pitch">
            <p>
              My focus is LLM security and adversarial machine learning. I built <a href="#ragscan">ragscan</a>, a
              scanner that attacks AI assistants which answer from documents and shows which defenses hold. {profile.goal}
            </p>
            <p className="actions">
              <ResumeLink className="button" />
              <EmailLink className="button is-quiet">Email me</EmailLink>
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedin}>LinkedIn</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
