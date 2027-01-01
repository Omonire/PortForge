import Link from "next/link";

const steps = [
  { n: "01", title: "Connect GitHub", body: "Authorise PortForge to read your repositories. Public-repo mode works instantly; a token unlocks private repos you own." },
  { n: "02", title: "Evidence extraction", body: "READMEs, languages, releases and metadata are analysed into structured project profiles. Every claim keeps its source." },
  { n: "03", title: "AI-generated portfolio", body: "An evidence-aware agent generates real, editable source files — not a locked template. Edit with Monaco or natural language." },
  { n: "04", title: "Build, preview, publish", body: "Isolated builds validate every version. Preview instantly and publish when you're happy. Roll back any time." },
];

const features = [
  { title: "Verified evidence", body: "Every factual claim traces to GitHub metadata, a README line, or a release tag — with the source shown." },
  { title: "Real editable code", body: "You get actual HTML, CSS and JavaScript files. Inspect them, edit them in Monaco, own them completely." },
  { title: "Natural-language edits", body: "“Make the projects section more detailed.” The agent edits the real files and rebuilds — you review every change." },
  { title: "Isolated builds", body: "Every version is validated in a sandboxed worker with logs, so what you preview is exactly what you publish." },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
          <span className="flex items-center gap-2 text-lg font-bold tracking-tight text-ink">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V10M12 20V4M20 20v-7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"/></svg>
            </span>
            Port<span className="text-primary">Forge</span>
          </span>
          <nav className="flex items-center gap-2 text-sm font-medium sm:gap-3">
            <Link href="/login" className="rounded-full px-4 py-2 text-muted transition hover:bg-canvas hover:text-ink">Log in</Link>
            <Link href="/register" className="rounded-full bg-primary px-5 py-2 font-semibold text-white shadow-sm transition hover:bg-deep">Get started</Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero — LinkedIn-style: headline left, 3D visual right */}
        <section className="relative overflow-hidden bg-canvas">
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-sky blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 lg:grid-cols-2 lg:gap-6 lg:px-8 lg:pb-24 lg:pt-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-deep shadow-sm">
                <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
                Free beta · Evidence-backed portfolios
              </p>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
                Your GitHub work, forged into a portfolio that{" "}
                <span className="text-primary">proves itself.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
                PortForge examines your repositories, extracts verifiable engineering evidence, and generates a real,
                editable portfolio website from it. No fabricated experience. No locked templates.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/register" className="rounded-full bg-primary px-7 py-3.5 font-semibold text-white shadow-md shadow-primary/20 transition hover:bg-deep">Create your portfolio — free</Link>
                <Link href="/login" className="rounded-full border border-line bg-white px-7 py-3.5 font-semibold text-ink transition hover:border-primary hover:text-deep">Log in</Link>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted">
                <li className="flex items-center gap-1.5"><span className="text-success" aria-hidden="true">✓</span> No credit card</li>
                <li className="flex items-center gap-1.5"><span className="text-success" aria-hidden="true">✓</span> Public repos in seconds</li>
                <li className="flex items-center gap-1.5"><span className="text-success" aria-hidden="true">✓</span> You own the code</li>
              </ul>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/10 ring-1 ring-line">
                <video
                  className="aspect-[16/9] h-auto w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/hero-poster.jpg"
                  aria-label="3D animation of a developer beside a floating portfolio website with code and verified-evidence cards"
                >
                  <source src="/hero-3d.webm" type="video/webm" />
                  <source src="/hero-3d.mp4" type="video/mp4" />
                </video>
              </div>
              {/* Floating proof cards over the illustration */}
              <div className="hero-float absolute -left-2 top-8 hidden rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:block lg:-left-6">
                <p className="flex items-center gap-1.5 text-xs font-bold text-ink"><span className="text-success" aria-hidden="true">✓</span> Verified fact</p>
                <p className="mt-0.5 text-xs text-muted">“42 GitHub stars” — from repo metadata</p>
              </div>
              <div className="hero-float-late absolute -right-2 bottom-10 hidden rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:block lg:-right-4">
                <p className="text-xs font-bold text-ink">Build succeeded</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">index.html · styles.css · script.js</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-primary">How it works</p>
          <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">From repositories to a published portfolio in four steps</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <article key={s.n} className="group rounded-3xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                <p className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky font-mono text-sm font-bold text-deep">{s.n}</p>
                <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Evidence band */}
        <section className="bg-ink">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-sky">Built on evidence</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Not exaggeration. Proof.</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-white/70">
                Most portfolio builders let you type anything. PortForge reads your actual repositories first — then
                labels every claim by how it was sourced, so recruiters and clients can trust what they read.
              </p>
              <Link href="/register" className="mt-7 inline-block rounded-full bg-primary px-7 py-3.5 font-semibold text-white transition hover:bg-deep">Start with your GitHub</Link>
            </div>
            <div className="space-y-3">
              {features.slice(0, 2).map((f) => (
                <article key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h3 className="font-bold text-white">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">{f.body}</p>
                </article>
              ))}
              <article className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="font-bold text-white">AI interpretations, labelled</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  When the agent infers a stack from your README, it says so — with a confidence level. Inferences are never dressed up as facts.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-primary">Under the hood</p>
          <h2 className="mt-3 text-center text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">A real engineering workspace, not a template toy</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {features.map((f) => (
              <article key={f.title} className="rounded-3xl border border-line bg-canvas p-7">
                <h3 className="text-lg font-bold text-ink">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
          <div className="rounded-[2rem] bg-primary px-6 py-14 text-center sm:px-12">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Your next portfolio is already written — in your repositories.</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">Connect GitHub, review the evidence PortForge extracts, and publish a portfolio that proves itself.</p>
            <Link href="/register" className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 font-semibold text-deep shadow-lg transition hover:bg-sky">Create your portfolio — free</Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-7 text-sm text-muted lg:px-8">
          <span className="font-bold text-ink">Port<span className="text-primary">Forge</span> <span className="font-normal text-muted">· beta</span></span>
          <span>username.portforge.dev publishing arrives with domain + DNS configuration.</span>
        </div>
      </footer>
    </div>
  );
}
