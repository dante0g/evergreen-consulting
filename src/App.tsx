import { useEffect, useRef } from "react";

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const FILM_IMAGES = Array.from({ length: 13 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return asset(`media/manos-agave/film/film-${n}.jpg`);
});

const PHOTOGRAPHER_SLOTS = 24;

const SERVICES = [
  {
    name: "Brand Strategy & AI Implementation",
    description:
      "Positioning, narrative systems, and practical AI workflows that keep brand work sharp and shippable.",
    primary: false,
  },
  {
    name: "Campaign Production (Evergreen Package)",
    description:
      "A one-stop shop for content built to last 6–12 months — high-quality execution from pre-pro through final delivery.",
    primary: true,
  },
  {
    name: "Event Photographer",
    description:
      "Documentary coverage with a calm, intentional eye — moments that hold up beyond the night itself.",
    primary: false,
  },
] as const;

function useReveal() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = root.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return rootRef;
}

export default function App() {
  const rootRef = useReveal();

  return (
    <div className="site" ref={rootRef}>
      <a className="skip" href="#work">
        Skip to work
      </a>

      <header className="hero">
        <div className="hero__media" aria-hidden="true">
          <img
            src={asset("media/manos-agave/film/film-05.jpg")}
            alt=""
            width={1600}
            height={1081}
          />
          <div className="hero__veil" />
        </div>
        <div className="hero__content">
          <div className="brand">
            <p className="brand__name">Dante Pasquini</p>
            <p className="brand__subtitle">Consulting</p>
          </div>
          <h1 className="hero__headline">Content built to last a season, not a week.</h1>
          <p className="hero__lede">
            Brand, campaign production, and photography — assembled with the right team and led end to end.
          </p>
          <div className="cta-row">
            <a className="cta" href="mailto:dante@just-visiting.com">
              Get in touch
            </a>
            <a className="cta cta--ghost" href="#manos-agave">
              View Manos Agave
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="section reveal" id="work" aria-labelledby="services-title">
          <p className="section__eyebrow">Services</p>
          <h2 className="section__title" id="services-title">
            Three ways to work together
          </h2>
          <p className="section__copy">
            Dante assembles the team, leads pre-production, stays through oversight and execution,
            then owns post approvals and final delivery.
          </p>
          <div className="services">
            {SERVICES.map((service, index) => (
              <article
                key={service.name}
                className={`service${service.primary ? " service--primary" : ""}`}
              >
                <span className="service__index">0{index + 1}</span>
                <div>
                  <h3 className="service__name">{service.name}</h3>
                  <p className="service__desc">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="showcase-band" id="manos-agave">
          <section className="section reveal" aria-labelledby="case-title">
            <p className="section__eyebrow">Campaign Production · Evergreen Package</p>
            <h2 className="section__title" id="case-title">
              Manos Agave
            </h2>
            <p className="section__copy">
              A full campaign production shaped for lasting brand use — film, short-form, photography,
              and identity work held in one continuous system.
            </p>
          </section>

          <figure className="reveal">
            <div className="video-stage">
              <video
                controls
                playsInline
                preload="metadata"
                poster={asset("media/manos-agave/film/film-09.jpg")}
              >
                <source src={asset("media/manos-agave/hero.mp4")} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <figcaption className="video-stage__caption">
              <span>Hero film · ~1 minute</span>
              <span>Full production</span>
            </figcaption>
          </figure>

          <section className="section reveal" aria-labelledby="reels-title">
            <p className="section__eyebrow">Short-form</p>
            <h2 className="section__title" id="reels-title">
              Three reels
            </h2>
            <p className="section__copy">
              Vertical cuts from the campaign. Assets pending — slots reserved below.
            </p>
            <div className="reel-grid">
              {[1, 2, 3].map((n) => (
                <div className="reel-slot" key={n} aria-label={`Reel ${n} placeholder`}>
                  <div>
                    <strong>Reel 0{n}</strong>
                    <span>Placeholder · awaiting file</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section reveal" aria-labelledby="photo-title">
            <p className="section__eyebrow">Still production</p>
            <h2 className="section__title" id="photo-title">
              Photographer gallery
            </h2>
            <div className="gallery-meta">
              <p className="section__copy" style={{ marginBottom: 0 }}>
                Reserved for the campaign photographer set — structure ready for 21–27 images.
              </p>
              <p>{PHOTOGRAPHER_SLOTS} slots reserved</p>
            </div>
            <div className="photo-grid" aria-label="Photographer gallery placeholders">
              {Array.from({ length: PHOTOGRAPHER_SLOTS }, (_, i) => (
                <div className="slot" key={i}>
                  {String(i + 1).padStart(2, "0")}
                </div>
              ))}
            </div>
          </section>

          <section className="section reveal" aria-labelledby="film-title">
            <p className="section__eyebrow">By Dante</p>
            <h2 className="section__title" id="film-title">
              Film photography
            </h2>
            <p className="section__copy">
              Analog frames from the Manos Agave production — field, process, and place.
            </p>
            <div className="photo-grid photo-grid--film">
              {FILM_IMAGES.map((src, index) => (
                <figure className="film-frame" key={src}>
                  <img
                    src={src}
                    alt={`Manos Agave 35mm film still ${index + 1}`}
                    loading="lazy"
                    width={1600}
                    height={1081}
                  />
                </figure>
              ))}
            </div>
          </section>

          <section className="section reveal" aria-labelledby="deck-title">
            <p className="section__eyebrow">Identity</p>
            <h2 className="section__title" id="deck-title">
              Brand guide & mockups
            </h2>
            <p className="section__copy">
              A ~12-page brand identity and mockups deck will live here once delivered.
            </p>
            <div className="deck" aria-label="Brand deck placeholder">
              <div className="deck__stack" aria-hidden="true">
                <div className="deck__page" />
                <div className="deck__page" />
                <div className="deck__page" />
                <div className="deck__page" />
              </div>
              <div className="deck__copy">
                <h3>Deck reserved</h3>
                <p>
                  Brand guide, applications, and campaign mockups — roughly twelve pages when the
                  package arrives.
                </p>
                <p className="deck__note">Placeholder · awaiting PDF / slides</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <p className="footer__brand">Dante Pasquini · Consulting</p>
          <p className="footer__meta">
            For short-term project pitches.{" "}
            <a href="mailto:dante@just-visiting.com">dante@just-visiting.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
