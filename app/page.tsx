import Link from "next/link";

const ESSAY = "https://anishadamane.substack.com/p/the-last-moats";

const illustration: { name: string; pos: 0 | 1 | 2 }[] = [
  { name: "Offering A", pos: 0 },
  { name: "Offering B", pos: 1 },
  { name: "Offering C", pos: 2 },
  { name: "Offering D", pos: 0 },
];

export default function Home() {
  return (
    <div className="shell">
      <header className="topbar reveal">
        <Link href="/" className="name">
          Anish Adamane
        </Link>
        <nav aria-label="Sections">
          <a href="#thesis">Thesis</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow reveal d1">
            Applied AI at Headout · Bengaluru / Gurgaon
          </p>
          <h1 className="reveal d2">
            I build pricing tools at Headout and write about what stays{" "}
            <em>defensible</em> when software is cheap.
          </h1>
          <p className="sub reveal d3">
            Full stack builder, coding since 2020. Before Headout I founded and
            ran Astrazen for four years, from June 2022 to June 2026, winning
            clients through cold outreach and building the software myself.
          </p>
          <div className="actions reveal d4">
            <a className="btn primary" href={ESSAY}>
              Read The Last Moats <span className="arrow ne">↗</span>
            </a>
            <a className="btn" href="#work">
              See the work <span className="arrow">↓</span>
            </a>
          </div>
        </section>

        <section className="section thesis" id="thesis">
          <p className="label">
            <b>01</b> Thesis
          </p>
          <blockquote>
            Anything copied over a weekend isn&apos;t a moat. Networks,
            factories, capital and <em>vetted supply</em>{" "}can&apos;t be.
          </blockquote>
          <p className="cite">The Last Moats · Substack · September 2026</p>
          <div className="argument">
            <p>
              AI is making software abundant, so what stays scarce? In the
              essay I argue that a marketplace&apos;s moat is a supply chain
              moat wearing a technology costume, and that AI is the icing, not
              the cake.
            </p>
            <p className="question">
              Strip away the AI. Strip away the code. What&apos;s left?
            </p>
            <a className="textlink" href={ESSAY}>
              Read the essay <span className="arrow ne">↗</span>
            </a>
          </div>
        </section>

        <section className="section" id="work">
          <p className="label">
            <b>02</b> Work
          </p>

          <article className="case">
            <div className="case-head">
              <h3>Headout</h3>
              <span className="meta">Applied AI team · 2026 to now</span>
            </div>
            <p className="lead">
              Headout wins when it&apos;s the cheapest option across thousands
              of SKUs. I build the tools that show where it is.
            </p>

            <figure
              className="figure"
              aria-label="Illustration of the pricing dashboard idea"
            >
              <div className="figure-rows">
                {illustration.map((o) => (
                  <div className="figure-row" key={o.name}>
                    <span>{o.name}</span>
                    <div className="track">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className={
                            i === o.pos ? (i === 0 ? "on win" : "on") : ""
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="figure-key">
                <span />
                <span className="keys">
                  <span>Cheaper</span>
                  <span>Parity</span>
                  <span>Behind</span>
                </span>
              </div>
              <figcaption className="figure-note">
                Illustration of the idea, not real data.
              </figcaption>
            </figure>

            <dl className="builds">
              <div className="build">
                <dt>Pricing and inventory dashboard</dt>
                <dd>
                  Shows growth managers, BDMs and ops managers, for every
                  offering, where Headout is cheaper, at parity or behind
                  competitors on price, and which offerings have more or less
                  inventory. It helps move revenue.
                </dd>
              </div>
              <div className="build">
                <dt>Pricing intelligence</dt>
                <dd>
                  A pipeline that recommends what each experience should cost,
                  based on what competitors charge.
                </dd>
              </div>
              <div className="build">
                <dt>Availability intelligence</dt>
                <dd>
                  A matching pipeline that tracks what competitors offer for
                  the same experiences.
                </dd>
              </div>
              <div className="build">
                <dt>Storefront</dt>
                <dd>
                  A company-wide catalogue of every AI tool, agent, skill and
                  MCP built inside Headout, with semantic search, an MCP server
                  and a scoping agent. I designed the approval and access rules
                  that get teams to register tools instead of building
                  duplicates.
                </dd>
              </div>
            </dl>
          </article>

          <article className="case">
            <div className="case-head">
              <h3>Astrazen</h3>
              <span className="meta">
                Founder and sole engineer · June 2022 to June 2026
              </span>
            </div>
            <p className="lead">
              I ran it end to end for four years: found clients, sold to them
              and built the software myself.
            </p>

            <ol className="timeline">
              <li>
                <span className="year">2022</span>
                <span className="what">
                  Bootstrapped tech services, then an AI consultancy for
                  mid-market firms
                </span>
              </li>
              <li>
                <span className="year">2024</span>
                <span className="what">
                  Bet that custom software would kill horizontal SaaS, and
                  became a house of SaaS
                </span>
              </li>
              <li className="end">
                <span className="year">2026</span>
                <span className="what">
                  Shut it down and joined Headout&apos;s Applied AI team
                </span>
              </li>
            </ol>

            <blockquote className="pull">
              I was right that custom software would grow, and wrong that
              companies would outsource it.
            </blockquote>

            <div className="stats">
              <div className="stat">
                <div className="num">₹23 → ₹4–5</div>
                <div className="cap">
                  Call cost per minute with the real-time voice-agent stack I
                  built
                </div>
              </div>
              <div className="stat">
                <div className="num">4 years</div>
                <div className="cap">
                  Clients won through cold outreach, including one of
                  Maharashtra&apos;s largest Asian Paints distributors and
                  Ceigall India
                </div>
              </div>
            </div>

            <div className="prose">
              <p>
                I built a CRM for the paint distributor, software for Ceigall
                India, a listed infrastructure company, and MVPs for startups.
                On the product side we built vertical products: a voice agent
                for real estate and a CRM for businesses.
              </p>
              <p>
                Companies that want custom software now build it themselves.
                Bigger ones hire in-house teams, and Headout&apos;s Applied AI
                team, which I joined, is one. Smaller businesses build their
                own with tools like Lovable. Our builds were also too custom to
                become products, and we had no repeatable way to reach
                customers. I chose not to stay a services shop.
              </p>
            </div>
            <p className="stack">
              Pipecat · Twilio SIP · Deepgram Nova-3 · Groq Llama 3.3 · Sarvam ·
              ElevenLabs · Python · Next.js
            </p>
          </article>
        </section>

        <section className="section">
          <p className="label">
            <b>03</b> Also built
          </p>
          <ul className="rows">
            <li className="row">
              <a href="https://babylonhire.com">
                <span className="row-title">
                  Babylon <span className="arrow ne">↗</span>
                </span>
                <span className="row-meta">AI hiring · core technology</span>
                <span className="row-desc">
                  The platform behind an AI hiring product: a recruiter
                  describes a role in plain language, and the system finds,
                  screens and assesses candidates.
                </span>
              </a>
            </li>
            <li className="row">
              <div>
                <span className="row-title">Role Drift Environment</span>
                <span className="row-meta">
                  OpenEnv hackathon finalist · 2026
                </span>
                <span className="row-desc">
                  Finalist at the Meta PyTorch OpenEnv Hackathon, top 800 of
                  31,000+ teams. An environment that measures drift in
                  production voice agents: termination loops, goal abandonment,
                  instruction violations and unprompted language switches. I
                  trained Qwen 2.5 with GRPO, and a pre-registered held-out eval
                  falsified the deployment win.
                </span>
                <span className="row-links">
                  <a href="https://github.com/GeniusPlums/role-drift-env">
                    GitHub <span className="arrow ne">↗</span>
                  </a>
                  <Link href="/findings">
                    Findings <span className="arrow">→</span>
                  </Link>
                </span>
              </div>
            </li>
            <li className="row">
              <a href="https://huggingface.co/spaces/GeniusPlums/scaler_submission">
                <span className="row-title">
                  LeadQualEnv <span className="arrow ne">↗</span>
                </span>
                <span className="row-meta">OpenEnv · Meta + Hugging Face</span>
                <span className="row-desc">
                  A reinforcement learning environment for real estate lead
                  qualification, built with Palak Dua. Three difficulty levels,
                  deterministic graders, and a two-layer simulator modeled on
                  real call transcripts.
                </span>
              </a>
            </li>
          </ul>
        </section>

        <section className="section">
          <p className="label">
            <b>04</b> Background
          </p>
          <ul className="cv">
            <li>
              <span className="when">2026 to now</span>
              <span className="what">
                Headout <span>· Applied AI team</span>
              </span>
            </li>
            <li>
              <span className="when">2023 to 2027</span>
              <span className="what">
                Masters&apos; Union{" "}
                <span>· Technology and Business Management</span>
              </span>
            </li>
            <li>
              <span className="when">2022 to 2026</span>
              <span className="what">
                Astrazen <span>· Founder and sole engineer</span>
              </span>
            </li>
            <li>
              <span className="when">Age 13</span>
              <span className="what">
                Built a food-serving robot{" "}
                <span>· covered by NDTV and The Hindu</span>
              </span>
            </li>
          </ul>
        </section>

        <section className="section contact" id="contact">
          <p className="label">
            <b>05</b> Contact
          </p>
          <h2>Get in touch.</h2>
          <a className="mail" href="mailto:anish.adamane@gmail.com">
            anish.adamane@gmail.com
          </a>
          <ul className="links">
            <li>
              <a href="https://www.linkedin.com/in/anishadamane/">
                LinkedIn <span className="arrow ne">↗</span>
              </a>
            </li>
            <li>
              <a href="https://anishadamane.substack.com">
                Substack <span className="arrow ne">↗</span>
              </a>
            </li>
            <li>
              <a href="https://github.com/GeniusPlums">
                GitHub <span className="arrow ne">↗</span>
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer>
        <span>Last updated December 2026</span>
        <span>Bengaluru / Gurgaon, India</span>
      </footer>
    </div>
  );
}
