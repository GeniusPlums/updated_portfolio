export default function Home() {
  return (
    <main>
      <header className="reveal">
        <h1>Anish Adamane</h1>
        <p className="lede">
          Founder of <a href="https://astrazen.co">Astrazen</a>, building AI voice
          agents for sales conversations that take seven minutes, not thirty
          seconds. Currently a student at Masters Union.
        </p>
      </header>

      <section className="now reveal">
        <h2>Now</h2>
        <p>
          Iterating on Astrazen&apos;s voice infrastructure — Pipecat orchestration
          on Twilio SIP, Deepgram for speech, Groq for inference, with a
          switchable TTS layer for Indian and global voices. Targeting a
          &#8377;7-9 per-minute cost ceiling without making the agent sound like
          one.
        </p>
      </section>

      <section className="reveal">
        <h2>Selected Work</h2>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Astrazen</span>
            <span className="entry-meta">2024 — present</span>
          </div>
          <div className="entry-body">
            <p>
              AI voice agents for high-intent follow-ups in real estate, premium
              SaaS, education, and D2C — categories where users hesitate,
              questions shift mid-call, and trust takes time. Started as
              WhatsApp automation, dropped after the META licensing reality.
              Pivoted to tech services, then to voice AI after a real estate
              client conversation made it clear which problem was worth solving.
            </p>
            <p>
              Iterated through three voice stacks (Vapi → LiveKit → Pipecat)
              before settling on the current architecture, choosing for cost,
              latency, and how natural the agent sounds in Hindi and Hinglish.
            </p>
          </div>
          <div className="stack">
            Stack:{" "}
            <span>
              Pipecat · Twilio SIP · Deepgram Nova-3 · Groq Llama 3.3 · Sarvam /
              ElevenLabs Flash · Python · Next.js
            </span>
          </div>
          <a className="entry-link" href="https://astrazen.co">
            astrazen.co →
          </a>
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

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">HENNGE recursion challenge</span>
            <span className="entry-meta">2026</span>
          </div>
          <div className="entry-body">
            <p>
              Solved the backend recursion challenge in pure recursive Python —
              no <code className="inline-code">for</code> or{" "}
              <code className="inline-code">while</code> loops, no comprehensions.
              Implemented RFC 6238 TOTP with HMAC-SHA-512 from spec for the
              submission auth, verified against the published test vectors before
              sending.
            </p>
          </div>
          <div className="stack">
            Stack:{" "}
            <span>
              Python 3.13 stdlib · HMAC-SHA-512 · HTTP Basic Auth · urllib
            </span>
          </div>
          <a
            className="entry-link"
            href="https://gist.github.com/GeniusPlums/164b022d0f3b55d8e4f2c7bb8001ef23"
          >
            gist.github.com/GeniusPlums →
          </a>
        </article>
      </section>

      <section className="reveal">
        <h2>Background</h2>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Founder · Astrazen</span>
            <span className="entry-meta">2024 — present</span>
          </div>
          <div className="entry-body">
            Customer discovery, product, and full technical build. Voice
            infrastructure, agent design, and the full platform around it —
            campaign management, CRM-lite, transcript review, integrations.
          </div>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Independent tech services</span>
            <span className="entry-meta">2022 — 2024</span>
          </div>
          <div className="entry-body">
            Two-year run as an independent operator through college. Clients
            included Asian Paints and Ceigall Industries. Web and automation
            projects. Pivoted to product after customer pull made it clear voice
            agents were the next thing to build.
          </div>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Masters Union</span>
            <span className="entry-meta">Current</span>
          </div>
          <div className="entry-body">
            Student. Building Astrazen alongside coursework.
          </div>
        </article>
      </section>

      <section className="reveal">
        <h2>Contact</h2>
        <ul className="contact-list">
          <li>
            <span className="contact-label">email</span>
            <a href="mailto:anish.adamane@mastersunion.org">
              anish.adamane@mastersunion.org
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

      <footer>Last updated April 2026 · Bengaluru / Gurgaon, India</footer>
    </main>
  );
}
