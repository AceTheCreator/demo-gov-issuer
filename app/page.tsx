import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Icon, type IconName } from "./icon-mask";

export const metadata: Metadata = {
  title: "Demo Government · EUDIPLO demo",
  description: "Demo: issues a test identity into the EU Digital Identity Wallet, standing in for a national authority.",
};

const steps: { icon: IconName; title: string; text: string }[] = [
  { icon: "user", title: "Fill in a test person", text: "“Fill Adult” or “Fill Minor” — every field stays editable." },
  { icon: "qr", title: "Issue to wallet", text: "A QR code, valid for 10 minutes, single use." },
  { icon: "wallet", title: "In your wallet", text: "Scan, accept — ready for every demo." },
];

/** Intro of the demo: what it shows, then on to the issuer. */
export default async function Intro() {
  await connection(); // read the URLs at request time, not at build time
  const hubUrl = process.env.DEMO_HUB_URL ?? "http://localhost:3003";
  const nextUrl = process.env.NEXT_DEMO_URL ?? "http://localhost:3001";

  return (
    <div className="welcome">
      <header className="wrap welcome-header">
        <div className="logo welcome-logo">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
          <img src="/logo.svg" alt="" width={46} height={54} />
          <span className="logo-divider" aria-hidden="true" />
          <div>
            <p className="logo-name">Demo Government</p>
            <p className="logo-sub">Federal Test Identity Service</p>
          </div>
        </div>
      </header>

      <main className="wrap welcome-main">
        <div className="welcome-copy">
          <p className="welcome-step">EUDIPLO demo 01 / 03 · The starting point</p>
          <h1>Demo Government</h1>
          <p className="welcome-lead">
            Issues a test identity into the EU Digital Identity Wallet, standing in for a national authority. Every
            other demo begins here.
          </p>
          <p className="welcome-note">
            <Icon name="info" size={18} />
            <span>A demonstration experience by Open Elements · Built on EUDIPLO · not a real government service</span>
          </p>
          <Link href="/issue" className="welcome-cta">
            Issue a test ID <span aria-hidden="true">→</span>
          </Link>
          <nav className="welcome-links" aria-label="Demos">
            <a href={hubUrl}>
              <span aria-hidden="true">←</span> Back to overview
            </a>
            <a href={nextUrl} className="welcome-end">
              Next: Neon Nights <span aria-hidden="true">→</span>
            </a>
          </nav>
        </div>

        <section className="welcome-steps" aria-labelledby="steps-title">
          <h2 id="steps-title">In three steps</h2>
          <ol>
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="welcome-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>
                    <Icon name={step.icon} size={20} /> {step.title}
                  </h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
