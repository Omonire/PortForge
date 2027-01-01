import Link from "next/link";
import HeroStage from "../components/HeroStage";
import Reveal from "../components/Reveal";

/**
 * PortForge landing — the fusion edition.
 * Five SaaS languages, one product:
 *  - Google: airy spacing, clarity, friendly pill CTAs, honest microcopy
 *  - Microsoft Edge: aurora gradients, Fluent glass, flowing light
 *  - Vercel: hairline structure, mono labels, deployment-console discipline
 *  - GitHub: dark code surfaces, contribution-green signals, mono provenance
 *  - Supabase: emerald data layer, table-editor honesty, realtime feel
 */

const dna = [
  {
    brand: "Google",
    gives: "Clarity",
    body: "Generous whitespace, one idea per screen, copy that respects you. Nothing to decode — you just get it.",
    chip: "bg-white/[0.06] text-white border-white/15",
    dot: "bg-gblue",
  },
  {
    brand: "Microsoft Edge",
    gives: "Flow",
    body: "Aurora light moving behind glass. The page feels alive and premium — motion with a purpose, never noise.",
    chip: "bg-edgeblue/15 text-edgeblue border-edgeblue/30",
    dot: "bg-edgeteal",
  },
  {
    brand: "Vercel",
    gives: "Structure",
    body: "Hairlines, mono labels, deployment discipline. Every section is engineered like a release — precise, quiet, confident.",
    chip: "bg-white/[0.06] text-white border-white/15",
    dot: "bg-white",
  },
  {
    brand: "GitHub",
    gives: "Craft",
    body: "Dark code surfaces, contribution-green proof, provenance on every claim. Built by developers, for developers.",
    chip: "bg-ghgreen/10 text-ghgreen border-ghgreen/30",
    dot: "bg-ghgreen",
  },
  {
    brand: "Supabase",
    gives: "Truth",
    body: "An emerald data layer under everything. Rows you can inspect, sources you can open, status you can trust.",
    chip: "bg-semerald/10 text-semerald border-semerald/30",
    dot: "bg-semerald",
  },
];

const steps = [
  {
    n: "01",
    title: "Connect GitHub",
    body: "Authorise PortForge to read your repositories. Public repos work instantly — a token unlocks the private ones you own.",
    meta: "github.com · OAuth ready",
  },
  {
    n: "02",
    title: "Evidence extraction",
    body: "READMEs, languages, releases and metadata become structured project profiles. Every claim keeps its source attached.",
    meta: "every claim sourced",
  },
  {
    n: "03",
    title: "AI-generated portfolio",
    body: "An evidence-aware agent writes real files — not a locked template. Edit them in Monaco, or just describe the change.",
    meta: "real HTML · CSS · JS",
  },
  {
    n: "04",
    title: "Build, preview, publish",
    body: "Every version is validated in an isolated worker. Preview instantly, publish when you're happy, roll back any time.",
    meta: "sandboxed builds",
  },
];

const evidenceRows = [
  { kind: "VERIFIED_FACT", claim: "42 GitHub stars", source: "repos API · /Omonire/PortForge", confidence: "100%", tone: "text-semerald border-semerald/40 bg-semerald/10" },
  { kind: "VERIFIED_FACT", claim: "Built with TypeScript and React", source: "README.md · line 14", confidence: "100%", tone: "text-semerald border-semerald/40 bg-semerald/10" },
  { kind: "VERIFIED_FACT", claim: "Latest release shipped", source: "release tag v2.1.0", confidence: "100%", tone: "text-semerald border-semerald/40 bg-semerald/10" },
  { kind: "AI_INTERPRETATION", claim: "Likely a CLI tool for developers", source: "README inference", confidence: "68%", tone: "text-ghamber border-ghamber/40 bg-ghamber/10" },
];

