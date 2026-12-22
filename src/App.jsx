import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  GithubLogo,
  LinkedinLogo,
  InstagramLogo,
  MapPin,
  Envelope,
  Lightning,
  Database,
  Brain,
  ShieldCheck,
  ChartLineUp,
  Robot,
  Terminal,
  CheckCircle,
} from "@phosphor-icons/react";
import { profile, stats, projects, timeline, skills } from "./data";

/* ================= Smooth scroll ================= */
function useSmoothScroll() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduce]);
}

/* ================= Background ================= */
function Background() {
  return (
    <div className="bg-layer" aria-hidden="true">
      <div className="bg-grid" />
    </div>
  );
}

/* ================= Custom cursor ================= */
function CustomCursor() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.5 });
  const dotX = useSpring(x, { stiffness: 600, damping: 40 });
  const dotY = useSpring(y, { stiffness: 600, damping: 40 });
  const [hovering, setHovering] = useState(false);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const mq = window.matchMedia("(pointer: fine)");
    setFine(mq.matches);
    const onChange = () => setFine(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [reduce]);

  useEffect(() => {
    if (reduce || !fine) return;
    document.documentElement.classList.add("hide-native-cursor");
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e) => {
      setHovering(!!e.target.closest("a, button, [data-cursor]"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      document.documentElement.classList.remove("hide-native-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, [reduce, fine, x, y]);

  if (reduce || !fine) return null;

  return (
    <>
      <motion.div className="cursor-dot" style={{ x: dotX, y: dotY }} />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hovering ? 1.8 : 1, opacity: hovering ? 0.55 : 1 }}
        transition={{ duration: 0.25 }}
      />
    </>
  );
}

/* ================= Scroll progress ================= */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-accent"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

/* ================= Word-mask heading ================= */
function MaskedHeading({ text, className = "", as: Tag = "h2" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="mask-word">
          <span className={inView || reduce ? "in-view" : ""} style={{ transitionDelay: `${i * 0.05}s` }}>
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/* ================= Reveal wrapper ================= */
function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ================= Magnetic ================= */
function Magnetic({ children, strength = 0.25 }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 16, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 180, damping: 16, mass: 0.5 });
  const handleMove = (e) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onPointerMove={handleMove} onPointerLeave={reset} className="inline-block">
      {children}
    </motion.div>
  );
}

/* ================= Tilt ================= */
function TiltCard({ children, className = "" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 140, damping: 18 });
  const sry = useSpring(ry, { stiffness: 140, damping: 18 });
  const handleMove = (e) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 6);
    rx.set(-py * 6);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };
  return (
    <motion.div
      ref={ref}
      style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d", perspective: 1000 }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ================= Counter ================= */
function Counter({ value, suffix = "" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView || reduce) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 1300;
    let frame;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduce]);
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

const TERMINAL_COMMANDS = ["pip install motivation", "python build.py", "git push origin main", "kashishcrafts_"];

/* ================= Terminal typing ================= */
function TerminalLine() {
  const reduce = useReducedMotion();
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [char, setChar] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) {
      setText("kashishcrafts_");
      return;
    }
    const cmd = TERMINAL_COMMANDS[idx];
    let t;
    if (!deleting) {
      if (char < cmd.length) {
        t = setTimeout(() => setChar((c) => c + 1), 42);
      } else {
        t = setTimeout(() => setDeleting(true), 1600);
      }
    } else {
      if (char > 0) {
        t = setTimeout(() => setChar((c) => c - 1), 22);
      } else {
        t = setTimeout(() => {
          setDeleting(false);
          setIdx((i) => (i + 1) % TERMINAL_COMMANDS.length);
        }, 300);
      }
    }
    return () => clearTimeout(t);
  }, [char, deleting, idx, reduce]);

  useEffect(() => {
    setText(TERMINAL_COMMANDS[idx].slice(0, char));
  }, [char, idx]);

  return (
    <span className="font-mono text-sm text-accent-bright">
      <span className="text-mist-faint">$ </span>
      {text}
      <span className="term-caret text-accent">▍</span>
    </span>
  );
}

