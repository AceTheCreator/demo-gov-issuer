import { Icon } from "@/app/icon-mask";
import IssueForm from "@/app/issue-form";

/** Controls from the design that this demo does not implement: shown, but not interactive. */
function Inert({ children }: { children: React.ReactNode }) {
  return (
    <span className="inert" title="Not available in this demo">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <div className="strip">
        <div className="wrap strip-inner">
          <p className="strip-note">
            <Icon name="info" size={18} />
            <span>
              Demonstration service — issues test identities for the EU Digital Identity Wallet only. Not valid as real
              identification.
            </span>
          </p>
          <div className="strip-tools">
            <Inert>
              <Icon name="text-size" size={18} /> Text size
            </Inert>
            <Inert>
              <Icon name="globe" size={18} /> Deutsch <span className="sep">|</span> <strong>English</strong>
            </Inert>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <div className="logo">
            {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
            <img src="/logo.svg" alt="" width={30} height={34} />
            <span className="logo-divider" aria-hidden="true" />
            <div>
              <p className="logo-name">Demo Government</p>
              <p className="logo-sub">Federal Test Identity Service</p>
            </div>
          </div>
          <nav className="service-nav" aria-label="Service">
            <Inert>
              <Icon name="accessibility" size={22} /> Accessibility
            </Inert>
            <Inert>
              <Icon name="easy-read" size={22} /> Easy Read
            </Inert>
            <Inert>
              <Icon name="sign-language" size={22} /> Sign language
            </Inert>
            <Inert>
              <Icon name="info" size={22} /> Help
            </Inert>
          </nav>
        </div>
      </header>
      <nav className="wrap breadcrumb" aria-label="Breadcrumb">
        <Inert>
          <span className="crumb-link">Home</span>
        </Inert>
        <Icon name="chevron-right" size={14} />
        <Inert>
          <span className="crumb-link">Services</span>
        </Inert>
        <Icon name="chevron-right" size={14} />
        <span aria-current="page">Test ID</span>
      </nav>
      <main className="wrap">
        <IssueForm />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-top">
            <div>
              <p className="footer-name">Demo Government</p>
              <p className="footer-text">
                Federal Test Identity Service — a demonstration issuer for the EU Digital Identity Wallet.
              </p>
            </div>
            <div className="footer-links">
              <Inert>Imprint</Inert>
              <Inert>Privacy</Inert>
              <Inert>Accessibility statement</Inert>
              <Inert>Contact</Inert>
            </div>
          </div>
          <p className="footer-fine">Test identities issued here are not valid for real use.</p>
        </div>
      </footer>
    </>
  );
}
