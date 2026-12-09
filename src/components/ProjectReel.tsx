"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { getAssetPath } from "@/lib/assets";
import { projects, type Project } from "@/data/portfolio";
import ProjectCaseStudyModal from "@/components/ProjectCaseStudyModal";

// ─── ARCHITECTURAL SCHEMATICS & VERIFIED FIELD DOSSIERS ───────────
interface ArchitectureNode {
  title: string;
  sub: string;
}

interface ProjectDossierData {
  flowTitle: string;
  nodes: [ArchitectureNode, ArchitectureNode, ArchitectureNode];
  connectors: [string, string];
  invariant: string;
  fieldNoteLeft: string;
  fieldNoteRight: string;
  tradeOff: string;
}

const projectDossiers: Record<string, ProjectDossierData> = {
  "real-estate-price-prediction": {
    flowTitle: "Property Valuation Pipeline",
    nodes: [
      { title: "Property Listings", sub: "Clean & Standardize" },
      { title: "LightGBM", sub: "Train & Evaluate" },
      { title: "FastAPI", sub: "Serve Predictions" },
    ],
    connectors: ["Prepare Features", "Serve Model"],
    invariant: "The prediction service uses the feature order from model training.",
    fieldNoteLeft: "Price per square foot was excluded from the training features to avoid target leakage.",
    fieldNoteRight: "LightGBM reached an R² of 0.9341 on the held-out test set.",
    tradeOff: "Ridge regression provided a comparison baseline. LightGBM was selected for its lower held-out error.",
  },
  "btrc-lims": {
    flowTitle: "Multi-Tier Regulatory Approval Pipeline",
    nodes: [
      { title: "Applicant Portal", sub: "Idempotent REST" },
      { title: "Approval Engine", sub: "State Machine" },
      { title: "Gov Audit Vault", sub: "Relational ACID" },
    ],
    connectors: ["Submit & Validate", "Commit Audit"],
    invariant: "State machine guarantees deterministic transitions across institutional review tiers.",
    fieldNoteLeft: "Architecture Invariant: Approval transitions are deterministic to prevent race conditions.",
    fieldNoteRight: "Technical Result: Centralized licensing workflows established end-to-end departmental auditability.",
    tradeOff: "Prioritized strict relational transaction isolation over eventual consistency to guarantee regulatory audit trails.",
  },
  "brcp-wenp": {
    flowTitle: "Regional Commerce & Directory Linkage",
    nodes: [
      { title: "Regional Hubs", sub: "Enterprise Portal" },
      { title: "Directory Engine", sub: "Query Caching" },
      { title: "Commercial Partners", sub: "B2B Relational" },
    ],
    connectors: ["Authenticated APIs", "Match & Route"],
    invariant: "Directory query caching preserves access across varying regional network conditions.",
    fieldNoteLeft: "Key Consideration: Directory queries are cached to ensure continuity under variable connectivity.",
    fieldNoteRight: "Technical Result: Structured directory search provides verified commercial linkages across hub locations.",
    tradeOff: "Normalized relational storage paired with directory caching to maintain responsiveness across regional networks.",
  },
  ebs: {
    flowTitle: "Transactional ERP & Reporting Topology",
    nodes: [
      { title: "Business Modules", sub: "Financial / Ledger" },
      { title: "Core Tx Engine", sub: "Row-Level Isolation" },
      { title: "Audit Schedulers", sub: "Read Replicas" },
    ],
    connectors: ["Atomic Commits", "Async Sync"],
    invariant: "Analytical reporting is decoupled from live transactional ledgers to eliminate locks.",
    fieldNoteLeft: "Optimization Note: Multi-table relational joins refactored to eliminate lock contention on core ledgers.",
    fieldNoteRight: "Technical Result: Consolidated enterprise reporting with atomic consistency across accounting workflows.",
    tradeOff: "Separated read-heavy financial reporting queries from write-heavy atomic transactions using indexed read replicas.",
  },
  queuepro: {
    flowTitle: "Atomic Token Sequencer & Dispatch Topology",
    nodes: [
      { title: "Kiosk Influx", sub: "Burst Arrival" },
      { title: "Dispatch Sequencer", sub: "In-Memory Engine" },
      { title: "Service Counters", sub: "State Sync Sockets" },
    ],
    connectors: ["Atomic Increment", "Route Counter"],
    invariant: "In-memory token sequencing eliminates state drift between concurrent counter operators.",
    fieldNoteLeft: "Concurrency Rule: Token allocation is atomic—two service counters never receive the same token.",
    fieldNoteRight: "Technical Result: Real-time counter synchronization eliminates queue state drift across all operator desks.",
    tradeOff: "Utilized in-memory atomic token sequencing rather than polling to prevent desynchronization during customer arrival bursts.",
  },
  cricgeo: {
    flowTitle: "Spatial Trajectory Indexing & Heatmaps",
    nodes: [
      { title: "Ball Coordinates", sub: "Vector Input" },
      { title: "FastAPI Engine", sub: "Trajectory Parser" },
      { title: "Spatial Heatmap", sub: "PostgreSQL Index" },
    ],
    connectors: ["Vector Transform", "Spatial Query"],
    invariant: "Custom coordinate schemas optimized for micro-matchup queries rather than static tables.",
    fieldNoteLeft: "Spatial Modeling: Raw ball delivery vectors mapped to normalized coordinates for matchup analysis.",
    fieldNoteRight: "Technical Result: Indexed spatial queries power interactive visual pitch heatmaps and tactical breakdowns.",
    tradeOff: "Custom spatial coordinate schemas optimized for rapid trajectory lookups rather than static summary tables.",
  },
  identicore: {
    flowTitle: "Centralized IAM & Token Delegation Topology",
    nodes: [
      { title: "Client Bearer", sub: "RS256 JWT Token" },
      { title: "API Gateway", sub: "Token Introspection" },
      { title: "Microservice Mesh", sub: "Isolated Domains" },
    ],
    connectors: ["Cryptographic Claims", "Enforce RBAC"],
    invariant: "Stateless token verification at service boundaries paired with centralized revocation.",
    fieldNoteLeft: "Security Policy: Microservices verify RS256 token claims locally without repetitive auth roundtrips.",
    fieldNoteRight: "Technical Result: Unified Single Sign-On eliminates auth logic duplication across distributed services.",
    tradeOff: "Stateless cryptographic JWT verification at service boundaries paired with centralized token revocation.",
  },
  "applied-ml-pipeline": {
    flowTitle: "Containerized Inference & Pipeline Flow",
    nodes: [
      { title: "Request Payload", sub: "Feature Pipeline" },
      { title: "Inference Service", sub: "FastAPI Async" },
      { title: "Production App", sub: "Structured REST" },
    ],
    connectors: ["Validated Transform", "Deliver Inference"],
    invariant: "Feature transformation code matches offline training pipelines byte-for-byte to prevent drift.",
    fieldNoteLeft: "Production Invariant: Preprocessing transformations remain identical between models and API services.",
    fieldNoteRight: "Technical Result: Containerized inference pipelines deliver real-time analytical outputs to backend endpoints.",
    tradeOff: "Decoupled FastAPI inference microservice from core web processes to allow independent resource allocation.",
  },
};

