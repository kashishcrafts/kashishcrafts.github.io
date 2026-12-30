import Field from "./components/Field";
import Hero from "./components/Hero";
import Heldout from "./components/Heldout";
import Lab from "./components/Lab";
import { EmailLink, ResumeLink } from "./components/Links";
import { Facts, Flagship, SecurityWork, SmallerBuilds } from "./components/Work";
import { experience, otherPrograms, path, profile, skills } from "./data";

function Header() {
  return (
    <header className="top glass">
      <a className="brand" href="#top">Kashish Shaikh</a>
      <nav aria-label="Main">
        <a href="#ragscan">ragscan</a>
        <a href="#lab">Lab</a>
        <a href="#experience">Experience</a>
        <a href="#work">Work</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function Experience() {
  const [main, ...others] = experience;
  return (
    <section id="experience" className="band" aria-labelledby="experience-title">
      <div className="band-head">
        <h2 id="experience-title">Experience</h2>
      </div>
      <article className="job">
        <header>
          <h3>{main.company}</h3>
          <p>{main.role}, {main.place.toLowerCase()}</p>
          <p>{main.period}</p>
        </header>
        <div className="glass job-body">
          <ul>
            {main.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <p>{main.relevance}</p>
        </div>
      </article>
      <div className="glass jobs">
        {others.map((job) => (
          <article key={job.company}>
            <h3>{job.company}</h3>
            <p><strong>{job.role}</strong>{job.place && `, ${job.place.toLowerCase()}`}<br />{job.period}</p>
            <p>{job.points.join(" ")}</p>
          </article>
        ))}
        <article>
          <Facts rows={otherPrograms} />
        </article>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section className="band pair" aria-label="Background">
      <div>
        <h2>How I got here</h2>
        <ol className="path">
          {path.map(([name, text]) => (
            <li key={name}><strong>{name}</strong><span>{text}</span></li>
          ))}
        </ol>
      </div>
      <div className="glass skills">
        <h2>Skills</h2>
        <Facts rows={skills} />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="band contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Let’s talk</h2>
      <div className="glass contact-card">
        <p>{profile.goal} I am based in {profile.place}.</p>
        <p className="actions">
          <ResumeLink className="button" />
          <EmailLink className="button is-quiet">{profile.email}</EmailLink>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
        </p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Field />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Flagship />
        <Lab />
        <Heldout />
        <Experience />
        <SecurityWork />
        <SmallerBuilds />
        <Background />
        <Contact />
      </main>
      <footer>
        <span>© 2026 {profile.name}</span>
        <span>Built with React</span>
      </footer>
    </>
  );
}