function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight text-white">
      <span className="fusion-bar flex h-7 w-7 items-center justify-center rounded-lg shadow-lg shadow-edgeblue/30">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M12 3 L22 20 H2 Z" /></svg>
      </span>
      PortForge
    </span>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-sbase font-sans text-white antialiased">
      {/* Floating glass header — Edge material, Vercel hairline */}
      <header className="sticky top-4 z-40 mx-auto mt-4 w-[min(72rem,calc(100%-2rem))] rounded-2xl border border-white/10 bg-black/45 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <div className="flex items-center justify-between px-5 py-3">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm text-white/60 lg:flex" aria-label="Sections">
            <Link href="#dna" className="transition hover:text-white">The fusion</Link>
            <Link href="#how" className="transition hover:text-white">How it works</Link>
            <Link href="#evidence" className="transition hover:text-white">Evidence</Link>
            <Link href="#platform" className="transition hover:text-white">Platform</Link>
          </nav>
          <nav className="flex items-center gap-2 text-sm font-medium" aria-label="Account">
            <Link href="/login" className="rounded-full px-4 py-2 text-white/70 transition hover:bg-white/10 hover:text-white">Log in</Link>
            <Link href="/register" className="shine fusion-bar rounded-full px-5 py-2.5 font-semibold text-white shadow-lg shadow-edgeteal/25 transition hover:brightness-110">Get started</Link>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO — Edge aurora + Google air + fusion type */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="blueprint absolute inset-0 opacity-70" />
          <div aria-hidden="true" className="aurora-blob absolute -left-40 top-10 h-[480px] w-[640px] rounded-full bg-edgeblue/25 blur-[120px]" />
          <div aria-hidden="true" className="aurora-blob-late absolute -right-32 top-64 h-[420px] w-[560px] rounded-full bg-edgeteal/20 blur-[120px]" />
          <div aria-hidden="true" className="absolute left-1/2 top-[540px] h-[360px] w-[700px] -translate-x-1/2 rounded-full bg-edgeviolet/15 blur-[130px]" />

          <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-20 text-center lg:px-8 lg:pt-28">
            <p className="rise glass-soft inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium text-white/80">
              <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-semerald" aria-hidden="true" />
              PortForge 1.0 — free beta, no credit card
            </p>

            <h1 className="rise rise-1 mx-auto mt-9 max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.9rem]">
              Your GitHub work,
              <br />
              <span className="fusion-gradient">deployed as proof.</span>
            </h1>

            <p className="rise rise-2 mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/60">
              PortForge reads your repositories, extracts verifiable evidence, and generates a real, editable
              portfolio — built, previewed, and published like production software.
            </p>

            <div className="rise rise-3 mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link href="/register" className="shine fusion-bar rounded-full px-8 py-3.5 text-[15px] font-semibold text-white shadow-xl shadow-edgeblue/30 transition hover:brightness-110">Start building — free</Link>
              <Link href="#how" className="glass rounded-full px-8 py-3.5 text-[15px] font-medium text-white transition hover:bg-white/10">How it works</Link>
            </div>

            <ul className="rise rise-4 mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-white/55">
              <li className="flex items-center gap-1.5"><span className="font-semibold text-semerald" aria-hidden="true">✓</span> No credit card</li>
              <li className="flex items-center gap-1.5"><span className="font-semibold text-semerald" aria-hidden="true">✓</span> Public repos in seconds</li>
              <li className="flex items-center gap-1.5"><span className="font-semibold text-semerald" aria-hidden="true">✓</span> You own the code</li>
            </ul>

            <p className="mt-16 font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
              Move your cursor — the stage responds
            </p>
            <HeroStage />
          </div>
        </section>

        {/* THE FUSION — five SaaS languages, one product */}
        <section id="dna" className="relative border-t border-white/[0.07]">
          <div aria-hidden="true" className="absolute right-0 top-0 h-[320px] w-[480px] rounded-full bg-semerald/[0.07] blur-[110px]" />
          <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
            <Reveal>
              <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                <span className="fusion-bar h-px w-10" aria-hidden="true" /> The fusion
              </p>
              <h2 className="mt-5 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Five products you love.
                <br />
                <span className="fusion-gradient">One feeling.</span>
              </h2>
              <p className="mt-5 max-w-2xl leading-relaxed text-white/55">
                We didn&apos;t pick a side. PortForge takes the best surface language from each product you already
                trust — and fuses them into a single, coherent experience.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {dna.slice(0, 3).map((d, i) => (
                <Reveal key={d.brand} delay={i * 90}>
                  <article className="glass-soft group h-full rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08]">
                    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${d.chip}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${d.dot}`} aria-hidden="true" />
                      {d.brand} → {d.gives}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold">{d.gives}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/55">{d.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {dna.slice(3).map((d, i) => (
                <Reveal key={d.brand} delay={i * 90}>
                  <article className="glass-soft group h-full rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08]">
                    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${d.chip}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${d.dot}`} aria-hidden="true" />
                      {d.brand} → {d.gives}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold">{d.gives}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/55">{d.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS — GitHub-dark workflow panel */}
        <section id="how" className="relative border-t border-white/[0.07]">
          <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
            <Reveal>
              <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                <span className="fusion-bar h-px w-10" aria-hidden="true" /> How it works
              </p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">From repositories to production.</h2>
              <p className="mt-5 max-w-xl leading-relaxed text-white/55">
                Four steps, one pipeline — your repos read, your evidence verified, your portfolio built and shipped.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="gh-code mt-14 overflow-hidden rounded-3xl border border-ghborder shadow-2xl shadow-black/60">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ghborder bg-ghpanel px-5 py-3">
                  <span className="flex items-center gap-2.5">
                    <span className="flex gap-1.5" aria-hidden="true">
                      <span className="h-3 w-3 rounded-full bg-[#FF5F57]" /><span className="h-3 w-3 rounded-full bg-[#FEBC2E]" /><span className="h-3 w-3 rounded-full bg-[#28C840]" />
                    </span>
                    <span className="font-mono text-[13px] text-ghmute">portforge / workflow · build-and-publish.yml</span>
                  </span>
                  <span className="flex items-center gap-2 rounded-full border border-ghgreen/40 bg-ghgreen/10 px-3 py-1 font-mono text-[11px] font-medium text-ghgreen">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ghgreen" aria-hidden="true" /> All checks passed
                  </span>
                </div>

                <div className="grid lg:grid-cols-[1.15fr_1fr]">
                  {/* Steps as a run list */}
                  <ol className="divide-y divide-ghborder/70">
                    {steps.map((s) => (
                      <li key={s.n} className="group flex gap-4 px-6 py-5 transition hover:bg-ghpanel">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ghgreen/50 bg-ghgreen/10 font-mono text-[11px] font-semibold text-ghgreen" aria-hidden="true">✓</span>
                        <div>
                          <h3 className="font-semibold text-white">{s.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-ghmute">{s.body}</p>
                          <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-ghmute/70">{s.meta}</p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  {/* Generated code, syntax-highlighted GitHub-style */}
                  <div className="border-t border-ghborder/70 bg-black/30 lg:border-l lg:border-t-0">
                    <p className="border-b border-ghborder/70 px-6 py-3 font-mono text-[11px] uppercase tracking-widest text-ghmute">Generated · index.html</p>
                    <pre className="overflow-x-auto px-6 py-5 font-mono text-[13px] leading-6" aria-label="Example generated portfolio code">
                      <code>
                        <span className="tok-dim">{"<!-- generated by PortForge agent -->"}</span>{"\n"}
                        <span className="tok-kw">{"<!DOCTYPE"}</span> <span className="tok-tag">html</span>{"\n"}
                        <span className="tok-tag">{"<section"}</span> <span className="tok-attr">id</span>=<span className="tok-str">"projects"</span><span className="tok-tag">{">"}</span>{"\n"}
                        {"  "}<span className="tok-tag">{"<h2>"}</span><span className="text-white">{"My work, with proof"}</span><span className="tok-tag">{"</h2>"}</span>{"\n"}
                        {"  "}<span className="tok-tag">{"<p"}</span> <span className="tok-attr">data-source</span>=<span className="tok-str">"README.md:14"</span><span className="tok-tag">{">"}</span>{"\n"}
                        {"    "}<span className="text-white">Built with TypeScript and React</span>{"\n"}
                        {"  "}<span className="tok-tag">{"</p>"}</span>{"\n"}
                        {"  "}<span className="tok-tag">{"<a"}</span> <span className="tok-attr">href</span>=<span className="tok-str">"/repos/PortForge"</span><span className="tok-tag">{">"}</span><span className="text-white">View source</span><span className="tok-tag">{"</a>"}</span>{"\n"}
                        <span className="tok-tag">{"</section>"}</span>
                      </code>
                    </pre>
                    <div className="border-t border-ghborder/70 px-6 py-4">
                      <p className="flex items-center gap-2 font-mono text-xs text-ghmute">
                        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ghgreen" aria-hidden="true" />
                        build <span className="text-ghgreen">succeeded</span> · 3 files · isolated worker
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* EVIDENCE — Supabase table-editor honesty */}
        <section id="evidence" className="relative overflow-hidden border-t border-white/[0.07]">
          <div aria-hidden="true" className="absolute -left-32 bottom-0 h-[360px] w-[520px] rounded-full bg-semerald/[0.08] blur-[120px]" />
          <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
            <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.3fr]">
              <Reveal>
                <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                  <span className="fusion-bar h-px w-10" aria-hidden="true" /> Showing its work
                </p>
                <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">Proof, not promises.</h2>
                <p className="mt-5 max-w-md leading-relaxed text-white/55">
                  Most builders let you type anything. PortForge shows every decision it made — which claims are facts
                  pulled from your repos, and which are the agent&apos;s interpretations. Nothing is dressed up as something
                  it isn&apos;t.
                </p>
                <Link href="/register" className="mt-8 inline-block rounded-full bg-semerald px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-semerald/25 transition hover:brightness-110">See your evidence log</Link>
              </Reveal>

              <Reveal delay={120}>
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0A0F0D] shadow-2xl shadow-black/60">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-6 py-4">
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-semerald/15" aria-hidden="true">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="#3ECF8E"><path d="M12 3 L22 20 H2 Z" /></svg>
                      </span>
                      <span className="font-mono text-[13px] text-white/80">public.evidence</span>
                    </span>
                    <span className="flex items-center gap-2 font-mono text-[11px] text-white/45">
                      <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-semerald" aria-hidden="true" />
                      4 rows · 3 verified · 1 inference
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-white/[0.08] font-mono text-[11px] uppercase tracking-widest text-white/40">
                          <th className="px-6 py-3 font-medium">Kind</th>
                          <th className="px-6 py-3 font-medium">Claim</th>
                          <th className="px-6 py-3 font-medium">Source</th>
                          <th className="px-6 py-3 text-right font-medium">Confidence</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06]">
                        {evidenceRows.map((r) => (
                          <tr key={r.claim} className="transition hover:bg-white/[0.03]">
                            <td className="px-6 py-4">
                              <span className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide ${r.tone}`}>{r.kind}</span>
                            </td>
                            <td className="px-6 py-4 font-medium text-white/90">“{r.claim}”</td>
                            <td className="px-6 py-4 font-mono text-xs text-white/50">{r.source}</td>
                            <td className="px-6 py-4 text-right font-mono text-xs font-semibold text-semerald">{r.confidence}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="border-t border-white/[0.08] px-6 py-3.5 font-mono text-[11px] text-white/40">
                    select * from evidence where project_id = you order by confidence desc;
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* PLATFORM — glass bento */}
        <section id="platform" className="relative border-t border-white/[0.07]">
          <div aria-hidden="true" className="absolute left-1/3 top-24 h-[380px] w-[620px] rounded-full bg-edgeblue/[0.08] blur-[130px]" />
          <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
            <Reveal>
              <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                <span className="fusion-bar h-px w-10" aria-hidden="true" /> Platform
              </p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">Engineered, not templated.</h2>
            </Reveal>

            <div className="mt-14 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="glass-soft group h-full rounded-3xl p-8 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08] md:col-span-2">
                  <p className="font-mono text-xs uppercase tracking-widest text-semerald">01 · Verified evidence</p>
                  <h3 className="mt-4 font-display text-2xl font-semibold">Every claim traces to a source.</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-white/55">
                    GitHub metadata, a README line, a release tag — with the source on display next to the claim.
                    If PortForge can&apos;t verify it, it says so. That honesty is the product.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
                    <span className="rounded-full border border-semerald/40 bg-semerald/10 px-3 py-1 text-semerald">source: README.md:14</span>
                    <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-white/70">confidence 100%</span>
                    <span className="rounded-full border border-ghamber/40 bg-ghamber/10 px-3 py-1 text-ghamber">inference · labelled</span>
                  </div>
                </article>
              </Reveal>
              <Reveal delay={90}>
                <article className="glass-soft group h-full rounded-3xl p-8 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08]">
                  <p className="font-mono text-xs uppercase tracking-widest text-ghblue">02 · Real editable code</p>
                  <h3 className="mt-4 font-display text-2xl font-semibold">Files you own.</h3>
                  <p className="mt-3 leading-relaxed text-white/55">
                    Actual HTML, CSS and JavaScript. Inspect them, edit them in Monaco, take them anywhere.
                  </p>
                  <p className="mt-6 font-mono text-xs leading-6 text-white/45">
                    <span className="tok-tag">index.html</span> · <span className="tok-attr">styles.css</span> · <span className="tok-str">script.js</span>
                  </p>
                </article>
              </Reveal>
              <Reveal delay={60}>
                <article className="glass-soft group h-full rounded-3xl p-8 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08]">
                  <p className="font-mono text-xs uppercase tracking-widest text-edgeteal">03 · Natural-language edits</p>
                  <h3 className="mt-4 font-display text-2xl font-semibold">Just describe it.</h3>
                  <p className="mt-3 leading-relaxed text-white/55">
                    “Make the projects section more detailed.” The agent edits the real files and rebuilds — you review every change.
                  </p>
                </article>
              </Reveal>
              <Reveal delay={150}>
                <article className="glass-soft group h-full rounded-3xl p-8 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08] md:col-span-2">
                  <p className="font-mono text-xs uppercase tracking-widest text-edgeviolet">04 · Isolated builds</p>
                  <h3 className="mt-4 font-display text-2xl font-semibold">What you preview is what you publish.</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-white/55">
                    Every version is validated in a sandboxed worker with full logs — generated code never runs inside
                    the API server. Publish when you&apos;re happy, roll back any time.
                  </p>
                  <p className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs text-white/45">
                    <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-ghgreen" aria-hidden="true" />
                    worker: isolated · env: scrubbed · logs: attached
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        {/* FINAL CTA — aurora glass finale */}
        <section className="relative overflow-hidden border-t border-white/[0.07]">
          <div aria-hidden="true" className="aurora-blob absolute -left-24 bottom-0 h-[340px] w-[520px] rounded-full bg-edgeblue/20 blur-[120px]" />
          <div aria-hidden="true" className="aurora-blob-late absolute -right-24 top-10 h-[320px] w-[480px] rounded-full bg-semerald/15 blur-[120px]" />
          <div className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
            <Reveal>
              <div className="glass fusion-ring relative overflow-hidden rounded-[2rem] px-6 py-20 text-center sm:px-12">
                <div aria-hidden="true" className="blueprint absolute inset-0 opacity-50" />
                <div className="relative">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">Ready when you are</p>
                  <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
                    Your next portfolio is <span className="fusion-gradient">already written.</span>
                  </h2>
                  <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/60">
                    It&apos;s sitting in your repositories. Connect GitHub, review the evidence, and deploy a portfolio that proves itself.
                  </p>
                  <Link href="/register" className="shine fusion-bar mt-10 inline-block rounded-full px-9 py-4 text-[15px] font-semibold text-white shadow-2xl shadow-edgeteal/30 transition hover:brightness-110">Create your portfolio — free</Link>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-white/40">Free beta · No credit card · You own the code</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-white/45 lg:px-8">
          <Logo />
          <span>username.portforge.dev publishing arrives with domain + DNS configuration.</span>
        </div>
      </footer>
    </div>
  );
}