// ─── READABLE RESPONSIVE ARCHITECTURE DIAGRAM COMPONENT ───────────
function ArchitectureDiagram({ dossier }: { dossier: ProjectDossierData }) {
  return (
    <div className="w-full my-2.5 p-3 rounded-lg bg-[#eeece6] border border-transparent select-none">
      {/* Schematic Header */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#dadbd4] text-[0.5625rem]">
        <span className="font-bold text-[#44403c] flex items-center gap-1.5">
          {dossier.flowTitle}
        </span>
      </div>

      {/* 3-Node Architecture Flow */}
      <div className="flex items-center justify-between gap-1.5">
        {dossier.nodes.map((node, idx) => (
          <div key={node.title} className="flex items-center flex-1 min-w-0">
            {/* Node Card */}
            <div className="flex-1 min-w-0 px-2 py-1.5 rounded bg-[#faf8f4] border border-transparent text-center">
              <span className="block text-[0.625rem] font-bold text-[#1c1917] truncate leading-tight">
                {node.title}
              </span>
              <span className="block text-[0.5rem] text-[#78716c] truncate mt-0.5">
                {node.sub}
              </span>
            </div>

            {/* Directional Connector Arrow */}
            {idx < 2 && (
              <div className="flex flex-col items-center px-1 flex-shrink-0 text-slate-600">
                <span className="text-[0.45rem] font-semibold tracking-tighter truncate max-w-[55px] text-center mb-0.5 text-[#57534e]">
                  {dossier.connectors[idx]}
                </span>
                <svg className="w-3.5 h-2 text-slate-600" viewBox="0 0 14 8" fill="none">
                  <path d="M0 4H12M12 4L8.5 1M12 4L8.5 7" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Invariant Note */}
      <div className="mt-2 pt-1.5 border-t border-[#dadbd4] flex items-center gap-1.5 text-[0.5625rem] text-[#57534e]">
        <span className="font-bold text-[#1c1917] flex-shrink-0">Invariant:</span>
        <span className="truncate">{dossier.invariant}</span>
      </div>
    </div>
  );
}

// ─── LEFT PAGE (VERSO): ARCHITECTURAL IDENTITY & SPECIFICATIONS ────
interface LeftPageProps {
  project: Project;
  pageNumber: number;
  chapterIndex: number;
}

function LeftPage({ project, pageNumber, chapterIndex }: LeftPageProps) {
  const dossier = projectDossiers[project.id] ?? {
    flowTitle: "System Architecture Flow",
    nodes: [
      { title: "Client Layer", sub: "REST Protocol" },
      { title: "Service Engine", sub: "Domain Logic" },
      { title: "Data Storage", sub: "Relational DB" },
    ],
    connectors: ["Send Request", "Execute Query"],
    invariant: "System guarantees data integrity across transaction boundaries.",
    fieldNoteLeft: "Architectural observation: Validated backend pipeline.",
    fieldNoteRight: "Technical result: Verified implementation.",
    tradeOff: "Optimized for high-throughput reliability.",
  };

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between select-none"
      style={{
        background: "var(--color-paper-raised)",
        padding: "1.75rem 2.25rem 1.5rem 2rem",
        borderRight: "1px solid #dadbd4",
        boxShadow: "inset -10px 0 18px -8px rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Spine Gutter Shadow on right edge */}
      <div
        className="pointer-events-none absolute top-0 right-0 bottom-0 w-8 z-20"
        style={{
          background: "linear-gradient(to left, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0))",
        }}
      />

      {/* Top Folio Header */}
      <div>
        <div className="flex items-center justify-between pb-2 border-b border-[#dadbd4] text-[0.625rem] text-[#78716c]">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 inline-block" />
            <span>Project monograph</span>
          </span>
          <span className="font-bold text-slate-600">
            Chapter {chapterIndex + 1}
          </span>
          <span className="font-bold text-[#1c1917]">P. 0{pageNumber}</span>
        </div>

        {/* Project Monogram & Identification */}
        <div className="mt-3 flex items-center gap-3">
          {project.logo && (
            <div
              className="relative w-11 h-11 rounded-lg overflow-hidden border border-[#dadbd4] bg-white flex-shrink-0"
              style={{ padding: "0.15rem" }}
            >
              <Image
                src={getAssetPath(project.logo)}
                alt={`${project.shortName} Logo`}
                fill
                className="object-cover rounded-md"
              />
            </div>
          )}
          <div>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.5625rem",
                color: "#306756",
                padding: "0.1rem 0.5rem",
                border: "1px solid transparent",
                borderRadius: "9999px",
                background: "#eeece6",
                fontWeight: 700,
                letterSpacing: "0.08em",
                display: "inline-block",
              }}
            >
              {project.category}
            </span>
            <div className="text-[0.625rem] text-[#78716c] mt-0.5">
              {project.categoryLabel}
            </div>
          </div>
        </div>

        {/* Project Title */}
        <h3
          className="mt-2.5 text-[#1c1917]"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.15rem, 1.5vw, 1.4rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1.25,
          }}
        >
          {project.name}
        </h3>

        {/* Executive Summary Paragraph (Natural wrap, no line-clamp!) */}
        <p className="mt-2 text-[0.8125rem] leading-relaxed text-[#292524]">
          {project.summary}
        </p>

        {/* Readable Architecture Flow Diagram */}
        <ArchitectureDiagram dossier={dossier} />

        {/* Handwritten Style Margin Observation */}
        <div className="mt-2 flex items-start gap-1 text-[0.625rem] text-slate-600 bg-[#eeece6]/70 px-2 py-1 rounded border-l-2 border-transparent">
          <span>{dossier.fieldNoteLeft}</span>
        </div>
      </div>

      {/* Footer Area: Authorized Tech Stack & Role */}
      <div className="mt-auto pt-2.5 border-t border-[#dadbd4]">
        <div className="flex items-center justify-between gap-2 mb-1.5 text-[0.5625rem] text-[#78716c]">
          <span className="font-semibold text-[#44403c]">
            Technologies
          </span>
          <span className="truncate max-w-[60%]">
            {project.role}
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.5625rem",
                color: "#1c1917",
                background: "#eef0f2",
                border: "1px solid transparent",
                padding: "0.15rem 0.45rem",
                borderRadius: "0.2rem",
                fontWeight: 600,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── RIGHT PAGE (RECTO): TECHNICAL DOSSIER & VERIFICATION ────────
interface RightPageProps {
  project: Project;
  pageNumber: number;
  onInspect: (project: Project) => void;
}

function RightPage({ project, pageNumber, onInspect }: RightPageProps) {
  const dossier = projectDossiers[project.id] ?? {
    flowTitle: "",
    nodes: [{ title: "", sub: "" }, { title: "", sub: "" }, { title: "", sub: "" }],
    connectors: ["", ""],
    invariant: "",
    fieldNoteLeft: "",
    fieldNoteRight: "Technical result: Verified implementation.",
    tradeOff: "Optimized for high-throughput reliability.",
  };

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between select-none"
      style={{
        background: "var(--color-paper-raised)",
        padding: "1.75rem 2rem 1.5rem 2.25rem",
        borderLeft: "1px solid #dadbd4",
        boxShadow: "inset 10px 0 18px -8px rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Spine Gutter Shadow on left edge */}
      <div
        className="pointer-events-none absolute top-0 left-0 bottom-0 w-8 z-20"
        style={{
          background: "linear-gradient(to right, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0))",
        }}
      />

      {/* Top Folio Header */}
      <div>
        <div className="flex items-center justify-between pb-2 border-b border-[#dadbd4] text-[0.625rem] text-[#78716c]">
          <span className="font-semibold text-slate-600">
            Case study
          </span>
          <span className="font-bold text-[#1c1917]">P. 0{pageNumber}</span>
        </div>

        {/* Section 1: The Architectural Challenge (Natural wrap, no line-clamp!) */}
        <div className="mt-3">
          <span className="block text-[0.5625rem] text-[#78716c] font-bold mb-1">
            Challenge
          </span>
          <p className="text-[0.8125rem] leading-relaxed text-[#292524]">
            {project.problem}
          </p>
        </div>

        {/* Section 2: Implemented Architecture (Natural wrap, no line-clamp!) */}
        <div className="mt-3">
          <span className="block text-[0.5625rem] text-slate-600 font-bold mb-1">
            Architecture
          </span>
          <p className="text-[0.8125rem] leading-relaxed text-[#292524]">
            {project.architecture}
          </p>
          <div className="mt-1.5 text-[0.6875rem] text-[#44403c] bg-[#eeece6] p-2 rounded border border-[#dadbd4]">
            <span className="font-bold text-[#1c1917]">Trade-off: </span>
            <span>{dossier.tradeOff}</span>
          </div>
        </div>

        {/* Section 3: Verifiable Outcome (Natural wrap, no line-clamp!) */}
        {project.outcome && (
          <div className="mt-3">
            <span className="block text-[0.5625rem] text-slate-600 font-bold mb-1">
              Outcome
            </span>
            <p className="text-[0.8125rem] leading-relaxed text-[#292524]">
              {project.outcome}
            </p>
          </div>
        )}

        {/* Handwritten Margin Observation Right */}
        <div className="mt-2.5 flex items-start gap-1 text-[0.625rem] text-slate-600 bg-[#eeece6] px-2 py-1 rounded border-l-2 border-transparent">
          <span>{dossier.fieldNoteRight}</span>
        </div>
      </div>

      {/* Footer Area: Verification Seal & Action */}
      <div className="mt-auto pt-2.5 border-t border-[#dadbd4] flex items-center justify-between gap-3">
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.35rem",
            padding: "0.2rem 0.55rem",
            background: "#eeece6",
            border: "1px solid transparent",
            borderRadius: "0.25rem",
            color: "#306756",
            fontFamily: "var(--font-body)",
            fontSize: "0.5625rem",
            fontWeight: 700,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
          <span>Architecture notes</span>
        </div>

        <button
          onClick={() => onInspect(project)}
          className="action-link group flex items-center gap-1.5 px-3 py-1.5 rounded border border-transparent text-[0.6875rem]"
        >
          <span>View case study</span>
          <span className="group-hover:translate-x-0.5 transition-transform">↗</span>
        </button>
      </div>
    </div>
  );
}

// ─── FRONT COVER (RECTO): CLOSED Cover NOTEBOOK ────────────────
interface FrontCoverProps {
  onOpenClick?: () => void;
}

function FrontCover({ onOpenClick }: FrontCoverProps) {
  return (
    <div
      className="monograph-cover relative w-full h-full select-none rounded-r-lg overflow-hidden flex flex-col justify-between"
      style={{
        background: "#252e30",
        padding: "2.5rem 2.25rem 2.25rem 2.5rem",
        boxShadow:
          "inset -4px 0 12px rgba(0, 0, 0, 0.18)",
      }}
    >
      {/* Top Foil Insignia */}
      <div className="relative z-10 pl-3">
        <div className="flex items-center justify-between text-[0.625rem] text-slate-400">
          <span className="font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-500 inline-block " />
            Selected work
          </span>
          <span className="text-[#a8a29e] text-[0.5625rem]">
            Project archive
          </span>
        </div>
        <div className="w-10 h-0.5 bg-slate-500/40 mt-1.5" />
      </div>

      {/* Center Title & Monograph Identity */}
      <div className="relative z-10 pl-3 my-auto">
        <span className="block text-[0.625rem] tracking-[0.2em] text-[#a8a29e] mb-1 font-semibold">
          Case studies
        </span>

        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.4rem, 2.1vw, 1.85rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "#f5f5f4",
            lineHeight: 1.2,
          }}
        >
          The Engineering Monograph
        </h3>

        {/* Technical Diamond Separator */}
        <div className="flex items-center gap-2.5 my-3">
          <div className="h-px flex-1 bg-gradient-to-r from-slate-500/40 to-transparent" />
          <span className="text-slate-400 text-[0.625rem]">◈</span>
          <div className="h-px flex-1 bg-gradient-to-l from-slate-500/40 to-transparent" />
        </div>

        {/* Subtitle */}
        <p
          className="text-[0.8125rem] leading-relaxed text-[#a8a29e] max-w-sm"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          &ldquo;A record of systems, decisions, and the engineering behind them.&rdquo;
        </p>

        {/* Author Signature Line */}
        <div className="mt-4 pt-2.5 border-t border-white/10">
          <span className="block text-[0.75rem] font-bold text-slate-300">
            Md. Shakir Ahmed
          </span>
          <span className="block text-[0.5625rem] text-slate-400 mt-0.5">
            Backend Software Engineer · PHP &amp; Laravel
          </span>
          <span className="block text-[0.5rem] text-slate-400 mt-0.5">
            Varendra University • Business Automation Limited
          </span>
        </div>
      </div>

      {/* Bottom Insignia & Scroll Hint */}
      <div className="relative z-10 pl-3 pt-3 border-t border-white/10 flex items-center justify-between text-[0.5625rem] text-[#78716c]">
        <div>
          <span className="block text-[#a8a29e] font-semibold">
            {projects.length} case studies
          </span>

        </div>

        <button
          onClick={onOpenClick}
          className="action-link flex items-center gap-1"
        >
          <span>Open monograph</span>
          <span aria-hidden="true">↓</span>
        </button>
      </div>

    </div>
  );
}

// ─── MAIN BOOK EXPERIENCE COMPONENT ────────────────────────────────
export default function ProjectReel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bookSpreadRef = useRef<HTMLDivElement>(null);
  const coverLeafRef = useRef<HTMLDivElement>(null);
  const pageLeavesRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerInstance = useRef<ScrollTrigger | null>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isBookOpen, setIsBookOpen] = useState(false);

  const totalChapters = projects.length;

  // Function to smoothly navigate to a specific chapter/state
  const goToState = useCallback((targetChapter: number) => {
    const st = scrollTriggerInstance.current;
    if (!st) {
      setActiveChapter(targetChapter);
      return;
    }
    const scrollRange = st.end - st.start;

    const coverTurnDuration = 1.2;
    const coverPause = 0.5;
    const pageTurnDuration = 1.0;
    const pagePause = 0.4;
    const finalHoldDuration = 1.4;
    const totalT = coverTurnDuration + coverPause + (totalChapters - 1) * (pageTurnDuration + pagePause) + finalHoldDuration;

    let targetTime = 0;
    if (targetChapter === 0) {
      targetTime = 0; // Cover
    } else if (targetChapter === 1) {
      targetTime = coverTurnDuration + coverPause / 2; // Chapter 1 Open
    } else {
      const pageIndex = targetChapter - 2; // 0 for Ch2, 1 for Ch3...
      targetTime = coverTurnDuration + coverPause + pageIndex * (pageTurnDuration + pagePause) + pageTurnDuration + pagePause / 2;
    }

    const targetProgress = Math.min(1, Math.max(0, targetTime / totalT));
    const targetY = st.start + targetProgress * scrollRange;

    window.scrollTo({
      top: targetY,
      behavior: "smooth",
    });
  }, [totalChapters]);

  // Set up GSAP 3D Scroll-Driven Book Page Turning on Desktop
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mql = window.matchMedia("(min-width: 1024px)");
    if (!mql.matches || !containerRef.current || !coverLeafRef.current || !bookSpreadRef.current) return;

    const coverLeaf = coverLeafRef.current;
    const spreadContainer = bookSpreadRef.current;

    const coverTurnDuration = 1.2;
    const coverPause = 0.5;
    const pageTurnDuration = 1.0;
    const pagePause = 0.4;
    const finalHoldDuration = 1.4;

    const totalTimelineDuration =
      coverTurnDuration +
      coverPause +
      (totalChapters - 1) * (pageTurnDuration + pagePause) +
      finalHoldDuration;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 0.7,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        end: () => "+=" + (800 + (totalChapters - 1) * 550 + 900),
        onUpdate: (self) => {
          const progress = self.progress;

          if (progress < 0.08) {
            setActiveChapter(0); // Closed Book
            setIsBookOpen(false);
          } else {
            setIsBookOpen(true);
            const normalizedP = (progress - 0.08) / 0.92;
            const chIdx = Math.min(
              totalChapters,
              Math.max(1, Math.floor(normalizedP * totalChapters) + 1)
            );
            setActiveChapter(chIdx);
          }
        },
      },
    });

    scrollTriggerInstance.current = tl.scrollTrigger ?? null;

    // ─────────────────────────────────────────────────────────────
    // 1. STATE A -> STATE B -> STATE C: COVER OPENING SEQUENCE
    // ─────────────────────────────────────────────────────────────
    gsap.set(spreadContainer, { xPercent: -25 });

    gsap.set(coverLeaf, {
      rotateY: 0,
      zIndex: 50,
      transformOrigin: "left center",
      transformStyle: "preserve-3d",
    });

    tl.to(
      spreadContainer,
      {
        xPercent: 0,
        ease: "power2.inOut",
        duration: coverTurnDuration,
      },
      0
    );

    tl.to(
      coverLeaf,
      {
        rotateY: -180,
        ease: "power2.inOut",
        duration: coverTurnDuration,
      },
      0
    );

    tl.set(coverLeaf, { zIndex: 65 }, 0);
    tl.set(coverLeaf, { zIndex: 25 }, coverTurnDuration * 0.5);

    const coverFrontShadow = coverLeaf.querySelector<HTMLElement>(".cover-shadow-front");
    const coverBackShadow = coverLeaf.querySelector<HTMLElement>(".cover-shadow-back");

    if (coverFrontShadow) {
      tl.fromTo(
        coverFrontShadow,
        { opacity: 0 },
        { opacity: 0.4, ease: "power1.in", duration: coverTurnDuration * 0.5 },
        0
      );
      tl.to(coverFrontShadow, { opacity: 0, duration: 0.01 }, coverTurnDuration * 0.5);
    }

    if (coverBackShadow) {
      tl.fromTo(
        coverBackShadow,
        { opacity: 0.4 },
        { opacity: 0, ease: "power1.out", duration: coverTurnDuration * 0.5 },
        coverTurnDuration * 0.5
      );
    }

    // ─────────────────────────────────────────────────────────────
    // 2. STATE D: CHAPTER-BY-CHAPTER PAGE TURNING (LEAVES 1 TO 6)
    // ─────────────────────────────────────────────────────────────
    pageLeavesRefs.current.forEach((leafEl, i) => {
      if (!leafEl) return;

      const leafStartTime =
        coverTurnDuration + coverPause + i * (pageTurnDuration + pagePause);

      gsap.set(leafEl, {
        rotateY: 0,
        zIndex: 40 - i,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
      });

      tl.to(
        leafEl,
        {
          rotateY: -180,
          ease: "power2.inOut",
          duration: pageTurnDuration,
        },
        leafStartTime
      );

      tl.set(leafEl, { zIndex: 60 }, leafStartTime);
      tl.set(leafEl, { zIndex: 26 + i }, leafStartTime + pageTurnDuration * 0.5);

      const pageFrontShadow = leafEl.querySelector<HTMLElement>(".page-shadow-front");
      const pageBackShadow = leafEl.querySelector<HTMLElement>(".page-shadow-back");

      if (pageFrontShadow) {
        tl.fromTo(
          pageFrontShadow,
          { opacity: 0 },
          { opacity: 0.35, ease: "power1.in", duration: pageTurnDuration * 0.5 },
          leafStartTime
        );
        tl.to(pageFrontShadow, { opacity: 0, duration: 0.01 }, leafStartTime + pageTurnDuration * 0.5);
      }

      if (pageBackShadow) {
        tl.fromTo(
          pageBackShadow,
          { opacity: 0.35 },
          { opacity: 0, ease: "power1.out", duration: pageTurnDuration * 0.5 },
          leafStartTime + pageTurnDuration * 0.5
        );
      }
    });

    // ─────────────────────────────────────────────────────────────
    // 3. STATE E: FINAL CHAPTER HOLD (CHAPTER 07) & SMOOTH RELEASE
    // ─────────────────────────────────────────────────────────────
    const finalStartTime =
      coverTurnDuration +
      coverPause +
      (totalChapters - 1) * (pageTurnDuration + pagePause);

    tl.to({}, { duration: finalHoldDuration }, finalStartTime);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      clearTimeout(refreshTimer);
      tl.scrollTrigger?.kill();
      tl.kill();
      scrollTriggerInstance.current = null;
    };
  }, [totalChapters]);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2;
      if (!inView) return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        if (activeChapter < totalChapters) {
          e.preventDefault();
          goToState(activeChapter + 1);
        }
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        if (activeChapter > 0) {
          e.preventDefault();
          goToState(activeChapter - 1);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeChapter, totalChapters, goToState]);

  return (
    <div
      ref={containerRef}
      className="relative w-full py-6 px-4 md:px-8 bg-[var(--color-paper)] overflow-hidden flex flex-col items-center justify-center min-h-[94vh]"
    >
      {/* ─── CASE STUDY MODAL ────────────────────────────────────── */}
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* ─── TOP DIRECT CHAPTER NAVIGATION RIBBON ────────────────── */}
      <div className="w-full max-w-5xl mx-auto mb-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-slate-400" />
          <span className="text-xs font-bold text-slate-600">
            The Engineering Monograph
          </span>

        </div>

        {/* Primary Direct Chapter Navigation Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 md:pb-0 scrollbar-none">
          <button
            onClick={() => goToState(0)}
            className={`px-2.5 py-1 rounded text-[0.625rem] font-bold transition-all cursor-pointer whitespace-nowrap border ${
              activeChapter === 0
                ? "bg-[var(--color-primary)] text-white border-transparent"
                : "bg-[#eeece6] text-[#57534e] border-transparent hover:bg-[#e3ede7]"
            }`}
          >
            Cover
          </button>

          {projects.map((p, idx) => {
            const chNum = idx + 1;
            const isActive = activeChapter === chNum;
            return (
              <button
                key={p.id}
                onClick={() => goToState(chNum)}
                className={`px-2.5 py-1 rounded text-[0.625rem] font-bold transition-all cursor-pointer whitespace-nowrap border ${
                  isActive
                    ? "bg-[var(--color-primary)] text-white border-transparent"
                    : "bg-[#eeece6] text-[#57534e] border-transparent hover:bg-[#e3ede7]"
                }`}
                title={p.name}
              >
                {chNum} {p.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── DESKTOP 3D Cover NOTEBOOK SPREAD (min-width: 1024px) ─── */}
      <div className="hidden lg:flex justify-center items-center w-full max-w-5xl">
        {/* Desk Surface & Book Casing with Soft, Refined Ambient Shadow */}
        <div
          ref={bookSpreadRef}
          className="relative w-full rounded-xl p-2 bg-[#1c1917]"
          style={{
            boxShadow:
              "0 8px 24px -14px rgba(15, 23, 42, 0.22)",
            willChange: "transform",
            transition: "box-shadow 0.3s ease",
          }}
        >
          {/* Deckle Page Stack Edges */}
          <div
            className="relative w-full rounded-lg overflow-visible"
            style={{
              height: "clamp(490px, 64vh, 560px)",
              perspective: "2200px",
              perspectiveOrigin: "center center",
              boxShadow: isBookOpen
                ? "-2px 0 0 #e7e9eb, -4px 0 0 #dfe3e6, 2px 0 0 #e7e9eb, 4px 0 0 #dfe3e6, 0 2px 0 #dadbd4"
                : "2px 0 0 #e7e9eb, 4px 0 0 #dfe3e6, 6px 0 0 #d8dde1, 0 2px 0 #dadbd4",
            }}
          >
            {/* ─── BASE LEFT PAGE (UNDERNEATH ALL LEFT LEAVES) ──── */}
            <div
              className="absolute top-0 left-0 w-1/2 h-full rounded-l-md overflow-hidden bg-[#f5f6f7] border-r border-[#dadbd4]"
              style={{ zIndex: 1 }}
            >
              <div className="w-full h-full p-6 flex flex-col justify-between text-[#78716c] select-none">
                <div className="pb-2 border-b border-[#dadbd4] text-[0.6rem] flex justify-between">
                  <span>Engineering notes</span>
                  <span>Md. Shakir Ahmed</span>
                </div>
                <div className="my-auto space-y-2 opacity-85">
                  <span className="block text-xs font-bold text-[#1c1917]">
                    The Engineering Monograph
                  </span>
                  <p className="text-[0.75rem] leading-relaxed text-[#44403c]">
                    Architectural documentation covering distributed transaction management, zero-trust SSO topology, high-throughput microservices, and applied predictive machine learning.
                  </p>
                  <div className="pt-1.5 text-[0.625rem] text-slate-600 font-semibold">
                    {projects.length} documented projects
                  </div>
                </div>
                <div className="pt-2 border-t border-[#dadbd4] text-[0.55rem] flex justify-between text-[#a8a29e]">
                  <span>Project index</span>
                </div>
              </div>
            </div>

            {/* ─── BASE RIGHT PAGE (UNDERNEATH ALL RIGHT LEAVES) ─── */}
            <div
              className="absolute top-0 left-1/2 w-1/2 h-full rounded-r-md overflow-hidden"
              style={{ zIndex: 1 }}
            >
              <RightPage
                project={projects[projects.length - 1]}
                pageNumber={projects.length * 2}
                onInspect={setSelectedProject}
              />
            </div>

            {/* ─── LEAF 0: THE FRONT COVER (Hardcover Front / Ch 1 Left Back) ─── */}
            <div
              ref={coverLeafRef}
              className="absolute top-0 left-1/2 w-1/2 h-full select-none"
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                zIndex: 50,
                willChange: "transform",
              }}
            >
              {/* FRONT FACE (Recto): Hardcover Front Cover */}
              <div
                className="absolute inset-0 rounded-r-md overflow-hidden"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(0deg)",
                }}
              >
                <FrontCover onOpenClick={() => goToState(1)} />
                <div
                  className="cover-shadow-front pointer-events-none absolute inset-0 opacity-0"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.08) 60%, rgba(255,255,255,0.18) 100%)",
                  }}
                />
              </div>

              {/* BACK FACE (Verso): Chapter 01 (BTRC LIMS) Left Page */}
              <div
                className="absolute inset-0 rounded-l-md overflow-hidden"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <LeftPage
                  project={projects[0]}
                  pageNumber={1}
                  chapterIndex={0}
                />
                <div
                  className="cover-shadow-back pointer-events-none absolute inset-0 opacity-0"
                  style={{
                    background:
                      "linear-gradient(to left, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.06) 50%, rgba(255,255,255,0.18) 100%)",
                  }}
                />
              </div>
            </div>

            {/* ─── LEAVES 1 TO 6: INTERIOR CHAPTER TURNING SHEETS ───────── */}
            {Array.from({ length: totalChapters - 1 }).map((_, i) => {
              const frontProject = projects[i];
              const backProject = projects[i + 1];

              return (
                <div
                  key={`page-leaf-${i}`}
                  ref={(el) => {
                    pageLeavesRefs.current[i] = el;
                  }}
                  className="absolute top-0 left-1/2 w-1/2 h-full select-none"
                  style={{
                    transformOrigin: "left center",
                    transformStyle: "preserve-3d",
                    zIndex: 40 - i,
                    willChange: "transform",
                  }}
                >
                  {/* FRONT FACE (Recto): Chapter (i+1) Right Page */}
                  <div
                    className="absolute inset-0 rounded-r-md overflow-hidden"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(0deg)",
                    }}
                  >
                    <RightPage
                      project={frontProject}
                      pageNumber={2 * (i + 1)}
                      onInspect={setSelectedProject}
                    />
                    <div
                      className="page-shadow-front pointer-events-none absolute inset-0 opacity-0"
                      style={{
                        background:
                          "linear-gradient(to right, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.06) 50%, rgba(255,255,255,0.2) 80%, rgba(0,0,0,0.12) 100%)",
                      }}
                    />
                  </div>

                  {/* BACK FACE (Verso): Chapter (i+2) Left Page */}
                  <div
                    className="absolute inset-0 rounded-l-md overflow-hidden"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <LeftPage
                      project={backProject}
                      pageNumber={2 * (i + 1) + 1}
                      chapterIndex={i + 1}
                    />
                    <div
                      className="page-shadow-back pointer-events-none absolute inset-0 opacity-0"
                      style={{
                        background:
                          "linear-gradient(to left, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.06) 50%, rgba(255,255,255,0.2) 80%, rgba(0,0,0,0.12) 100%)",
                      }}
                    />
                  </div>
                </div>
              );
            })}

            {/* ─── PHYSICAL CENTER SPINDLE / BINDING SEAM ──────── */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-3 z-50 flex flex-col justify-between py-6 items-center"
              style={{
                background:
                  "linear-gradient(to right, rgba(0,0,0,0.15), rgba(0,0,0,0.01) 45%, rgba(0,0,0,0.01) 55%, rgba(0,0,0,0.15))",
                borderLeft: "1px solid rgba(0,0,0,0.08)",
                borderRight: "1px solid rgba(0,0,0,0.08)",
              }}
            >
              <span className="w-1 h-2 rounded-full bg-slate-500 opacity-75" />
              <span className="w-1 h-2 rounded-full bg-slate-500 opacity-75" />
              <span className="w-1 h-2 rounded-full bg-slate-500 opacity-75" />
              <span className="w-1 h-2 rounded-full bg-slate-500 opacity-75" />
            </div>
          </div>
        </div>
      </div>

      {/* ─── MOBILE & TABLET VIEW (< 1024px) ─────────────────────── */}
      <div className="flex lg:hidden flex-col w-full max-w-xl mx-auto gap-3.5">
        <div
          className="relative rounded-2xl bg-[#1c1917] p-2"
          style={{
            boxShadow: "0 8px 24px -14px rgba(15, 23, 42, 0.22)",
          }}
        >
          {activeChapter === 0 ? (
            <div className="h-[460px]">
              <FrontCover onOpenClick={() => goToState(1)} />
            </div>
          ) : (
            <div
              className="rounded-xl overflow-hidden"
              style={{
                background: "var(--color-paper-raised)",
                padding: "1.5rem 1.25rem",
                border: "1px solid #dadbd4",
              }}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#dadbd4] text-xs text-[#78716c]">
                <span className="flex items-center gap-1.5 font-bold text-slate-600">
                  <span className="w-2 h-2 rounded-full bg-slate-400" />
                  Chapter {activeChapter} of {totalChapters}
                </span>
                <span className="font-bold text-[#1c1917]">
                  {projects[activeChapter - 1].category}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2.5">
                {projects[activeChapter - 1].logo && (
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#dadbd4] bg-white flex-shrink-0 p-1">
                    <Image
                      src={getAssetPath(projects[activeChapter - 1].logo!)}
                      alt={`${projects[activeChapter - 1].shortName} Logo`}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                )}
                <div>
                  <span className="text-[0.5625rem] text-slate-600 font-semibold px-2 py-0.5 rounded-full bg-[#eeece6] border border-transparent">
                    {projects[activeChapter - 1].role}
                  </span>
                  <h3 className="text-sm font-bold text-[#1c1917] mt-0.5 leading-snug">
                    {projects[activeChapter - 1].name}
                  </h3>
                </div>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#292524]">
                {projects[activeChapter - 1].summary}
              </p>

              <div className="flex flex-wrap gap-1 mt-2.5">
                {projects[activeChapter - 1].technologies.map((t) => (
                  <span
                    key={t}
                    className="text-[0.5625rem] font-semibold px-1.5 py-0.5 rounded bg-[#f0e9d7] text-[#1c1917] border border-[#dadbd4]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-[#dadbd4] space-y-2.5">
                <div>
                  <span className="block text-[0.5625rem] font-bold text-[#78716c]">
                    Challenge
                  </span>
                  <p className="text-xs text-[#292524] mt-0.5 leading-relaxed">
                    {projects[activeChapter - 1].problem}
                  </p>
                </div>

                <div>
                  <span className="block text-[0.5625rem] font-bold text-slate-600">
                    Architecture
                  </span>
                  <p className="text-xs text-[#292524] mt-0.5 leading-relaxed">
                    {projects[activeChapter - 1].architecture}
                  </p>
                </div>

                {projects[activeChapter - 1].outcome && (
                  <div>
                    <span className="block text-[0.5625rem] font-bold text-slate-600">
                      Outcome
                    </span>
                    <p className="text-xs text-[#292524] mt-0.5 leading-relaxed">
                      {projects[activeChapter - 1].outcome}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-2.5 border-t border-[#dadbd4] flex items-center justify-between">
                <span className="text-[0.5625rem] text-slate-600 font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  Architecture notes
                </span>

                <button
                  onClick={() => setSelectedProject(projects[activeChapter - 1])}
                  className="action-link px-3 py-1.5 rounded text-xs"
                >
                  View case study ↗
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-2 text-xs font-bold text-[#78716c]">
          <button
            onClick={() => goToState(Math.max(0, activeChapter - 1))}
            disabled={activeChapter === 0}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg border border-[#dadbd4] bg-[#faf8f4] hover:bg-[#e3ede7] transition-colors focus-visible:ring-2 focus-visible:ring-[#306756] ${
              activeChapter === 0 ? "opacity-35 cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            ← {activeChapter === 1 ? "Close Cover" : "Previous"}
          </button>

          <span className="text-center">
            {activeChapter === 0 ? "Cover" : `Ch 0${activeChapter} / 0${totalChapters}`}
          </span>

          <button
            onClick={() => goToState(Math.min(totalChapters, activeChapter + 1))}
            disabled={activeChapter === totalChapters}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg border border-[#dadbd4] bg-[#faf8f4] hover:bg-[#e3ede7] transition-colors focus-visible:ring-2 focus-visible:ring-[#306756] ${
              activeChapter === totalChapters ? "opacity-35 cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            {activeChapter === 0 ? "Open Monograph →" : "Next →"}
          </button>
        </div>
      </div>

      {/* ─── SIMPLIFIED SINGLE BOTTOM NAVIGATION ROW ───────────────── */}
      <div className="hidden lg:flex w-full max-w-5xl mx-auto mt-5 z-30 relative items-center justify-between gap-4 select-none">
        {/* Left: Previous Chapter */}
        <button
          onClick={() => goToState(Math.max(0, activeChapter - 1))}
          disabled={activeChapter === 0}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-lg border text-xs font-bold transition-all ${
            activeChapter === 0
              ? "opacity-30 cursor-not-allowed border-[#dadbd4] bg-[#faf8f4] text-[#a8a29e]"
              : "cursor-pointer border-[#dadbd4] bg-[#faf8f4] hover:bg-[#e3ede7] text-[#1c1917] hover:border-[#306756]/40 focus-visible:ring-2 focus-visible:ring-[#306756]"
          }`}
          aria-label={activeChapter === 1 ? "Close Cover" : "Previous Chapter"}
        >
          <span className="text-sm">◂</span>
          <span>{activeChapter === 1 ? "Close Cover" : "Previous Chapter"}</span>
        </button>

        {/* Center: Clean Active Chapter Status with Subtle Progress Line */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 text-[0.8125rem]">
            <span className="text-[0.6875rem] font-bold text-slate-600">
              {activeChapter === 0
                ? "Cover"
                : `CH 0${activeChapter}`}
            </span>
            <span className="text-[#a8a29e]">•</span>
            <span className="font-display font-extrabold text-[#1c1917] tracking-tight">
              {activeChapter === 0
                ? "The Engineering Monograph"
                : projects[activeChapter - 1]?.name}
            </span>
          </div>

          {/* Clean Subtle Progress Line */}
          <div className="w-36 h-1 rounded-full bg-[#dadbd4] overflow-hidden mt-1.5">
            <div
              className="h-full bg-[#306756] rounded-full transition-all duration-300"
              style={{
                width: `${activeChapter === 0 ? 0 : (activeChapter / totalChapters) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Right: Next Chapter */}
        <button
          onClick={() => goToState(Math.min(totalChapters, activeChapter + 1))}
          disabled={activeChapter === totalChapters}
          className={`flex items-center gap-2 h-9 px-3.5 rounded-lg border text-xs font-bold transition-all ${
            activeChapter === totalChapters
              ? "opacity-30 cursor-not-allowed border-[#dadbd4] bg-[#faf8f4] text-[#a8a29e]"
              : "cursor-pointer border-[#dadbd4] bg-[#faf8f4] hover:bg-[#e3ede7] text-[#1c1917] hover:border-[#306756]/40 focus-visible:ring-2 focus-visible:ring-[#306756]"
          }`}
          aria-label={activeChapter === 0 ? "Open Monograph" : "Next Chapter"}
        >
          <span>{activeChapter === 0 ? "Open Monograph" : "Next Chapter"}</span>
          <span className="text-sm">▸</span>
        </button>
      </div>
    </div>
  );
}
