import Link from "next/link";

const steps = [
  { n: "01", title: "Connect GitHub", body: "Authorise PortForge to read your repositories. Public-repo mode works instantly; a token unlocks private repos you own." },
  { n: "02", title: "Evidence extraction", body: "READMEs, languages, releases and metadata are analysed into structured project profiles. Every claim keeps its source." },
  { n: "03", title: "AI-generated portfolio", body: "An evidence-aware agent generates real, editable source files — not a locked template. Edit with Monaco or natural language." },
  { n: "04", title: "Build, preview, publish", body: "Isolated builds validate every version. Preview instantly and publish when you're happy. Roll back any time." },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <span className="text-lg font-bold tracking-tight text-ink">Port<span className="text-primary">Forge</span></span>
          <nav className="flex items-center gap-3 text-sm font-medium">
            <Link href="/login" className="text-muted hover:text-deep">Log in</Link>
            <Link href="/register" className="rounded-lg bg-primary px-4 py-2 text-white hover:bg-deep">Start free beta</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <section className="py-16 text-center sm:py-24">
          <p className="mb-4 inline-block rounded-full bg-sky px-3 py-1 text-xs font-semibold text-deep">FREE BETA · EVIDENCE-BACKED PORTFOLIOS</p>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight text-ink sm:text-6xl">
            Your GitHub work, forged into a portfolio that proves itself.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            PortForge examines your repositories, extracts verifiable engineering evidence, and generates a real,
            editable portfolio website from it. No fabricated experience. No locked templates.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-deep">Create your portfolio</Link>
            <Link href="/login" className="rounded-lg border border-line bg-white px-6 py-3 font-semibold text-ink hover:border-primary">Log in</Link>
          </div>
        </section>

        <section className="grid gap-4 pb-20 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <article key={s.n} className="rounded-2xl border border-line bg-white p-6">
              <p className="font-mono text-sm font-bold text-primary">{s.n}</p>
              <h2 className="mt-2 text-lg font-semibold text-ink">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </article>
          ))}
        </section>

        <section className="mb-20 rounded-2xl border border-line bg-white p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-ink">Built on evidence, not exaggeration</h2>
          <div className="mt-4 grid gap-6 text-sm leading-relaxed text-muted sm:grid-cols-3">
            <p><strong className="text-ink">Verified facts</strong> trace to GitHub metadata, READMEs and releases — each claim shows its source.</p>
            <p><strong className="text-ink">AI interpretations</strong> are labelled as such and never presented as verified facts.</p>
            <p><strong className="text-ink">You stay in control</strong> — review project profiles, edit generated code, restore previous versions.</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-white py-8 text-center text-sm text-muted">
        PortForge beta · username.portforge.dev publishing arrives with domain + DNS configuration.
      </footer>
    </div>
  );
}
