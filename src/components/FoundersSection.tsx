import React from "react";

export default function FoundersSection() {
  return (
    <section id="team" className="team-wrap" data-section="04">
      <span id="founders" style={{ position: "relative", top: "-100px", visibility: "hidden" }} />
      <div className="team-head reveal">
        <h2 className="serif">
          Long-term
          <br />
          thinkers.
        </h2>
        <p>
          The fund is led by investors who combine fundamental research with the perspective to remain independent when markets
          become distracted.
        </p>
      </div>
      <div className="people">
        <article className="person reveal">
          <div className="portrait">
            <img src="/assets/founders/jay-ostwal-transparent.png" alt="Jay Ostwal - Fund Leadership" width="320" height="380" loading="lazy" />
          </div>
          <span className="eyebrow">Fund leadership</span>
          <h3>Jay Ostwal</h3>
          <p>Focused on identifying overlooked small- and mid-cap businesses where quality, opportunity and valuation come together.</p>
          <a
            href="https://www.linkedin.com/in/jay-ostwal-44b1551b9/"
            target="_blank"
            rel="noopener noreferrer"
            className="founder-linkedin"
            aria-label="View Jay Ostwal on LinkedIn"
          >
            <img src="/assets/linkedin-logo.png" alt="" role="presentation" className="founder-linkedin-img" />
          </a>
        </article>
        <article className="person reveal">
          <div className="portrait">
            <img src="/assets/founders/hemant-ostwal-transparent.png" alt="Hemant Ostwal - Fund Leadership" width="334" height="386" loading="lazy" />
          </div>
          <span className="eyebrow">Fund leadership</span>
          <h3>Hemant Ostwal</h3>
          <p>
            Bringing a disciplined approach to research, risk and portfolio construction, with a shared belief in long-term value creation.
          </p>
          <a
            href="https://www.linkedin.com/in/hemant-ostwal-48982331/"
            target="_blank"
            rel="noopener noreferrer"
            className="founder-linkedin"
            aria-label="View Hemant Ostwal on LinkedIn"
          >
            <img src="/assets/linkedin-logo.png" alt="" role="presentation" className="founder-linkedin-img" />
          </a>
        </article>
      </div>
    </section>
  );
}
