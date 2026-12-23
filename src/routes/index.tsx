import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Giddalur Tech Community — Learn, build, belong" },
      {
        name: "description",
        content:
          "A student-first AI and tech meetup taking shape in Giddalur, Andhra Pradesh. Meet peers, explore practical skills, and help grow a local community.",
      },
      { property: "og:title", content: "Giddalur Tech Community" },
      {
        property: "og:description",
        content:
          "A student-first AI and tech meetup taking shape in Giddalur, Andhra Pradesh.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const audience = [
  {
    number: "01",
    title: "Final-year students",
    copy: "Turn classroom learning into practical skills you can talk about, share, and keep building.",
    tag: "START HERE",
  },
  {
    number: "02",
    title: "Freshers",
    copy: "Find your peers, ask honest questions, and grow into your first tech role together.",
    tag: "GROW TOGETHER",
  },
  {
    number: "03",
    title: "Working tech folks",
    copy: "Share real-world perspective and help make room for the next wave in Giddalur.",
    tag: "BRING EXPERIENCE",
  },
];

const themes = [
  { number: "01", title: "AI, made practical", copy: "Explore where AI is useful, how people are using it, and what is worth learning next." },
  { number: "02", title: "The craft of building", copy: "Make space for software, product thinking, experiments, and the lessons between attempts." },
  { number: "03", title: "A career with direction", copy: "Compare notes on skills, first roles, and the small steps that make a path clearer." },
];

