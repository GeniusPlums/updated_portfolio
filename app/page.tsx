import Link from "next/link";

export default function Home() {
  return (
    <main>
      <header className="reveal">
        <h1>Anish Adamane</h1>
        <p className="lede">
          Full stack builder on Headout&apos;s Applied AI team, building pricing
          intelligence and AI-native internal tools. I founded and ran Astrazen
          for four years. I&apos;ve been coding since 2020, and I write about what
          stays defensible when software is cheap.
        </p>
      </header>

      <section className="now reveal">
        <h2>Now</h2>
        <p>
          Building the data pipelines and tools behind Headout&apos;s pricing
          decisions: where we&apos;re cheaper, at parity or behind competitors
          across thousands of SKUs, and what each experience should cost.
        </p>
      </section>

      <section className="finding reveal">
        <h2>Writing</h2>
        <p>
          <a href="https://anishadamane.substack.com/p/the-last-moats">
            The Last Moats
          </a>{" "}
          (Substack, September 2026). AI is making software abundant, so what
          stays scarce? Anything that can be copied over a weekend isn&apos;t a
          moat. Networks, factories, capital and vetted supply can&apos;t be. A
          marketplace&apos;s moat is a supply chain moat wearing a technology
          costume.
        </p>
        <a className="entry-link" href="https://anishadamane.substack.com">
          anishadamane.substack.com →
        </a>
      </section>

      <section className="reveal">
        <h2>Selected Work</h2>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">
              Pricing and inventory intelligence
            </span>
            <span className="entry-meta">Headout · Applied AI · 2026</span>
          </div>
          <div className="entry-body">
            <p>
              Headout wins when it&apos;s the cheapest option across thousands of
              SKUs. I built a pricing and inventory dashboard that shows growth
              managers, BDMs and ops managers, for every offering, where Headout
              is cheaper, at parity or behind competitors on price, and which
              offerings have more or less inventory. It helps move revenue.
            </p>
            <p>
              I also built two pipelines: pricing intelligence, which recommends
              what each experience should cost based on what competitors charge,
              and availability intelligence, which tracks what competitors offer
              for the same experiences.
            </p>
            <p>
              And I own Storefront, a company-wide catalogue of every AI tool,
              agent, skill and MCP built inside Headout, with semantic search, an
              MCP server and a scoping agent. I designed the approval and access
              rules that get teams to register tools instead of building
              duplicates.
            </p>
          </div>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Astrazen</span>
            <span className="entry-meta">June 2022 to June 2026</span>
          </div>
          <div className="entry-body">
            <p>
              I started Astrazen in 2022 as a bootstrapped tech services business
              and grew it into an AI consultancy that audited mid-market
              manufacturers and service firms and automated their workflows. I
              won clients through cold outreach, including one of
              Maharashtra&apos;s largest Asian Paints distributors (I built their
              CRM) and Ceigall India, a listed infrastructure company, and built
              MVPs for startups.
            </p>
            <p>
              In 2024 I bet that custom software would kill horizontal SaaS, and
              turned Astrazen into a house of SaaS building vertical products: a
              voice agent for real estate and a CRM for businesses. I built the
              voice stack myself and cut call cost from about &#8377;23 to
              &#8377;4&#8211;5 a minute.
            </p>
            <p>
              I was right that custom software would grow, and wrong that
              companies would outsource it. Bigger companies now hire in-house
              teams (Headout&apos;s Applied AI team, which I joined, is one), and
              smaller businesses build their own with tools like Lovable. Our
              builds were also too custom to become products, and we had no
              repeatable way to reach customers. I chose not to stay a services
              shop and shut it down.
            </p>
          </div>
          <div className="stack">
            Stack:{" "}
            <span>
              Pipecat · Twilio SIP · Deepgram Nova-3 · Groq Llama 3.3 · Sarvam /
              ElevenLabs Flash · Python · Next.js
            </span>
          </div>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Babylon</span>
            <span className="entry-meta">AI hiring · core technology</span>
          </div>
          <div className="entry-body">
            <p>
              I built the platform behind Babylon, an AI hiring product: a
              recruiter describes a role in plain language, and the system finds,
              screens and assesses candidates.
            </p>
          </div>
          <a className="entry-link" href="https://babylonhire.com">
            babylonhire.com →
          </a>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Role Drift Environment</span>
            <span className="entry-meta">
              OpenEnv · hackathon finalist · 2026
            </span>
          </div>
          <div className="entry-body">
            <p>
              Built for the Meta PyTorch OpenEnv Hackathon, where I was a
              finalist (top 800 of 31,000+ teams). An OpenEnv-compatible
              environment for measuring conversational agent drift in deployable
              voice agents: termination loops, goal abandonment, instruction
              violations, unprompted language switches. Four failure modes from
              production transcripts, turned into composable programmatic
              detectors.
            </p>
            <p>
              Pre-registered held-out eval with bootstrap confidence intervals,
              GRPO training recipe against a frozen adversarial customer
              simulator, and published eval artifacts on Hugging Face. The V10
              benchmark falsified the deployment win: training return rose while
              held-out performance fell.
            </p>
          </div>
          <div className="stack">
            Stack:{" "}
            <span>
              Python · OpenEnv · Qwen 2.5 · GRPO (TRL) · vLLM · Hugging Face
            </span>
          </div>
          <a
            className="entry-link"
            href="https://github.com/GeniusPlums/role-drift-env"
          >
            github.com/GeniusPlums/role-drift-env →
          </a>
          <br />
          <Link className="entry-link" href="/findings">
            findings →
          </Link>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">LeadQualEnv</span>
            <span className="entry-meta">OpenEnv · Meta + Hugging Face</span>
          </div>
          <div className="entry-body">
            <p>
              Text-based reinforcement learning environment for real estate lead
              qualification, built for Meta and Hugging Face&apos;s OpenEnv
              competition with Palak Dua. Three difficulty levels, deterministic
              graders, and Pydantic-modeled observation, action, and reward
              structures.
            </p>
            <p>
              Two-layer simulator: a deterministic rule engine, with an isolated
              LLM paraphrase layer on top. Profile signals (problem clarity,
              red-flag language, scope instability) modeled from real call
              transcripts.
            </p>
          </div>
          <div className="stack">
            Stack:{" "}
            <span>
              Python · Pydantic · OpenAI / Anthropic APIs · Hugging Face Spaces
            </span>
          </div>
          <a
            className="entry-link"
            href="https://huggingface.co/spaces/GeniusPlums/scaler_submission"
          >
            huggingface.co/spaces/GeniusPlums/scaler_submission →
          </a>
        </article>
      </section>

      <section className="reveal">
        <h2>Background</h2>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Applied AI team · Headout</span>
            <span className="entry-meta">2026 to present</span>
          </div>
          <div className="entry-body">
            Pricing and availability intelligence, the pricing and inventory
            dashboard, and Storefront.
          </div>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">
              Founder and sole engineer · Astrazen
            </span>
            <span className="entry-meta">2022 to 2026</span>
          </div>
          <div className="entry-body">
            Ran it end to end for four years: found clients through cold
            outreach, sold to them, and built the software myself.
          </div>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Masters&apos; Union</span>
            <span className="entry-meta">2023 to 2027</span>
          </div>
          <div className="entry-body">
            Undergraduate, Technology and Business Management.
          </div>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Food-serving robot</span>
            <span className="entry-meta">Age 13</span>
          </div>
          <div className="entry-body">
            Built a food-serving robot at 13, covered by NDTV and The Hindu.
          </div>
        </article>
      </section>

      <section className="reveal">
        <h2>Contact</h2>
        <ul className="contact-list">
          <li>
            <span className="contact-label">email</span>
            <a href="mailto:anish.adamane@gmail.com">anish.adamane@gmail.com</a>
          </li>
          <li>
            <span className="contact-label">substack</span>
            <a href="https://anishadamane.substack.com">
              anishadamane.substack.com
            </a>
          </li>
          <li>
            <span className="contact-label">github</span>
            <a href="https://github.com/GeniusPlums">github.com/GeniusPlums</a>
          </li>
          <li>
            <span className="contact-label">linkedin</span>
            <a href="https://www.linkedin.com/in/anishadamane/">
              linkedin.com/in/anishadamane
            </a>
          </li>
        </ul>
      </section>

      <footer>Last updated December 2026 · Bengaluru / Gurgaon, India</footer>
    </main>
  );
}
