import IssueForm from "./issue-form";

export default function Home() {
  return (
    <>
      <header className="gov">
        <div className="inner">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
          <img src="/logo.svg" alt="" width={44} height={44} />
          <div>
            <h1>Demo Government · Digital ID Office</h1>
            <p>Issue a test personal identity document (PID) into your EUDI wallet</p>
          </div>
        </div>
      </header>
      <main>
        <p className="notice">
          Demo only. These are <strong>not</strong> real identity documents: they use the type{" "}
          <code>urn:demo:pid:1</code> and are trusted only by the demo trust list.
        </p>
        <IssueForm />
      </main>
    </>
  );
}
