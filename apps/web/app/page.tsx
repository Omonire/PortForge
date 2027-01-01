import Link from "next/link";
import type { ReactNode } from "react";

function Mark() {
  return <span className="brand-mark" aria-hidden="true">P</span>;
}

function Icon({ name }: { name: "home" | "users" | "briefcase" | "bell" | "search" | "arrow" | "github" | "check" | "spark" | "code" | "external" }) {
  const paths: Record<string, ReactNode> = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13 13 0 0 0-6.9 0C5.5 1.1 4.3 1.5 4.3 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 18.1V22" /></>,
    check: <><path d="m5 12 4 4L19 6" /></>,
    spark: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3zM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z" /></>,
    code: <><path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" /></>,
    external: <><path d="M14 3h7v7M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" /></>,
  };
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Avatar({ initials, tone = "blue" }: { initials: string; tone?: string }) {
  return <span className={`avatar avatar-${tone}`}>{initials}</span>;
}

export default function Home() {
  return (
    <main className="landing">
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand" aria-label="PortForge home"><Mark /><span>portforge</span></Link>
          <div className="top-search"><Icon name="search" /><span>Find projects, skills, and people</span><kbd>⌘ K</kbd></div>
          <nav className="top-links" aria-label="Main navigation">
            <Link href="#how"><Icon name="home" /><span>How it works</span></Link>
            <Link href="#proof"><Icon name="users" /><span>Why PortForge</span></Link>
            <Link href="/login" className="top-login">Sign in</Link>
            <Link href="/register" className="top-join">Join now</Link>
          </nav>
        </div>
      </header>

      <div className="page-shell">
        <section className="intro">
          <div className="intro-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> YOUR WORK. YOUR PROFESSIONAL STORY.</span>
            <h1>Your GitHub is the evidence.<br /><span>Your profile is the story.</span></h1>
            <p>PortForge turns the work you have actually shipped into a professional portfolio. Connect GitHub, review the evidence, and build a profile that gives your projects the context they deserve.</p>
            <div className="intro-actions">
              <Link href="/register" className="primary-button">Build your profile <Icon name="arrow" /></Link>
              <Link href="#how" className="text-button">See how it works</Link>
            </div>
            <div className="trust-line"><span><Icon name="check" /> Built from your real repositories</span><span><Icon name="check" /> You control every claim</span></div>
          </div>
          <div className="intro-note">
            <div className="note-top"><span className="note-icon"><Icon name="spark" /></span><span>THE PORTFORGE APPROACH</span></div>
            <p>Not another résumé template. A living professional profile, grounded in the work behind it.</p>
            <div className="note-bottom"><span className="note-line" /><span>Evidence first. Always.</span></div>
          </div>
        </section>

        <section className="workspace" aria-label="Illustrative PortForge profile preview">
          <aside className="left-rail">
            <div className="rail-card identity-card">
              <div className="cover-art"><span className="cover-orbit orbit-one" /><span className="cover-orbit orbit-two" /></div>
              <div className="identity-body">
                <Avatar initials="GO" tone="indigo" />
                <h2>Great Omonire</h2>
                <p>Software engineer · Full-stack & AI</p>
                <span className="location">Building useful things with code</span>
                <div className="identity-rule" />
                <div className="rail-stat"><span>Profile strength</span><strong>Evidence-backed</strong></div>
                <div className="strength-track"><span /></div>
                <Link href="/register" className="rail-link">Complete your profile <Icon name="arrow" /></Link>
              </div>
            </div>
            <div className="rail-card rail-shortcuts">
              <p className="rail-heading">YOUR WORKSPACE</p>
              <Link href="/register"><Icon name="github" /> Connect GitHub</Link>
              <Link href="#how"><Icon name="code" /> Project library</Link>
              <Link href="#proof"><Icon name="briefcase" /> Portfolio preview</Link>
            </div>
          </aside>

          <div className="feed-column">
            <article className="feed-card profile-card">
              <div className="card-heading"><div><span className="section-kicker">PROFILE PREVIEW</span><h2>A clearer picture of your work.</h2></div><span className="preview-label">ILLUSTRATIVE</span></div>
              <div className="profile-banner">
                <div className="banner-copy"><span>SOFTWARE ENGINEER</span><strong>Building at the intersection of<br />product, systems & AI.</strong></div>
                <div className="banner-symbol"><Mark /></div>
              </div>
              <div className="profile-details">
                <div className="profile-person"><Avatar initials="GO" tone="indigo" /><div><h3>Great Omonire</h3><p>Full-stack engineering · AI integrations · Open source</p><span>GitHub-connected profile <i /> Evidence linked</span></div></div>
                <Link href="/register" className="outline-button">Build yours</Link>
              </div>
              <div className="profile-tabs"><span className="active-tab">Overview</span><span>Projects</span><span>Experience</span><span>Skills</span></div>
            </article>

            <article className="feed-card">
              <div className="section-title-row"><div><span className="section-kicker">FEATURED PROJECT</span><h2>Show the work. Not just the title.</h2></div><span className="project-count">01 / 03</span></div>
              <div className="project-preview">
                <div className="project-icon"><Icon name="code" /></div>
                <div className="project-info"><div className="project-name">Collectly <span className="verified"><Icon name="check" /> SOURCE LINKED</span></div><p>Invoice follow-up and payment tracking, with AI-assisted customer communication.</p><div className="tag-row"><span>Next.js</span><span>TypeScript</span><span>AI</span><span>PostgreSQL</span></div></div>
                <span className="project-arrow"><Icon name="external" /></span>
              </div>
              <div className="project-evidence"><span><Icon name="github" /> Repository evidence</span><span>README · Languages · Commits</span></div>
            </article>

            <article className="feed-card evidence-card" id="proof">
              <div className="section-title-row"><div><span className="section-kicker">THE DIFFERENCE</span><h2>Every claim has a source.</h2></div><span className="evidence-shield"><Icon name="check" /></span></div>
              <p className="evidence-intro">PortForge separates verified repository facts from AI-generated interpretation. You review what appears on your profile before it goes public.</p>
              <div className="evidence-list">
                <div className="evidence-row"><span className="evidence-status"><Icon name="check" /></span><div><strong>Verified from source</strong><p>Detected in repository metadata or project files.</p></div><span className="evidence-pill">VERIFIED</span></div>
                <div className="evidence-row"><span className="evidence-status interpret"><Icon name="spark" /></span><div><strong>AI-assisted interpretation</strong><p>Suggested from context. Clearly labelled for your review.</p></div><span className="evidence-pill interpret-pill">REVIEW</span></div>
              </div>
            </article>
          </div>

          <aside className="right-rail">
            <div className="rail-card why-card"><span className="section-kicker">WHY PORTFORGE</span><h3>More signal.<br />Less self-promotion.</h3><p>Your repositories already contain a record of what you build. We help turn that record into a story people can understand.</p><Link href="#how" className="rail-link">Explore the process <Icon name="arrow" /></Link></div>
            <div className="rail-card steps-card" id="how"><span className="section-kicker">FOUR SIMPLE STEPS</span><ol><li><b>01</b><div><strong>Connect GitHub</strong><p>Choose the repositories you want to show.</p></div></li><li><b>02</b><div><strong>Review evidence</strong><p>See what your code can actually prove.</p></div></li><li><b>03</b><div><strong>Shape your profile</strong><p>Edit the story, projects, and presentation.</p></div></li><li><b>04</b><div><strong>Publish your portfolio</strong><p>Share a profile that is yours to own.</p></div></li></ol></div>
            <div className="rail-footer"><span>PORTFORGE</span><span>Built around your work.</span><span>© 2027 PortForge</span></div>
          </aside>
        </section>

        <section className="bottom-cta"><div><span className="section-kicker">YOUR NEXT STEP</span><h2>Make your work easier to understand.</h2><p>Start with the repositories you already have. Build a professional story from there.</p></div><Link href="/register" className="primary-button">Create your profile <Icon name="arrow" /></Link></section>
      </div>
    </main>
  );
}
