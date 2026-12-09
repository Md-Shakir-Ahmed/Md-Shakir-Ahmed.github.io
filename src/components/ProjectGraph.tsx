"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";
import { projects, type Project } from "@/data/portfolio";
import ProjectCaseStudyModal from "./ProjectCaseStudyModal";
import { useScrollReveal, useTextReveal, useStaggerReveal } from "@/lib/animations";

export default function ProjectGraph() {
  const [selectedModalProject, setSelectedModalProject] =
    useState<Project | null>(null);
  const [focusedProjectId, setFocusedProjectId] = useState(projects[0].id);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const chipRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const graphRef = useRef<HTMLDivElement>(null);
  const dossierRef = useRef<HTMLDivElement>(null);
  const projectListRef = useRef<HTMLDivElement>(null);

  useScrollReveal(chipRef, { y: 20 });
  useTextReveal(headlineRef, { triggerOnScroll: true, stagger: 0.06 });
  useScrollReveal(graphRef, { delay: 0.1, y: 40 });
  useStaggerReveal(projectListRef, ".project-item", { stagger: 0.08 });

  // Positions for nodes on the desktop SVG graph canvas (800x420)
  const nodeCoordinates: Record<string, { x: number; y: number }> = {
    "real-estate-price-prediction": { x: 515, y: 68 },
    "btrc-lims": { x: 180, y: 120 },
    "brcp-wenp": { x: 140, y: 280 },
    ebs: { x: 380, y: 100 },
    queuepro: { x: 340, y: 330 },
    identicore: { x: 500, y: 210 },
    cricgeo: { x: 680, y: 140 },
    "applied-ml-pipeline": { x: 670, y: 310 },
  };

  const activeProject =
    projects.find((p) => p.id === focusedProjectId) || projects[0];

  const hoveredNode = projects.find((p) => p.id === hoveredNodeId);

  return (
    <div className="w-full" style={{ background: "#ffffff", color: "#0f172a" }}>
      {/* Stage subhead */}
      <div ref={chipRef} className="flex items-center gap-3 mb-4">
        <span className="section-label text-xs">Projects</span>
      </div>

      <h2
        ref={headlineRef}
        className="mb-4 max-w-4xl"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)",
          lineHeight: 1.12,

          perspective: "600px",
          color: "#0f172a",
        }}
      >
        <span className="word inline-block">Selected</span>{" "}
        <span className="word inline-block">work</span>
      </h2>

      <p className="mb-6 max-w-3xl text-sm sm:text-base leading-relaxed" style={{ color: "#334155" }}>
        Explore my projects through the graph or directory. Connections show shared
        architecture, identity, or business integrations.
      </p>

      {/* ─── Desktop Interactive Node Graph Canvas with Smart Proportions ─── */}
      <div
        ref={graphRef}
        className="hidden md:block group"
        style={{
          marginTop: "1.25rem",
          marginBottom: "2.5rem",
          padding: "1rem 1.25rem 1.25rem 1.25rem",
          borderRadius: "0.875rem",
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          position: "relative",

          transition: "all 0.3s ease",
        }}
      >
        {/* Top Header Bar with Smart Spacing */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "0.75rem",
            marginBottom: "0.875rem",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.6875rem",
                color: "#64748b",

                fontWeight: 600,

              }}
            >
              Project connections
            </span>
          </div>

          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.6875rem",
              fontWeight: 700,
              color: "var(--color-primary)",
              background: "var(--color-primary-subtle)",
              border: "1px solid transparent",
              padding: "0.2rem 0.65rem",
              borderRadius: "0.375rem",


            }}
          >
            {hoveredNode
              ? `Focused: ${hoveredNode.shortName}`
              : `Active: ${activeProject.shortName}`}
          </span>
        </div>

        {/* SVG Canvas Inner Box */}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxHeight: "400px",
            background: "#ffffff",
            borderRadius: "0.75rem",
            border: "1px solid transparent",

            overflow: "hidden",
          }}
          className="aspect-[16/8]"
        >
          <svg viewBox="0 0 800 420" className="w-full h-full select-none">
            <defs>
              <pattern
                id="graph-grid"
                width="30"
                height="30"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="1"
                  cy="1"
                  r="1"
                  fill="#cbd5e1"
                />
              </pattern>
              {/* Glow filters for different categories */}
            </defs>
            <rect width="100%" height="100%" fill="url(#graph-grid)" />

            {/* Connection Lines between nodes */}
            {projects.map((sourceProject) => {
              const sourceCoord = nodeCoordinates[sourceProject.id];
              if (!sourceCoord) return null;

              return sourceProject.connectionIds.map((targetId) => {
                const targetCoord = nodeCoordinates[targetId];
                if (!targetCoord) return null;

                const isConnected =
                  focusedProjectId === sourceProject.id ||
                  focusedProjectId === targetId ||
                  hoveredNodeId === sourceProject.id ||
                  hoveredNodeId === targetId;

                return (
                  <line
                    key={`${sourceProject.id}-${targetId}`}
                    x1={sourceCoord.x}
                    y1={sourceCoord.y}
                    x2={targetCoord.x}
                    y2={targetCoord.y}
                    stroke={isConnected ? "var(--color-border-active)" : "#e2e8f0"}
                    strokeWidth={isConnected ? "2.5" : "1"}
                    strokeDasharray={isConnected ? "6 3" : "2 3"}

                    className="transition-all duration-500"
                  />
                );
              });
            })}

            {/* Project Nodes */}
            {projects.map((project) => {
              const coord = nodeCoordinates[project.id];
              if (!coord) return null;

              const isSelected = focusedProjectId === project.id;
              const isHovered = hoveredNodeId === project.id;
              const color = isSelected || isHovered ? "var(--color-primary)" : "#94a3b8";

              return (
                <g
                  key={project.id}
                  transform={`translate(${coord.x}, ${coord.y})`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredNodeId(project.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onClick={() => setFocusedProjectId(project.id)}
                >
                  {/* Node Circle */}
                  <circle
                    r={isSelected ? "24" : "18"}
                    fill={isSelected ? "var(--color-primary-subtle)" : "#ffffff"}
                    stroke={color}
                    strokeWidth={isSelected ? "2.5" : "1.5"}
                    strokeOpacity={isSelected || isHovered ? 1 : 0.8}
                    className="transition-all duration-300"
                  />

                  {/* Center Dot */}
                  <circle r="4" fill={color} />

                  {/* Label */}
                  <text
                    y={isSelected ? "38" : "32"}
                    fill={isSelected ? "#0f172a" : "#475569"}
                    fontSize={isSelected ? "11" : "10"}
                    fontFamily="var(--font-mono)"
                    fontWeight={isSelected ? "700" : "500"}
                    textAnchor="middle"
                    className="transition-all duration-200 select-none"
                  >
                    {project.shortName}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* ─── Editorial Architectural Dossier ─── */}
      <div className="pt-8 border-t border-slate-200" style={{ marginTop: "2rem" }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Project Index Rail with Modern Hover Effects */}
          <div ref={projectListRef} className="lg:col-span-5 flex flex-col space-y-1.5">
            <span
              className="section-label text-xs mb-3 block"
            >
              Project directory
            </span>

            {projects.map((p, index) => {
              const isSelected = p.id === focusedProjectId;
              return (
                <button
                  key={p.id}
                  onClick={() => setFocusedProjectId(p.id)}
                  aria-pressed={isSelected}
                  className="project-item flex items-center justify-between text-left cursor-pointer"
                  style={{
                    padding: "0.75rem 1rem",
                    borderRadius: "0.75rem",
                    transition: "all 0.22s cubic-bezier(0.16, 1, 0.3, 1)",
                    border: "1px solid transparent",
                    background: isSelected ? "var(--color-primary-subtle)" : "transparent",

                    transform: isSelected ? "translateX(3px)" : "none",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = "#f8fafc";
                      e.currentTarget.style.transform = "translateX(3px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.transform = "translateX(0)";
                    }
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.75rem",
                        color: isSelected ? "var(--color-primary)" : "#64748b",
                        fontWeight: isSelected ? 700 : 500,
                      }}
                    >
                      0{index + 1}
                    </span>
                    <span
                      style={{
                        fontSize: "0.875rem",
                        fontWeight: isSelected ? 700 : 500,
                        color: isSelected ? "#0f172a" : "#334155",
                      }}
                    >
                      {p.name}
                    </span>
                  </div>

                  <span
                    className="tech-chip text-[0.625rem] px-2 py-0.5 rounded border border-transparent"
                  >
                    {p.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep Architectural Dossier Card with Smart Padding & Modern Hover */}
          <div
            ref={dossierRef}
            className="lg:col-span-7 flex flex-col justify-between"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "1rem",
              padding: "1.75rem 2rem",

              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                    <span
                      className="section-label text-xs"
                    >
                      {activeProject.categoryLabel}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="text-xs text-slate-500 font-medium">
                      {activeProject.role}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    {activeProject.logo && (
                      <div className="relative shrink-0 w-14 h-14 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-white p-1">
                        <Image 
                          src={getAssetPath(activeProject.logo)} 
                          alt={`${activeProject.shortName} Logo`} 
                          fill
                          className="object-cover rounded-lg"
                        />
                      </div>
                    )}
                    <h3
                      className="text-xl sm:text-2xl text-slate-900 font-bold tracking-tight"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {activeProject.name}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                    {activeProject.summary}
                  </p>
                  {activeProject.contribution && (
                    <p className="text-sm text-slate-700 leading-relaxed">
                      <strong>My contribution</strong> {activeProject.contribution}
                    </p>
                  )}
                  {activeProject.links && (
                    <div className="mt-4 flex flex-wrap gap-4">
                      {activeProject.links.map(({ href, label }) => (
                        <a key={href} href={href} className="action-link text-sm">
                          {label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Problem vs Architecture Solution */}
                <div className="space-y-4 pt-4 border-t border-slate-200">
                  <div>
                    <span className="section-label text-xs block mb-1">
                      Challenge
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {activeProject.problem}
                    </p>
                  </div>

                  <div>
                    <span
                      className="section-label text-xs block mb-1"
                    >
                      Architecture
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {activeProject.architecture}
                    </p>
                  </div>
                </div>

                {/* Tech Stack Tokens */}
                <div className="pt-4 border-t border-slate-200">
                  <span className="section-label text-[0.6875rem] block mb-2">
                    Technologies
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="tech-chip px-2.5 py-1 rounded-md border border-transparent text-[0.6875rem]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Unpack Full Case Study Modal Button with Modern Pill Interaction */}
                <div className="pt-3">
                  <button
                    onClick={() => setSelectedModalProject(activeProject)}
                    className="action-link inline-flex items-center gap-2 rounded-lg text-sm"
                    style={{ padding: "0.55rem 1.15rem" }}
                  >
                    View case study <span aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectCaseStudyModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </div>
  );
}
