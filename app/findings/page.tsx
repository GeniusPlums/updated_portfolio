import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Findings — Anish Adamane",
  description:
    "V10 benchmark verdict: GRPO training return rose while held-out eval falsified deployment improvement.",
};

export default function Findings() {
  return (
    <main>
      <header className="reveal">
        <h1>Findings</h1>
        <p className="lede">
          Pre-registered evaluation results from the{" "}
          <a href="https://github.com/GeniusPlums/OpenEnv-Finale">
            Role Drift Environment
          </a>
          . Numbers trace to published artifacts — not headline claims.
        </p>
      </header>

      <section className="reveal">
        <h2>V10 · June 2026</h2>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">Train/eval disconnect</span>
            <span className="entry-meta">H1 falsified</span>
          </div>
          <div className="entry-body">
            <p>
              GRPO on composable drift detectors optimized training return to a
              peak group-mean of <strong>+3.22</strong> (episode 98, V9 run).
              Held-out in-domain eval on 10 scenarios × 5 seeds falsified the
              deployment hypothesis: trained checkpoint mean return{" "}
              <strong>−1.58</strong> [−1.84, −1.34] vs prompted baseline{" "}
              <strong>+0.19</strong> [−0.19, 0.55]; n=50 each. Confidence
              intervals do not overlap.
            </p>
            <p>
              Transfer eval on DearConnect scenarios (H2) also falsified:
              trained <strong>−0.82</strong> vs baseline <strong>+0.48</strong>
              . Reward-hacking probes falsified: trained policy scored below all
              four trivial policies on eval (best trivial: −0.07).
            </p>
          </div>
        </article>

        <article className="entry">
          <div className="entry-header">
            <span className="entry-title">What this means</span>
            <span className="entry-meta">Interpretation</span>
          </div>
          <div className="entry-body">
            <p>
              Detector calibration is necessary for learnable training signal
              (uncalibrated detectors produced negative learning slope). It is
              not sufficient for held-out improvement under this recipe —
              rollout length mismatch, distribution shift, and reward gaming are
              plausible contributors, not yet isolated.
            </p>
            <p>
              The environment and eval harness work as intended: they falsified a
              deployment win that training metrics alone would have suggested.
              That is the point of building measurement before scaling.
            </p>
          </div>
        </article>
      </section>

      <section className="reveal">
        <h2>Artifacts</h2>
        <ul className="contact-list">
          <li>
            <span className="contact-label">repo</span>
            <a href="https://github.com/GeniusPlums/OpenEnv-Finale">
              github.com/GeniusPlums/OpenEnv-Finale
            </a>
          </li>
          <li>
            <span className="contact-label">eval</span>
            <a href="https://huggingface.co/datasets/GeniusPlums/role-drift-eval-results">
              huggingface.co/datasets/GeniusPlums/role-drift-eval-results
            </a>
          </li>
          <li>
            <span className="contact-label">model</span>
            <a href="https://huggingface.co/GeniusPlums/role-drift-qwen-1-5b-grpo">
              huggingface.co/GeniusPlums/role-drift-qwen-1-5b-grpo
            </a>
          </li>
          <li>
            <span className="contact-label">bench</span>
            <a href="https://github.com/GeniusPlums/OpenEnv-Finale/blob/master/BENCHMARK.md">
              BENCHMARK.md
            </a>
          </li>
        </ul>
      </section>

      <footer>
        <Link href="/">← back</Link>
      </footer>
    </main>
  );
}
