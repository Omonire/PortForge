import Link from "next/link";

const tickerItems = [
  "Verified Evidence",
  "Real Editable Code",
  "AI Agent Edits",
  "Isolated Builds",
  "No Fabricated Experience",
  "You Own The Files",
];

const steps = [
  {
    n: "01",
    title: "Connect GitHub",
    body: "Authorise PortForge to read your repositories. Public repos work instantly — a token unlocks the private ones you own.",
    meta: "No credit card",
  },
  {
    n: "02",
    title: "Evidence extraction",
    body: "READMEs, languages, releases and metadata become structured project profiles. Every claim keeps its source attached.",
    meta: "Every claim sourced",
  },
  {
    n: "03",
    title: "AI-generated portfolio",
    body: "An evidence-aware agent writes real files — not a locked template. Edit them in Monaco, or just describe the change.",
    meta: "Real HTML · CSS · JS",
  },
  {
    n: "04",
    title: "Build, preview, publish",
    body: "Every version is validated in an isolated worker. Preview instantly, publish when you're happy, roll back any time.",
    meta: "Sandboxed builds",
  },
];

const proof = [
  {
    tag: "Verified fact",
    title: "“42 GitHub stars”",
    body: "Traced to repo metadata — shown with its source, never invented.",
  },
  {
    tag: "Build log",
    title: "Build succeeded",
    body: "index.html · styles.css · script.js — validated in isolation before publish.",
  },
  {
    tag: "AI interpretation",
    title: "Stack inferred from README",
    body: "Labelled as inference, with confidence — never dressed up as a fact.",
  },
];

const features = [
  {
    n: "01",
    title: "Verified evidence",
    body: "Every factual claim traces to GitHub metadata, a README line, or a release tag — with the source on display.",
  },
  {
    n: "02",
    title: "Real editable code",
    body: "You get actual HTML, CSS and JavaScript files. Inspect them, edit them in Monaco, own them completely.",
  },
  {
    n: "03",
    title: "Natural-language edits",
    body: "“Make the projects section more detailed.” The agent edits the real files and rebuilds — you review every change.",
  },
  {
    n: "04",
    title: "Isolated builds",
    body: "Every version is validated in a sandboxed worker with logs, so what you preview is exactly what you publish.",
  },
];