function InterestAction({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className={compact ? "interest-action interest-action--compact" : "interest-action"}
      href="#interest"
      aria-label="See how to join the interest list"
    >
      <span>{compact ? "Interest list" : "Join the interest list"}</span>
      <span className="action-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

function Index() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Giddalur Tech Community, home">
          <span className="wordmark-symbol" aria-hidden="true">G<span>.</span></span>
          <span className="wordmark-text">GIDDALUR<br />TECH COMMUNITY</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#why">Why &amp; who</a>
          <a href="#themes">What we’ll explore</a>
        </nav>
        <InterestAction compact />
      </header>

      <main id="top">
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-location"><span className="status-dot" /> GIDDALUR, ANDHRA PRADESH <span className="eyebrow-divider">/</span> INDIA</p>
            <p className="hero-kicker">A FIRST GATHERING FOR THE NEXT GENERATION OF TECH</p>
            <h1 id="hero-title">Build your next skill.<br /><span>Find your people.</span></h1>
            <p className="hero-description">A student-first meetup for final-years and freshers curious about AI, software, and where their skills can take them. Local by place. Open by nature.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#why">Explore the meetup <span aria-hidden="true">↓</span></a>
              <span className="hero-note"><span className="tiny-cross" aria-hidden="true">✳</span> For learners, makers & the curious</span>
            </div>
            <div className="hero-footnote"><span className="eyebrow">01 / THE BEGINNING</span><span className="hero-footnote-line" /><span className="eyebrow">GIDDALUR, INDIA</span></div>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-caption art-caption--top"><span>COMMUNITY / 001</span><span>AI × TECH</span></div>
            <div className="orbit orbit--one" />
            <div className="orbit orbit--two" />
            <div className="art-core"><span className="core-label">LOCAL<br />ENERGY</span><span className="core-star">✳</span></div>
            <div className="art-chip art-chip--ai">AI / IDEAS</div>
            <div className="art-chip art-chip--build">BUILD / SHARE</div>
            <div className="art-chip art-chip--learn">LEARN ↗</div>
            <div className="art-caption art-caption--bottom"><span>PEOPLE MAKE<br />THE NETWORK</span><span className="art-coordinate">15°21′N<br />79°05′E</span></div>
          </div>
          <a className="scroll-cue" href="#why" aria-label="Scroll to why we're gathering"><span className="scroll-cue-line" /> SCROLL TO EXPLORE</a>
        </section>

        <section className="ticker" aria-label="Community values">
          <div className="ticker-track" aria-hidden="true">
            <span>LEARN IN PUBLIC <i>✳</i></span><span>BUILD WITH OTHERS <i>✳</i></span><span>GROW RIGHT HERE <i>✳</i></span><span>LEARN IN PUBLIC <i>✳</i></span><span>BUILD WITH OTHERS <i>✳</i></span><span>GROW RIGHT HERE <i>✳</i></span>
          </div>
        </section>

        <section className="audience-section" id="why" aria-labelledby="why-title">
          <div className="section-wrap audience-inner">
            <div className="section-index section-index--light"><span>01</span><span className="index-rule" /><span>WHY GATHER &amp; WHO IT’S FOR</span></div>
            <div className="audience-heading">
              <div>
                <p className="eyebrow section-eyebrow">BIG IDEAS DON’T NEED A BIGGER POSTCODE</p>
                <h2 id="why-title">Same room.<br /><em>Same table.</em></h2>
              </div>
              <div className="why-who-aside">
                <p className="audience-intro">Giddalur’s learners, freshers, and working tech folks in one place—comparing notes, exploring AI and software, and taking the next step together.</p>
                <div className="why-stamp why-stamp--light" aria-hidden="true"><span>GID</span><span className="stamp-star">✳</span><span>BUILDING<br />TOGETHER</span></div>
              </div>
            </div>
            <div className="audience-grid">
              {audience.map((person) => (
                <article className="audience-card" key={person.number}>
                  <div className="card-meta"><span>{person.number}</span><span className="card-corner" aria-hidden="true">↗</span></div>
                  <h3>{person.title}</h3>
                  <p>{person.copy}</p>
                  <span className="card-tag">{person.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="themes-section section-wrap" id="themes" aria-labelledby="themes-title">
          <div className="section-index"><span>02</span><span className="index-rule" /><span>IDEAS TO BRING</span></div>
          <div className="themes-heading"><div><p className="eyebrow section-eyebrow">NOT A LECTURE. A STARTING POINT.</p><h2 id="themes-title">Curiosity is<br />the <em>agenda.</em></h2></div><p className="themes-intro">No fixed programme to promise just yet. These are the kinds of questions and conversations we want to make room for.</p></div>
          <div className="themes-list">
            {themes.map((theme) => (
              <article className="theme-row" key={theme.number}>
                <span className="theme-number">{theme.number}</span>
                <h3>{theme.title}</h3>
                <p>{theme.copy}</p>
                <span className="theme-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="future-section" aria-labelledby="future-title">
          <div className="future-pattern" aria-hidden="true"><span className="pattern-label">A COMMUNITY<br />IN THE MAKING</span><span className="pattern-orbit" /></div>
          <div className="future-copy"><p className="eyebrow">03 / AFTER THE FIRST HELLO</p><h2 id="future-title">One meetup.<br /><em>More possibilities.</em></h2><p>The first gathering is just a beginning. We hope it grows into a place to share progress, trade ideas, find collaborators, and keep learning together—right here in Giddalur.</p><a className="text-link" href="#interest">Be part of what grows <span aria-hidden="true">↗</span></a></div>
        </section>

        <section className="interest-section section-wrap" id="interest" aria-labelledby="interest-title">
          <div className="interest-card">
            <div className="interest-mark" aria-hidden="true">✳</div>
            <p className="eyebrow">THE FIRST MEETUP STARTS WITH YOU</p>
            <h2 id="interest-title">Make room for<br /><em>what’s next.</em></h2>
            <p className="interest-copy">We’re putting together the interest list for our first student-focused meetup in Giddalur.</p>
            <button className="button button-pending" type="button" disabled>Google Form link coming soon <span aria-hidden="true">↗</span></button>
            <p className="interest-note">Date, venue, and the sign-up form will be shared once confirmed. Joining the interest list won’t reserve a seat.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-wordmark" href="#top">GIDDALUR / TECH COMMUNITY</a>
        <span>AN OPEN INVITATION TO BUILD TOGETHER.</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}