import { flagship, securityWork, smallerBuilds } from "../data";

function Flow({ steps }) {
  return (
    <ol className="flow" aria-label="How it works">
      {steps.map((step) => <li key={step}>{step}</li>)}
    </ol>
  );
}

export function Facts({ rows }) {
  return (
    <dl className="facts">
      {rows.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

function Shot({ item: [src, caption] }) {
  return (
    <figure className="shot">
      <a href={src}><img src={src} alt={caption} width="1200" height="675" loading="lazy" /></a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Captions are part of the picture, and the films have no sound.
function Film({ name, title, caption }) {
  return (
    <figure className="shot film">
      <video controls muted playsInline preload="none" poster={`/videos/${name}.webp`} width="1280" height="720" aria-label={`Demo video of ${title}`}>
        <source src={`/videos/${name}.mp4`} type="video/mp4" />
      </video>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Flagship() {
  const item = flagship;
  return (
    <section id="ragscan" className="band flagship" aria-labelledby="ragscan-title">
      <div className="band-head">
        <h2 id="ragscan-title">{item.title}</h2>
        <p>{item.summary}</p>
      </div>
      <div className="opener opener-shots">
        <Film name={item.film[0]} title={item.title} caption={item.film[1]} />
        {item.screens.map((shot) => <Shot key={shot[0]} item={shot} />)}
      </div>
      <div className="spread-body glass">
        <div>
          <p className="result">{item.result}</p>
          <p className="links">
            <a className="button" href={item.console}>Open the console</a>
            <a className="button is-quiet" href={item.repo}>View code</a>
          </p>
          <p className="fine">The console is a read-only copy with a saved practice scan.</p>
        </div>
        <div>
          <Facts rows={item.facts.slice(0, 3)} />
          <details>
            <summary>Techniques, evaluation and limitations</summary>
            <Facts rows={item.facts.slice(3)} />
          </details>
        </div>
        <Flow steps={item.flow} />
      </div>
    </section>
  );
}

// Each project opens on one image that states its point.
const OPENERS = {
  veritas: ({ item }) => (
    <>
      <div className="opener glass opener-note">
        <p>
          <mark>WASHINGTON (Reuters) -</mark> You will not believe what these people just did.
        </p>
        <small>With the marked words in front, the original model calls this made-up tabloid text real. Without them, fake.</small>
      </div>
      <Film name={item.film[0]} title={item.title} caption={item.film[1]} />
    </>
  ),
  "threat-intelligence": () => (
    <div className="opener glass opener-number">
      <p aria-label="99.79%">
        <span>9</span><span className="r35">9</span><span className="r35">.</span>
        <span className="r70">7</span><span className="r70">9</span><span className="r100">%</span>
      </p>
      <small>Recorded accuracy, fading because it has not been verified.</small>
    </div>
  ),
  netsentinel: ({ item }) => (
    <div className="opener opener-shots">
      <Film name={item.film[0]} title={item.title} caption={item.film[1]} />
      {item.screens.map((shot) => <Shot key={shot[0]} item={shot} />)}
    </div>
  ),
};

export function SecurityWork() {
  return (
    <section id="work" className="band" aria-labelledby="work-title">
      <div className="band-head">
        <h2 id="work-title">More security work</h2>
        <p>An audit of my own model, a study of intrusion detection, and a platform for security analysts.</p>
      </div>
      {securityWork.map((item) => {
        const Opener = OPENERS[item.id];
        return (
          <article key={item.id} id={item.id} className="spread">
            <h3>{item.title}</h3>
            <Opener item={item} />
            <div className="spread-body glass">
              <div>
                <p className="result">{item.result}</p>
                <p>{item.summary}</p>
                <p className="links">
                  <a className="button" href={item.repo}>View code</a>
                  {item.demo && <a className="button is-quiet" href={item.demo.href}>{item.demo.label}</a>}
                </p>
              </div>
              <div>
                <Facts rows={item.facts.slice(0, 2)} />
                <details>
                  <summary>Method, evaluation and limitations</summary>
                  <Facts rows={item.facts.slice(2)} />
                </details>
              </div>
              <Flow steps={item.flow} />
            </div>
          </article>
        );
      })}
    </section>
  );
}

export function SmallerBuilds() {
  return (
    <section className="band" aria-labelledby="smaller-title">
      <div className="band-head">
        <h2 id="smaller-title">Smaller builds</h2>
        <p>Learning projects in machine learning and full-stack work.</p>
      </div>
      <ul className="builds glass">
        {smallerBuilds.map((item) => (
          <li key={item.title}>
            <Film name={item.film} title={item.title} />
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p className="build-links">
                <a href={item.demo} aria-label={`Live demo of ${item.title}`}>Live demo</a>
                <a href={item.repo} aria-label={`Code for ${item.title}`}>Code</a>
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="fine after">The demos run in your browser, so they are always on. They use the same trained models and rules as the projects. The handbook demo is the exception: it searches by words, and says so.</p>
    </section>
  );
}
