"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  techStack,
  pipelineSteps,
  type PipelineStep,
} from "@/data/portfolio";
import { useScrollReveal, useStaggerReveal, useTextReveal } from "@/lib/animations";

// ─── 3D Tilt Card Component ────────────────────────────
function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useTransform(y, [0, 1], [8, -8]);
  const rotateY = useTransform(x, [0, 1], [-8, 8]);
  const springRotateX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 150, damping: 20 });

  const handleMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      x.set((e.clientX - rect.left) / rect.width);
      y.set((e.clientY - rect.top) / rect.height);
    },
    [x, y]
  );

  const handleLeave = useCallback(() => {
    x.set(0.5);
    y.set(0.5);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 800,
        transformStyle: "preserve-3d",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function StackSection() {
  const [activeStep, setActiveStep] = useState<PipelineStep>(pipelineSteps[0]);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const pipelineRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLDivElement>(null);

  useScrollReveal(chipRef, { y: 20 });
  useTextReveal(headlineRef, { triggerOnScroll: true, stagger: 0.06 });
  useScrollReveal(pipelineRef, { delay: 0.1, y: 50 });
  useStaggerReveal(matrixRef, ".domain-row", { stagger: 0.1 });

  // Group verified technologies into architectural layers
  const domains = [
    {
      code: "01",
      name: "Core backend",
      items: techStack.filter((t) => t.category === "Backend Core"),

    },
    {
      code: "02",
      name: "Data & persistence",
      items: techStack.filter((t) => t.category === "Databases & Cache"),

    },
    {
      code: "03",
      name: "Identity & security",
      items: techStack.filter((t) => t.category === "Identity & Security"),

    },
    {
      code: "04",
      name: "Distributed systems & DevOps",
      items: techStack.filter(
        (t) =>
          t.category === "Architecture & Distributed" ||
          t.category === "Infrastructure & DevOps"
      ),

    },
    {
      code: "05",
      name: "Applied ML & data pipelines",
      items: techStack.filter((t) => t.category === "Applied ML & Data"),

    },
  ];

  const currentHoveredItem = techStack.find((t) => t.name === hoveredTech);

  return (
    <div className="w-full flex flex-col gap-24 sm:gap-32">
      {/* ─── SECTION HEADER ─── */}
      <div>
        <div ref={chipRef} className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] mb-6" style={{ opacity: 0 }}>
          <span className="flex h-2 w-2 rounded-full bg-[var(--color-primary)]"></span>
          <span className="section-label text-[0.6875rem]">
            Stack & architecture
          </span>
        </div>

        <h2
          ref={headlineRef}
          className="text-4xl sm:text-5xl lg:text-6xl text-[var(--color-text)] font-bold tracking-tight mb-6 max-w-4xl"
          style={{
            fontFamily: "var(--font-display)",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            perspective: "600px",
          }}
        >
          <span className="word inline-block" style={{ willChange: "transform, opacity", transformOrigin: "center bottom", opacity: 0 }}>My</span>{" "}
          <span className="word inline-block" style={{ willChange: "transform, opacity", transformOrigin: "center bottom", opacity: 0 }}>technical</span>{" "}
          <span className="word inline-block" style={{ willChange: "transform, opacity", transformOrigin: "center bottom", opacity: 0 }}>stack</span>{" "}
          <span className="word inline-block" style={{ willChange: "transform, opacity", transformOrigin: "center bottom", opacity: 0 }}>&</span>{" "}
          <span className="word inline-block text-gradient" style={{ willChange: "transform, opacity", transformOrigin: "center bottom", opacity: 0 }}>engineering&nbsp;pipeline.</span>
        </h2>

      <p className="text-[var(--color-text-secondary)] max-w-3xl text-base sm:text-lg leading-relaxed">
The tools I use for backend systems, data, identity, and applied machine learning.
      </p>
      </div>

      {/* ─── Part 1: How I Build (3D Tilting Pipeline Cards) ─── */}
      <div ref={pipelineRef} className="pt-8 border-t border-transparent" style={{ opacity: 0 }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-[var(--color-border)] gap-2">
          <div>
            <span className="section-label text-xs block mb-1">
              How I build
            </span>
            <p className="text-xs text-[var(--color-muted)]">
              Deterministic workflow from problem discovery to zero-downtime
              release.
            </p>
          </div>
          <span className="font-mono text-[0.6875rem] text-[var(--color-muted-dim)]">
            Step {activeStep.number} of {pipelineSteps.length}
          </span>
        </div>

        {/* Pipeline Step Stations with 3D Tilt */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {pipelineSteps.map((step) => {
            const isActive = step.id === activeStep.id;
            return (
              <TiltCard key={step.id} className="w-full">
                <button
                  onClick={() => setActiveStep(step)}
                  data-magnetic
                  className={`w-full flex flex-col items-start p-4 text-left cursor-pointer transition-all duration-300 border-b-2 rounded-xl ${isActive
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-subtle)]"
                      : "border-transparent hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.02)]"
                    }`}
                >
                  <span
                    className={`font-mono text-[0.6875rem] ${isActive
                        ? "text-[var(--color-primary)]"
                        : "text-[var(--color-muted-dim)]"
                      }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`text-xs font-semibold mt-1 ${isActive
                        ? "text-[var(--color-text)]"
                        : "text-[var(--color-muted)]"
                      }`}
                  >
                    {step.title}
                  </span>
                </button>
              </TiltCard>
            );
          })}
        </div>

        {/* Active Phase Specification */}
        <TiltCard className="w-full">
          <div className="py-6 px-4 sm:px-8 bg-[#050508] border border-[var(--color-border)] rounded-2xl hover:border-[rgba(59,130,246,0.15)] transition-all duration-500">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
              <h3
                className="text-xl sm:text-2xl text-[var(--color-text)] font-medium"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {activeStep.title} — {activeStep.summary}
              </h3>
            </div>

            <p className="text-[var(--color-text-secondary)] text-sm sm:text-base mb-6 leading-relaxed max-w-3xl">
              {activeStep.description}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--color-border)]">
              <span className="section-label text-[0.6875rem] mr-2">
                Deliverables:
              </span>
              {activeStep.deliverables.map((item) => (
                <span
                  key={item}
                  className="tech-chip px-2.5 py-1 rounded border border-transparent text-[0.6875rem]"
                >
                  ✓ {item}
                </span>
              ))}
            </div>
          </div>
        </TiltCard>
      </div>

      {/* ─── Part 2: Technical Ecosystem Matrix ─── */}
      <div ref={matrixRef} className="pt-8 border-t border-transparent">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-12 border-b border-[var(--color-border)] gap-2">
          <div>
            <h3 className="section-label text-xs">
              Technology stack
            </h3>
            <p className="text-xs text-[var(--color-muted)] mt-1">
              Explore how I use each technology.
            </p>
          </div>
          <span className="font-mono text-[0.6875rem] text-[var(--color-muted-dim)]">
            {techStack.length} technologies
          </span>
        </div>

        {/* Live Detail Telemetry Strip */}
        <div className="min-h-[50px] mb-8 py-3 px-4 rounded-xl bg-[var(--color-surface)] border border-transparent flex items-center justify-between text-xs transition-colors duration-300">
          {currentHoveredItem ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-2">
              <div className="flex items-center gap-3">
                <span className="text-[var(--color-text)] font-bold text-sm">
                  {currentHoveredItem.name}
                </span>
                <span className="text-[var(--color-muted)]">|</span>
                <span className="text-[var(--color-text-secondary)]">
                  {currentHoveredItem.description}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[var(--color-primary)]">
                  {currentHoveredItem.level}
                </span>
                <span className="text-[var(--color-muted)]">Production experience</span>
              </div>
            </div>
          ) : (
            <span className="text-[var(--color-muted-dim)] tracking-wider">
              Choose a technology to see where I use it.
            </span>
          )}
        </div>

        {/* Architectural Layers List */}
        <div className="space-y-12">
          {domains.map((domain) => (
            <div
              key={domain.name}
              className="domain-row grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline py-4 border-b border-[rgba(255,255,255,0.05)]"
              style={{ opacity: 0 }}
            >
              {/* Domain Name */}
              <div className="lg:col-span-4 flex items-center gap-3">
                <span
                  className="section-label text-xs"
                >
                  {domain.code}
                </span>
                <span className="text-xs text-[var(--color-text)] font-medium">
                  {domain.name}
                </span>
              </div>

              {/* Technologies List with Glow on Hover */}
              <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                {domain.items.map((tech) => {
                  const isHovered = hoveredTech === tech.name;
                  return (
                    <button
                      key={tech.name}
                      onMouseEnter={() => setHoveredTech(tech.name)}
                      onMouseLeave={(event) => {
                        if (document.activeElement !== event.currentTarget) setHoveredTech(null);
                      }}
                      onFocus={() => setHoveredTech(tech.name)}
                      onBlur={() => setHoveredTech(null)}
                      onClick={() => setHoveredTech(tech.name)}
                      className="tech-chip px-3 py-1.5 rounded-lg border border-transparent text-xs transition-colors cursor-pointer flex items-center gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full ${isHovered ? "bg-[var(--color-primary)]" : "bg-[var(--color-muted-dim)]"}`}
                      />
                      <span>{tech.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
