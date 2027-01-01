"use client";

import { useEffect, useRef } from "react";

/**
 * Spatial hero stage — per the 3D UI immersive skill:
 * true Z-axis depth, a real perspective vanishing point, and
 * interactive rotation that responds to the pointer with damped physics.
 * Layers pop toward the viewer at different translateZ depths.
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

    // Resting tilt (skill pattern: start rotated, straighten on interaction)
    let targetX = 5;
    let targetY = -7;
    let currentX = 5;
    let currentY = -7;
    let raf = 0;

    const loop = () => {
      // Damped spring toward target — motion as feedback, not decoration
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
      {/* Oversized watermark word, pushed deep into the scene */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-10 select-none text-center text-[19vw] font-black leading-none tracking-tighter text-white/[0.05] lg:text-[11rem]"
      >
        FORGE
      </div>

      {/* Perspective grid floor */}
      <div aria-hidden="true" className="grid-floor" />

      {/* The 3D stage */}
      <div ref={stageRef} className="preserve-3d relative will-change-transform">
        {/* Base layer: the spatial video */}
        <div className="overflow-hidden rounded-[2rem] shadow-[0_50px_120px_-20px_rgba(23,105,224,0.45)] ring-1 ring-white/20">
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

        {/* Layer +70px: verified fact (glass — floating control only) */}
        <div className="absolute -left-3 top-10 hidden sm:block lg:-left-10" style={{ transform: "translateZ(70px)" }}>
          <div className="hero-float rounded-2xl border border-white/20 bg-night2/80 px-4 py-3 shadow-2xl backdrop-blur-md">
            <p className="flex items-center gap-1.5 text-xs font-bold text-white">
              <span className="text-success" aria-hidden="true">✓</span> Verified fact
            </p>
            <p className="mt-0.5 text-xs text-white/65">“42 GitHub stars” — from repo metadata</p>
          </div>
        </div>

        {/* Layer +50px: build status */}
        <div className="absolute -right-3 bottom-12 hidden sm:block lg:-right-10" style={{ transform: "translateZ(50px)" }}>
          <div className="hero-float-late rounded-2xl border border-white/20 bg-night2/80 px-4 py-3 shadow-2xl backdrop-blur-md">
            <p className="text-xs font-bold text-white">Build succeeded</p>
            <p className="mt-0.5 font-mono text-[11px] text-white/65">index.html · styles.css · script.js</p>
          </div>
        </div>

        {/* Layer +95px: provenance chip, closest to camera */}
        <div className="absolute -top-4 right-10 hidden lg:block" style={{ transform: "translateZ(95px)" }}>
          <div className="hero-float flex items-center gap-2 rounded-full border border-ice/40 bg-primary/90 px-4 py-2 shadow-xl" style={{ animationDelay: "1.2s" }}>
            <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-white" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white">README → verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