function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V10M12 20V4M20 20v-7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
      </span>
      Port<span className="-ml-2 text-ice">Forge</span>
    </span>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-night font-sans text-white antialiased">
      {/* Top status bar */}
      <div className="bg-primary text-white">
        <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-5 py-2 text-center font-mono text-[11px] font-medium uppercase tracking-[0.18em] sm:text-xs">
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-success" aria-hidden="true" />
          Free beta · Evidence-backed portfolios · No credit card
        </p>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-night/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
          <Logo />
          <nav className="flex items-center gap-2 text-sm font-semibold sm:gap-3">
            <Link href="/login" className="rounded-full px-4 py-2 text-white/70 transition hover:bg-white/10 hover:text-white">Log in</Link>
            <Link href="/register" className="rounded-full bg-primary px-5 py-2 text-white shadow-sm transition hover:bg-deep">Get started</Link>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO — big type, straight to the point */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute -right-48 -top-48 h-[560px] w-[560px] rounded-full bg-primary/25 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-[360px] w-[360px] rounded-full bg-ice/10 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-14 lg:px-8 lg:pb-20 lg:pt-20">
            <p className="rise font-mono text-xs font-semibold uppercase tracking-[0.25em] text-ice">
              GitHub in · Portfolio out
            </p>
            <h1 className="rise rise-1 mt-5 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-[5.25rem]">
              Sharp code.
              <br />
              Clean proof.
            </h1>
            <p className="rise rise-2 mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
              PortForge reads your repositories, extracts verifiable engineering evidence, and generates a real,
              editable portfolio from it. No fabricated experience. No locked templates. Straight to the point.
            </p>
            <div className="rise rise-3 mt-9 flex flex-wrap items-center gap-3">
              <Link href="/register" className="rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-deep">Create your portfolio — free</Link>
              <Link href="#how" className="rounded-full border border-white/20 px-8 py-4 text-base font-bold text-white transition hover:border-ice hover:text-ice">See how it works</Link>
            </div>
            <ul className="rise rise-4 mt-9 flex flex-wrap gap-x-7 gap-y-2 text-sm font-medium text-white/55">
              <li className="flex items-center gap-1.5"><span className="text-success" aria-hidden="true">✓</span> Public repos in seconds</li>
              <li className="flex items-center gap-1.5"><span className="text-success" aria-hidden="true">✓</span> Every claim sourced</li>
              <li className="flex items-center gap-1.5"><span className="text-success" aria-hidden="true">✓</span> You own the code</li>
            </ul>

            {/* Spatial 3D video */}
            <div className="rise rise-4 relative mx-auto mt-14 max-w-5xl">
              <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/20 ring-1 ring-white/15">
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
              <div className="hero-float absolute -left-2 top-8 hidden rounded-2xl border border-white/15 bg-night2/95 px-4 py-3 shadow-xl backdrop-blur sm:block lg:-left-8">
                <p className="flex items-center gap-1.5 text-xs font-bold text-white"><span className="text-success" aria-hidden="true">✓</span> Verified fact</p>
                <p className="mt-0.5 text-xs text-white/60">“42 GitHub stars” — from repo metadata</p>
              </div>
              <div className="hero-float-late absolute -right-2 bottom-10 hidden rounded-2xl border border-white/15 bg-night2/95 px-4 py-3 shadow-xl backdrop-blur sm:block lg:-right-8">
                <p className="text-xs font-bold text-white">Build succeeded</p>
                <p className="mt-0.5 font-mono text-[11px] text-white/60">index.html · styles.css · script.js</p>
              </div>
            </div>
          </div>
        </section>

        {/* Ticker */}
        <div className="overflow-hidden border-y border-white/10 bg-night2 py-4" aria-hidden="true">
          <div className="marquee-track flex w-max items-center gap-8 pr-8">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span key={i} className="flex items-center gap-8 whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.2em] text-white/80">
                {item}
                <span className="text-primary">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* HOW IT WORKS — numbered, straight to the point */}
        <section id="how" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-ice">How it works</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">Straight to the point.</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-white/60">
            No fluff. Four steps — your repos read, your evidence verified, your portfolio built and shipped.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <article key={s.n} className="group rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-primary/50 hover:bg-white/[0.07]">
                <p className="font-mono text-sm font-bold text-ice">{s.n}</p>
                <h3 className="mt-4 text-xl font-extrabold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
                <p className="mt-5 border-t border-white/10 pt-4 font-mono text-[11px] font-medium uppercase tracking-widest text-white/45">{s.meta}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-white/50">
            Not sure where your repos stand?{" "}
            <Link href="/register" className="font-bold text-ice underline-offset-4 hover:underline">Connect GitHub and we’ll show you.</Link>
          </p>
        </section>

        {/* PROOF — not promises */}
        <section className="border-y border-white/10 bg-night2">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-ice">The evidence</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Proof, not promises.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/60">
              Most builders let you type anything. PortForge labels every claim by how it was sourced — so recruiters
              and clients can trust what they read.
            </p>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {proof.map((p) => (
                <article key={p.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-ice">
                    <span className="text-success" aria-hidden="true">✓</span> {p.tag}
                  </p>
                  <h3 className="mt-4 text-lg font-extrabold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* UNDER THE HOOD */}
        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-ice">Under the hood</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">Built different, on purpose.</h2>
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {features.map((f) => (
              <article key={f.n} className="group grid gap-2 py-7 transition sm:grid-cols-[72px_1fr_1.4fr] sm:gap-6">
                <p className="font-mono text-sm font-bold text-ice">{f.n}</p>
                <h3 className="text-xl font-extrabold text-white">{f.title}</h3>
                <p className="leading-relaxed text-white/60">{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-24">
          <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-16 text-center sm:px-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
            <p className="relative font-mono text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Your chair’s waiting</p>
            <h2 className="relative mx-auto mt-4 max-w-2xl text-4xl font-black tracking-tight text-white sm:text-5xl">Your next portfolio is already written.</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-white/80">
              It’s sitting in your repositories. Connect GitHub, review the evidence, and publish a portfolio that proves itself.
            </p>
            <Link href="/register" className="relative mt-9 inline-block rounded-full bg-white px-9 py-4 text-base font-bold text-deep shadow-lg transition hover:bg-sky">Create your portfolio — free</Link>
            <p className="relative mt-5 font-mono text-[11px] uppercase tracking-widest text-white/60">Free beta · No credit card · You own the code</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-white/50 lg:px-8">
          <Logo />
          <span>username.portforge.dev publishing arrives with domain + DNS configuration.</span>
        </div>
      </footer>
    </div>
  );
}
