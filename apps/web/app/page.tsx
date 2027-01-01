import Link from "next/link";
import HeroStage from "../components/HeroStage";
import Reveal from "../components/Reveal";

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

const evidenceLog = [
  {
    source: "Repo metadata",
    claim: "“42 GitHub stars”",
    note: "Counted directly from the GitHub API at analysis time.",
    kind: "Verified fact",
    tone: "text-vcyan",
  },
  {
    source: "README line 14",
    claim: "“Built with TypeScript and React”",
    note: "Quoted verbatim from your README — open the source to check.",
    kind: "Verified fact",
    tone: "text-vcyan",
  },
  {
    source: "Release tag v2.1.0",
    claim: "“Latest release shipped”",
    note: "Anchored to a real release tag on the repository.",
    kind: "Verified fact",
    tone: "text-vcyan",
  },
  {
    source: "README inference",
    claim: "“Likely a CLI tool for developers”",
    note: "Inferred by the agent — labelled as inference, with confidence, never as fact.",
    kind: "AI interpretation",
    tone: "text-vgray",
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

function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 text-[17px] font-semibold tracking-tight ${light ? "text-white" : "text-black"}`}>
      <span className={`flex h-7 w-7 items-center justify-center rounded-md ${light ? "bg-white text-black" : "bg-black text-white"}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 L22 20 H2 Z" /></svg>
      </span>
      PortForge
    </span>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-base font-sans text-white antialiased">
      {/* Header — flat bar with hairline, Vercel-style */}
      <header className="sticky top-0 z-40 border-b border-vline bg-base/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-vgray md:flex" aria-label="Sections">
            <Link href="#how" className="transition hover:text-white">How it works</Link>
            <Link href="#evidence" className="transition hover:text-white">Evidence</Link>
            <Link href="#platform" className="transition hover:text-white">Platform</Link>
          </nav>
          <nav className="flex items-center gap-2 text-sm font-medium" aria-label="Account">
            <Link href="/login" className="rounded-md px-3.5 py-2 text-vgray transition hover:bg-panel2 hover:text-white">Log in</Link>
            <Link href="/register" className="rounded-md bg-white px-4 py-2 font-medium text-black transition hover:bg-vgray2">Get started</Link>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO — monochrome, blueprint grid, gradient wordmark */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="blueprint absolute inset-0" />
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-white/[0.07] blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 text-center lg:px-8 lg:pt-24">
            <p className="rise inline-flex items-center gap-2 rounded-full border border-vline bg-panel px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-vgray">
              <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-vcyan" aria-hidden="true" />
              PortForge 1.0 — now in free beta
            </p>
            <h1 className="rise rise-1 wordmark-gradient mx-auto mt-8 max-w-4xl text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.75rem]">
              Your GitHub work, deployed as proof.
            </h1>
            <p className="rise rise-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-vgray">
              PortForge reads your repositories, extracts verifiable evidence, and generates a real, editable
              portfolio — built, previewed, and published like production software.
            </p>
            <div className="rise rise-3 mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/register" className="rounded-md bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-vgray2">Start building — free</Link>
              <Link href="#how" className="rounded-md border border-vline px-6 py-3 text-[15px] font-medium text-white transition hover:border-vgray hover:bg-panel2">How it works</Link>
            </div>
            <ul className="rise rise-4 mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-vgray">
              <li className="flex items-center gap-1.5"><span className="text-vcyan" aria-hidden="true">✓</span> No credit card</li>
              <li className="flex items-center gap-1.5"><span className="text-vcyan" aria-hidden="true">✓</span> Public repos in seconds</li>
              <li className="flex items-center gap-1.5"><span className="text-vcyan" aria-hidden="true">✓</span> You own the code</li>
            </ul>

            <p className="mt-14 font-mono text-[11px] uppercase tracking-[0.25em] text-vgray/70">
              Move your cursor — the stage responds
            </p>
            <HeroStage />
          </div>
        </section>

        {/* HOW IT WORKS — hairline grid cells */}
        <section id="how" className="border-t border-vline">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-vgray">How it works</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">From repositories to production.</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-vgray">
                Four steps, one pipeline — your repos read, your evidence verified, your portfolio built and shipped.
              </p>
            </Reveal>
            <div className="mt-14 grid border border-vline sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 80} className={i > 0 ? "border-t border-vline sm:border-t-0 sm:border-l" : ""}>
                  <article className="group h-full bg-panel p-7 transition hover:bg-panel2">
                    <p className="font-mono text-sm text-vgray">{s.n}</p>
                    <h3 className="mt-5 text-lg font-semibold text-white">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-vgray">{s.body}</p>
                    <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-white/40">{s.meta}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="mt-10 text-center text-sm text-vgray">
                Not sure where your repos stand?{" "}
                <Link href="/register" className="font-medium text-white underline underline-offset-4 hover:text-vgray2">Connect GitHub and we’ll show you.</Link>
              </p>
            </Reveal>
          </div>
        </section>

        {/* EVIDENCE LOG — deployment-console table */}
        <section id="evidence" className="border-t border-vline bg-panel">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-vgray">Showing its work</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Proof, not promises.</h2>
                <p className="mt-4 max-w-md leading-relaxed text-vgray">
                  Most builders let you type anything. PortForge shows every decision it made — which claims are facts
                  pulled from your repos, and which are the agent’s interpretations. Nothing is dressed up as something
                  it isn’t.
                </p>
                <Link href="/register" className="mt-7 inline-block rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-vgray2">See your evidence log</Link>
              </Reveal>
              <Reveal delay={120}>
                <div className="overflow-hidden rounded-lg border border-vline bg-black">
                  <div className="flex items-center justify-between border-b border-vline px-5 py-3">
                    <span className="font-mono text-xs text-vgray">evidence.log</span>
                    <span className="flex items-center gap-2 font-mono text-[11px] text-vgray">
                      <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-vcyan" aria-hidden="true" />
                      4 claims · 3 verified · 1 inference
                    </span>
                  </div>
                  <ol className="divide-y divide-vline">
                    {evidenceLog.map((e) => (
                      <li key={e.claim} className="px-5 py-4 transition hover:bg-panel">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className={`font-mono text-[11px] font-medium uppercase tracking-widest ${e.tone}`}>{e.kind}</span>
                          <span className="font-mono text-[11px] text-vgray/70">{e.source}</span>
                        </div>
                        <p className="mt-1.5 text-[15px] font-medium text-white">{e.claim}</p>
                        <p className="mt-1 text-sm leading-relaxed text-vgray">{e.note}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* PLATFORM — spec-sheet rows */}
        <section id="platform" className="border-t border-vline">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-vgray">Platform</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">Engineered, not templated.</h2>
            </Reveal>
            <div className="mt-14 border-t border-vline">
              {features.map((f, i) => (
                <Reveal key={f.n} delay={i * 60}>
                  <article className="grid gap-2 border-b border-vline py-8 transition hover:bg-panel sm:grid-cols-[72px_1fr_1.4fr] sm:gap-6">
                    <p className="font-mono text-sm text-vgray">{f.n}</p>
                    <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                    <p className="leading-relaxed text-vgray">{f.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA — monochrome block */}
        <section className="border-t border-vline">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
            <Reveal>
              <div className="relative overflow-hidden rounded-xl border border-vline bg-panel px-6 py-16 text-center sm:px-12">
                <div aria-hidden="true" className="blueprint absolute inset-0 opacity-60" />
                <div className="relative">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-vgray">Ready when you are</p>
                  <h2 className="wordmark-gradient mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">Your next portfolio is already written.</h2>
                  <p className="mx-auto mt-4 max-w-xl text-vgray">
                    It’s sitting in your repositories. Connect GitHub, review the evidence, and deploy a portfolio that proves itself.
                  </p>
                  <Link href="/register" className="mt-9 inline-block rounded-md bg-white px-6 py-3 text-[15px] font-medium text-black transition hover:bg-vgray2">Create your portfolio — free</Link>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-vgray/70">Free beta · No credit card · You own the code</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-vline">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-vgray lg:px-8">
          <Logo />
          <span>username.portforge.dev publishing arrives with domain + DNS configuration.</span>
        </div>
      </footer>
    </div>
  );
}