/* ================= Nav ================= */
function Nav() {
  const items = [
    ["Work", "#work"],
    ["Capabilities", "#capabilities"],
    ["Path", "#path"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="sticky top-0 z-40">
      <div className="chrome">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <nav className="flex h-16 items-center justify-between">
            <a href="#top" className="font-mono text-sm font-medium text-white">
              kashishcrafts<span className="text-accent">_</span>
            </a>
            <div className="hidden items-center gap-8 md:flex">
              {items.map(([label, href]) => (
                <a key={href} href={href} className="text-sm text-mist-soft transition-colors hover:text-white">
                  {label}
                </a>
              ))}
            </div>
            <Magnetic>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-accent-deep active:scale-[0.98]"
              >
                <GithubLogo size={16} weight="bold" />
                GitHub
              </a>
            </Magnetic>
          </nav>
        </div>
      </div>
    </header>
  );
}

/* ================= Product mockup ================= */
function ProductMockup() {
  const bars = [34, 52, 40, 66, 48, 78, 60, 88, 72, 96, 84, 100];
  const colors = ["bg-accent", "bg-chart-blue", "bg-chart-amber", "bg-chart-rose", "bg-accent", "bg-chart-blue", "bg-chart-amber", "bg-accent", "bg-chart-rose", "bg-accent", "bg-chart-blue", "bg-accent"];
  const kpis = [
    { label: "Accuracy", value: "80.67%", tone: "text-accent" },
    { label: "ROC-AUC", value: "84.29%", tone: "text-accent-bright" },
    { label: "F1", value: "62%", tone: "text-mist" },
  ];
  return (
    <div className="surface-raised rounded-3xl p-4 sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-mist-faint/40" />
        <span className="h-3 w-3 rounded-full bg-mist-faint/40" />
        <span className="h-3 w-3 rounded-full bg-mist-faint/40" />
        <div className="ml-3 flex-1 rounded-lg bg-ink/60 px-3 py-1.5 font-mono text-xs text-mist-faint">
          churn model · sample dashboard
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="surface rounded-2xl p-3">
            <p className="data-label mb-1">{k.label}</p>
            <p className={`font-mono text-lg font-medium sm:text-xl ${k.tone}`}>{k.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl border border-white/5 bg-ink/40 p-4">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-medium text-white">Churn risk by cohort</p>
          <span className="data-label">sample data</span>
        </div>
        <div className="flex h-28 items-end gap-2 sm:h-32">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`w-full rounded-t-md ${colors[i]}`}
            />
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="font-mono text-xs text-mist-soft">sample chart · real model metrics</span>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-medium text-accent">
          <ArrowUpRight size={13} weight="bold" />
          View project
        </span>
      </div>
    </div>
  );
}

/* ================= Hero ================= */
function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-20 pt-16 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-24">
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-7"
          >
            <TerminalLine />
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            I build data products,
            <br />
            end to end.
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-6 max-w-[46ch] text-lg leading-relaxed text-mist-soft"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-deep active:translate-y-[1px]"
              >
                See the products
                <ArrowUpRight size={15} weight="bold" />
              </a>
            </Magnetic>
            <Magnetic strength={0.18}>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink-3 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/25 active:translate-y-[1px]"
              >
                <LinkedinLogo size={15} />
                LinkedIn
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 flex items-center gap-3 text-sm text-mist-faint"
          >
            <MapPin size={15} weight="bold" className="text-accent" />
            {profile.base}
            <span className="h-1 w-1 rounded-full bg-mist-faint" />
            <span>{profile.handle}</span>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <TiltCard className="relative">
            <ProductMockup />
          </TiltCard>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="surface flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Database size={18} weight="bold" />
              </span>
              <div>
                <p className="text-xs text-mist-soft">pipeline</p>
                <p className="font-mono text-sm font-medium text-white">sqlite / model</p>
              </div>
            </div>
            <div className="surface flex items-center gap-3 rounded-2xl px-4 py-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Brain size={18} weight="bold" />
              </span>
              <div>
                <p className="text-xs text-mist-soft">engine</p>
                <p className="font-mono text-sm font-medium text-white">rule + LLM</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="border-y border-white/5 bg-ink-2">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 sm:grid-cols-4 lg:px-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
            >
              <p className="font-mono text-3xl font-semibold text-white lg:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-sm text-mist-soft">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Marquee ================= */
function Marquee() {
  const tools = [
    "Python", "SQL", "pandas", "scikit-learn", "FastAPI", "Streamlit",
    "React", "TensorFlow", "FAISS", "RAG", "Docker", "PostgreSQL",
    "Jupyter", "Git", "Plotly", "XGBoost",
  ];
  const doubled = [...tools, ...tools];
  return (
    <div className="py-9">
      <div className="marquee">
        <div className="marquee__track">
          {doubled.map((tool, i) => (
            <span key={i} className="mx-7 flex items-center gap-5 font-mono text-base text-mist-faint">
              <Lightning size={14} weight="fill" className="shrink-0 text-accent" />
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================= Featured work ================= */
function ImgReveal({ src, alt }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  return (
    <div ref={ref} className="overflow-hidden rounded-2xl border border-white/10">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`img-reveal aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${inView ? "in-view" : ""}`}
      />
    </div>
  );
}

function Projects() {
  const imageProjects = projects.filter((p) => p.image);
  const specProjects = projects.filter((p) => !p.image);
  const tags = {
    "LLM / RAG": { icon: Robot, tone: "bg-accent/15 text-accent" },
    "AI Security": { icon: ShieldCheck, tone: "bg-accent/15 text-accent" },
    "Data Science": { icon: ChartLineUp, tone: "bg-chart-amber/15 text-chart-amber" },
    "ML / Full-stack": { icon: ShieldCheck, tone: "bg-chart-blue/15 text-chart-blue" },
    "ML / Research": { icon: Terminal, tone: "bg-chart-rose/15 text-chart-rose" },
  };
  const tagFor = (t) => tags[t] || { icon: Terminal, tone: "bg-white/10 text-mist" };

  return (
    <section id="work" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="data-label mb-3">the products</p>
              <MaskedHeading text="Projects" className="text-3xl font-semibold tracking-tight text-white lg:text-4xl" />
            </div>
            <p className="font-mono text-sm text-mist-faint">
              {String(projects.length).padStart(2, "0")} shipped
            </p>
          </div>
        </Reveal>

        {/* Image-backed projects */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {imageProjects.map((item, i) => {
            const t = tagFor(item.tag);
            const Icon = t.icon;
            return (
              <Reveal key={item.title} delay={i * 0.07}>
                <TiltCard className="h-full rounded-3xl">
                  <a
                    href={item.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="group surface-raised sheen flex h-full flex-col rounded-3xl p-4 transition-colors hover:border-accent/40"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-xs text-mist-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${t.tone}`}>
                        <Icon size={14} weight="bold" />
                        {item.tag}
                      </span>
                    </div>
                    <ImgReveal src={item.image} alt={item.title} />
                    <div className="flex flex-1 flex-col p-2 pt-5">
                      <h3 className="text-xl font-semibold tracking-tight text-white">{item.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-mist-soft">{item.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.stack.map((tech) => (
                          <span key={tech} className="rounded-full border border-white/10 bg-ink/60 px-2.5 py-1 font-mono text-xs text-mist-soft">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="font-mono text-xs text-mist-faint">{item.metric}</span>
                        <span className="text-sm font-semibold text-accent transition-colors group-hover:text-accent-bright">
                          Open repository
                        </span>
                      </div>
                    </div>
                  </a>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Spec-card projects */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specProjects.map((p, i) => (
            <Reveal key={p.title} delay={Math.min(i * 0.05, 0.25)}>
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="group surface sheen flex h-full flex-col rounded-3xl p-5 transition-colors hover:border-accent/40"
              >
                <div className="mb-4 flex items-center gap-2 rounded-xl bg-ink/70 px-3 py-2 font-mono text-xs text-mist-faint">
                  <span className="h-2 w-2 rounded-full bg-mist-faint/40" />
                  <span className="h-2 w-2 rounded-full bg-mist-faint/40" />
                  <span className="h-2 w-2 rounded-full bg-mist-faint/40" />
                  <span className="ml-2 truncate">
                    {String(imageProjects.length + i + 1).padStart(2, "0")} / {p.title.toLowerCase().replace(/\s+/g, "-").slice(0, 26)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-white">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-mist-soft">{p.description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {p.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-ink-3 px-2.5 py-1 font-mono text-xs text-mist-soft">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="data-label">{p.tag}</span>
                  <span className="text-sm font-semibold text-accent transition-colors group-hover:text-accent-bright">
                    Open repository
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Capabilities ================= */
function Capabilities() {
  const items = [
    { icon: Database, title: "Data pipelines", text: "Cleaning, feature engineering, and E2E data flows that end in a database." },
    { icon: ChartLineUp, title: "ML models", text: "Classification and prediction models with honest evaluation and explainability." },
    { icon: Terminal, title: "APIs & apps", text: "FastAPI backends and Streamlit dashboards that make models usable." },
    { icon: Brain, title: "LLM & retrieval", text: "RAG pipelines, vector stores, and multi-agent structures for AI features." },
  ];
  return (
    <section id="capabilities" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="data-label mb-3">what I do</p>
              <MaskedHeading text="Capabilities" className="text-3xl font-semibold tracking-tight text-white lg:text-4xl" />
            </div>
            <p className="max-w-xs text-sm text-mist-soft">From raw data to a working product.</p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <div className="surface sheen h-full rounded-3xl p-6 transition-colors hover:border-accent/40">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <item.icon size={22} weight="bold" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Timeline ================= */
function Timeline() {
  const reduce = useReducedMotion();
  return (
    <section id="path" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <Reveal>
          <p className="data-label mb-3">the journey</p>
          <MaskedHeading text="The path so far" className="text-3xl font-semibold tracking-tight text-white lg:text-4xl" />
        </Reveal>

        <ol className="mt-12">
          {timeline.map((step, i) => (
            <motion.li
              key={step.period}
              initial={reduce ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative grid grid-cols-[auto_1fr] gap-5 border-t border-white/10 py-8 sm:grid-cols-[200px_1fr] sm:gap-8"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 font-mono text-sm font-medium text-accent-bright">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pt-1.5 text-base font-semibold text-white sm:text-lg">{step.period}</span>
              </div>
              <p className="max-w-[60ch] leading-relaxed text-mist-soft">{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ================= Skills ================= */
function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <Reveal>
          <p className="data-label mb-3">toolkit</p>
          <MaskedHeading text="Skills" className="text-3xl font-semibold tracking-tight text-white lg:text-4xl" />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.05}>
              <div>
                <h3 className="data-label mb-4">{group.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-3 px-3.5 py-1.5 text-sm text-mist transition-colors hover:border-accent/40 hover:text-white">
                      <CheckCircle size={13} weight="bold" className="text-accent" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Contact ================= */
function Contact() {
  const links = [
    { label: "GitHub", href: profile.links.github, icon: GithubLogo },
    { label: "LinkedIn", href: profile.links.linkedin, icon: LinkedinLogo },
    { label: "Instagram", href: profile.links.instagram, icon: InstagramLogo },
  ];
  return (
    <section id="contact" className="relative">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <Reveal>
          <div className="surface-raised relative overflow-hidden rounded-[2.5rem] p-8 text-center sm:p-14">
            <div className="relative">
              <p className="data-label mb-4">let's talk</p>
              <MaskedHeading
                text="Have a data project in mind? Let's build it."
                className="mx-auto max-w-[18ch] text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
              />
              <p className="mx-auto mt-5 max-w-md text-mist-soft">
                Open to collaborations, internships, and interesting data problems.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                {links.map(({ label, href, icon: Icon }) => (
                  <Magnetic key={label} strength={0.18}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="surface inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-accent/50 active:translate-y-[1px]"
                    >
                      <Icon size={16} weight="bold" className="text-accent" />
                      {label}
                    </a>
                  </Magnetic>
                ))}
                <Magnetic>
                  <a
                    href="mailto:ashaikh50304@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-deep active:translate-y-[1px]"
                  >
                    <Envelope size={16} weight="bold" />
                    Email me
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= Footer ================= */
function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
        <p className="font-mono text-xs text-mist-faint">
          © {new Date().getFullYear()} Kashish Kalim Shaikh
        </p>
        <p className="font-mono text-xs text-mist-faint">built by hand in react</p>
      </div>
    </footer>
  );
}

/* ================= App ================= */
export default function App() {
  useSmoothScroll();
  return (
    <div className="min-h-dvh bg-ink text-mist">
      <Background />
      <CustomCursor />
      <ScrollProgress />
      <div className="noise" aria-hidden="true" />
      <Nav />
      <main className="relative">
        <Hero />
        <Marquee />
        <Projects />
        <Capabilities />
        <Timeline />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
