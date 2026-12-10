import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PiArrowLeft, PiArrowRight, PiEnvelopeSimple, PiLinkedinLogo } from 'react-icons/pi';
import { references } from '../data/references';

// One quote at a time. The slides are stacked in a single grid cell, so the box
// keeps the height of the longest quote and the page doesn't jump.
function ReferenceSlider() {
  const [active, setActive] = useState(0);
  const count = references.length;
  const go = (i) => setActive((i + count) % count);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
  };

  return (
    <div className="ref-slider" role="group" aria-roledescription="carousel" aria-label="References" onKeyDown={onKey}>
      <ul className="ref-slides" aria-live="polite">
          {references.map((r, i) => (
            <li
              key={r.name}
              className={`ref-row tilt${i === active ? ' active' : ''}`}
              data-tilt="2"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
            >
              <div className="ref-person">
                <span className="ref-avatar" aria-hidden="true">
                  {r.name.split(' ').map((w) => w[0]).join('')}
                </span>
                <h2 className="ref-name">{r.name}</h2>
                <p className="ref-role">{r.role}</p>
                <p className="ref-org">{r.org}</p>
                {r.relationship && <p className="ref-rel">{r.relationship}</p>}
                <div className="ref-links">
                  {r.email && (
                    <a href={`mailto:${r.email}`} className="ref-icon" aria-label={`Email ${r.name}`}>
                      <PiEnvelopeSimple aria-hidden="true" />
                    </a>
                  )}
                  {r.linkedin && (
                    <a href={r.linkedin} target="_blank" rel="noreferrer" className="ref-icon" aria-label={`${r.name} on LinkedIn`}>
                      <PiLinkedinLogo aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
              {r.quote && (
                <blockquote className="ref-quote">
                  <span className="ref-mark" aria-hidden="true">&ldquo;</span>
                  {r.quote}
                </blockquote>
              )}
            </li>
          ))}
      </ul>

      {count > 1 && (
        <div className="ref-nav">
          <button type="button" className="filter" onClick={() => go(active - 1)}>
            <PiArrowLeft aria-hidden="true" /> Previous
          </button>
          <div className="ref-dots">
            {references.map((r, i) => (
              <button
                key={r.name}
                type="button"
                className={`ref-dot${i === active ? ' active' : ''}`}
                aria-label={`Show reference from ${r.name}`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button type="button" className="filter" onClick={() => go(active + 1)}>
            Next <PiArrowRight aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

const References = () => (
  <section id="references" className="section page">
    <div className="container reveal">
      <h1 className="page-title">What my clients say</h1>
      <p className="page-intro">
        People who have worked with me and can speak to my work.
        {references.length === 0 &&
          ' Referee details are available on request, so please get in touch.'}
      </p>

      {references.length > 0 && (
        <ReferenceSlider />
      )}

      {references.length > 0 && (
        <div className="ref-note">
          <p>Referees are happy to speak with employers on request.</p>
          <Link to="/contact" className="btn primary">
            Request a reference
          </Link>
        </div>
      )}
    </div>
  </section>
);

export default References;
