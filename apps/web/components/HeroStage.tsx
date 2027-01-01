"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * Spatial hero stage — fusion edition.
 * True Z-axis depth with damped-spring pointer tilt. Floating layers are
 * glass (Edge/Fluent material) carrying GitHub-dark and Supabase-emerald
 * signals: verified facts, build status, provenance.
 */
export default function HeroStage() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    const watermark = watermarkRef.current;
    if (!scene || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    let targetX = 5;
    let targetY = -7;
    let currentX = 5;
    let currentY = -7;
    let raf = 0;

    const loop = () => {
      currentX += (targetX - currentX) * 0.07;
      currentY += (targetY - currentY) * 0.07;
      stage.style.transform = `rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;
      if (watermark) {
        const drift = window.scrollY * 0.18;
        watermark.style.transform = `translate3d(0, ${drift.toFixed(1)}px, -140px)`;
      }
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      if (reduced || !finePointer) return;
      const rect = scene.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      targetY = px * 14;
      targetX = -py * 10;
    };
    const onLeave = () => {
      targetX = 5;
      targetY = -7;
    };

    scene.addEventListener("pointermove", onMove);
    scene.addEventListener("pointerleave", onLeave);
    return () => {
      window.cancelAnimationFrame(raf);
      scene.removeEventListener("pointermove", onMove);
      scene.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={sceneRef} className="scene relative mx-auto mt-16 max-w-5xl" aria-label="Interactive 3D scene: a developer beside a floating portfolio website">
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-10 select-none text-center font-display text-[19vw] font-bold leading-none tracking-tighter text-white/[0.05] lg:text-[11rem]"
      >
        FORGE
      </div>

      <div aria-hidden="true" className="grid-floor" />

      <div ref={stageRef} className="preserve-3d relative will-change-transform">
        <div className="fusion-ring overflow-hidden rounded-2xl shadow-[0_50px_140px_-30px_rgba(46,124,246,0.45)]">
          <Image
            src="/hero-3d.jpg"
            alt="A developer beside a floating portfolio website with code and verified-evidence cards"
            width={1200}
            height={900}
            priority
            className="aspect-[4/3] h-auto w-full object-cover"
          />
        </div>

        {/* Layer +70px: verified fact — Supabase emerald on glass */}
        <div className="absolute -left-3 top-10 hidden sm:block lg:-left-10" style={{ transform: "translateZ(70px)" }}>
          <div className="hero-float glass rounded-2xl px-4 py-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-semerald text-[10px] font-bold text-black" aria-hidden="true">✓</span>
              Verified fact
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-white/60">“42 GitHub stars” — repo metadata</p>
          </div>
        </div>

        {/* Layer +50px: build status — GitHub Actions green */}
        <div className="absolute -right-3 bottom-12 hidden sm:block lg:-right-10" style={{ transform: "translateZ(50px)" }}>
          <div className="hero-float-late glass rounded-2xl px-4 py-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-ghgreen" aria-hidden="true" />
              Build succeeded
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-white/60">index.html · styles.css · script.js</p>
          </div>
        </div>

        {/* Layer +95px: provenance chip, closest to camera */}
        <div className="absolute -top-4 right-10 hidden lg:block" style={{ transform: "translateZ(95px)" }}>
          <div className="hero-float glass flex items-center gap-2 rounded-full px-4 py-2" style={{ animationDelay: "1.2s" }}>
            <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-semerald" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white">README → verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
