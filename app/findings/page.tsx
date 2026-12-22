import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Findings · Anish Adamane",
  description:
    "V10 benchmark verdict: GRPO training return rose while held-out eval falsified deployment improvement.",
};

const REPO = "https://github.com/GeniusPlums/role-drift-env";

export default function Findings() {
  return (
    <div className="shell">
      <header className="topbar reveal">
        <Link href="/" className="name">
          Anish Adamane
        </Link>
        <nav aria-label="Pages">
          <Link href="/">
            <span className="arrow">←</span> Home
          </Link>
        </nav>
      </header>

      <main className="col">
        <section className="page-head">
          <p className="eyebrow reveal d1">Role Drift Environment · V10 · June 2026</p>
          <h1 className="reveal d2">Findings</h1>
          <p className="reveal d3">
            Pre-registered evaluation results from the{" "}
            <a href={REPO}>Role Drift Environment</a>. Numbers trace to
            published artifacts, not headline claims.
          </p>
        </section>

        <section className="section">
          <div className="block">
            <h3>Train/eval disconnect</h3>
            <span className="meta">H1 falsified</span>
            <div className="prose">
              <p>
                GRPO on composable drift detectors optimized training return to
                a peak group-mean of <strong>+3.22</strong> (episode 98, V9
                run). Held-out in-domain eval on 10 scenarios × 5 seeds
                falsified the deployment hypothesis: trained checkpoint mean
                return <strong>−1.58</strong> [−1.84, −1.34] vs prompted
                baseline <strong>+0.19</strong> [−0.19, 0.55]; n=50 each.
                Confidence intervals do not overlap.
              </p>
              <p>
                Transfer eval on DearConnect scenarios (H2) also falsified:
                trained <strong>−0.82</strong> vs baseline{" "}
                <strong>+0.48</strong>. Reward-hacking probes falsified: trained
                policy scored below all four trivial policies on eval (best
                trivial: −0.07).
              </p>
            </div>
          </div>

          <div className="block">
            <h3>What this means</h3>
            <span className="meta">Interpretation</span>
            <div className="prose">
              <p>
                Detector calibration is necessary for learnable training signal
                (uncalibrated detectors produced negative learning slope). It is
                not sufficient for held-out improvement under this recipe:
                rollout length mismatch, distribution shift, and reward gaming
                are plausible contributors, not yet isolated.
              </p>
              <p>
                The environment and eval harness work as intended: they
                falsified a deployment win that training metrics alone would
                have suggested. That is the point of building measurement before
                scaling.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <p className="label">
            <b>·</b> Artifacts
          </p>
          <ul className="links">
            <li>
              <a href={REPO}>
                Repo <span className="arrow ne">↗</span>
              </a>
            </li>
            <li>
              <a href="https://huggingface.co/datasets/GeniusPlums/role-drift-eval-results">
                Eval results <span className="arrow ne">↗</span>
              </a>
            </li>
            <li>
              <a href="https://huggingface.co/GeniusPlums/role-drift-qwen-1-5b-grpo">
                Model <span className="arrow ne">↗</span>
              </a>
            </li>
            <li>
              <a href={`${REPO}/blob/master/BENCHMARK.md`}>
                BENCHMARK.md <span className="arrow ne">↗</span>
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer>
        <Link href="/">
          <span className="arrow">←</span> Back home
        </Link>
        <span>Bengaluru / Gurgaon, India</span>
      </footer>
    </div>
  );
}
