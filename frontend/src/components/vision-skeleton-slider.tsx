"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  Crosshair,
  Eye,
  Layers,
  ScanLine,
  SlidersHorizontal,
} from "lucide-react";

type ViewMode = "split" | "ai" | "raw";

// Exact anatomical keypoints calibrated to 1376x768 stage photograph
const JOINTS = {
  turlaCrest: { x: 706, y: 74 },
  headTop: { x: 694, y: 132 },
  nose: { x: 690, y: 184 },
  eyeR: { x: 677, y: 176 },
  eyeL: { x: 704, y: 176 },
  earR: { x: 664, y: 188 },
  earL: { x: 718, y: 188 },
  neck: { x: 692, y: 232 },
  shoulderR: { x: 628, y: 224 },
  shoulderL: { x: 754, y: 224 },
  elbowR: { x: 566, y: 198 },
  elbowL: { x: 816, y: 198 },
  wristR: { x: 502, y: 138 },
  wristL: { x: 882, y: 146 },
  handR: { x: 490, y: 120 },
  handL: { x: 896, y: 124 },
  spineMid: { x: 692, y: 306 },
  pelvis: { x: 692, y: 392 },
  hipR: { x: 638, y: 392 },
  hipL: { x: 748, y: 392 },
  kneeR: { x: 562, y: 468 },
  kneeL: { x: 822, y: 472 },
  ankleR: { x: 652, y: 522 },
  ankleL: { x: 726, y: 522 },
  heelR: { x: 676, y: 536 },
  heelL: { x: 702, y: 536 },
  toeR: { x: 684, y: 596 },
  toeL: { x: 698, y: 596 },
} as const;

type JointKey = keyof typeof JOINTS;

const BONES: Array<[JointKey, JointKey, "amber" | "teal" | "emerald"]> = [
  // Head & Neck
  ["headTop", "nose", "teal"],
  ["eyeR", "nose", "teal"],
  ["eyeL", "nose", "teal"],
  ["earR", "eyeR", "teal"],
  ["earL", "eyeL", "teal"],
  ["nose", "neck", "amber"],
  // Upper Torso & Spine
  ["shoulderR", "neck", "amber"],
  ["shoulderL", "neck", "amber"],
  ["shoulderR", "shoulderL", "amber"],
  ["neck", "spineMid", "amber"],
  ["spineMid", "pelvis", "amber"],
  ["shoulderR", "hipR", "amber"],
  ["shoulderL", "hipL", "amber"],
  ["hipR", "pelvis", "amber"],
  ["hipL", "pelvis", "amber"],
  // Arms
  ["shoulderR", "elbowR", "amber"],
  ["elbowR", "wristR", "amber"],
  ["wristR", "handR", "teal"],
  ["shoulderL", "elbowL", "amber"],
  ["elbowL", "wristL", "amber"],
  ["wristL", "handL", "teal"],
  // Legs (Emerald locked 90 deg knees)
  ["hipR", "kneeR", "emerald"],
  ["kneeR", "ankleR", "emerald"],
  ["ankleR", "heelR", "teal"],
  ["ankleR", "toeR", "teal"],
  ["heelR", "toeR", "teal"],
  ["hipL", "kneeL", "emerald"],
  ["kneeL", "ankleL", "emerald"],
  ["ankleL", "heelL", "teal"],
  ["ankleL", "toeL", "teal"],
  ["heelL", "toeL", "teal"],
];

// Calibrated Saap lattice zig-zag segments (viewer left to right)
const SAAP_TOP: Array<[number, number]> = [
  [508, 104],
  [528, 162],
  [566, 196],
  [604, 224],
  [642, 250],
  [690, 274],
  [736, 254],
  [780, 232],
  [820, 204],
  [858, 174],
  [888, 112],
];

const SAAP_BOTTOM: Array<[number, number]> = [
  [452, 160],
  [480, 206],
  [516, 246],
  [554, 278],
  [596, 306],
  [638, 326],
  [692, 336],
  [744, 326],
  [788, 306],
  [832, 278],
  [870, 246],
  [904, 208],
  [940, 172],
];

export function VisionSkeletonSlider() {
  // splitPercent = percentage of viewport showing LEFT (Raw 4K) layer.
  // 50 = Dual Split, 0 = Full AI Telemetry, 100 = Raw 4K
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [showPropLattice, setShowPropLattice] = useState<boolean>(true);
  const [showVectors, setShowVectors] = useState<boolean>(true);
  const [showAngles, setShowAngles] = useState<boolean>(true);

  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, raw));
    setSplitPercent(clamped);
    if (clamped <= 2) setViewMode("ai");
    else if (clamped >= 98) setViewMode("raw");
    else setViewMode("split");
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore pointer down if clicking a button inside HUD
    if ((e.target as HTMLElement).closest("button")) return;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer already released
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplitPercent((prev) => {
        const next = Math.max(0, prev - 5);
        setViewMode(next === 0 ? "ai" : "split");
        return next;
      });
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplitPercent((prev) => {
        const next = Math.min(100, prev + 5);
        setViewMode(next === 100 ? "raw" : "split");
        return next;
      });
    }
  };

  const selectMode = (mode: ViewMode) => {
    setViewMode(mode);
    if (mode === "split") setSplitPercent(50);
    else if (mode === "ai") setSplitPercent(0);
    else setSplitPercent(100);
  };

  // Subtle live telemetry oscillation (jitter-free tabular mono)
  const [frameTick, setFrameTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setFrameTick((t) => (t + 1) % 24), 400);
    return () => clearInterval(id);
  }, []);

  const syncJitter = frameTick % 3 === 0 ? "+11ms" : "+12ms";

  return (
    <section id="vision-demo" className="relative py-16 md:py-24 border-t border-border-subtle bg-surface-dim">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
              Inspect Every Joint, Prop Angle, and Millisecond.
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              Drag the split handle across any uploaded frame to see the exact knee bend, arm elevation, and Saap expansion angle behind every move — so you learn clean form on the first try.
            </p>
          </div>

          {/* Quick View Mode Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Vision comparison mode"
              className="inline-flex p-1 bg-container-low border border-border-medium rounded-subtle font-mono text-xs"
            >
              <button
                type="button"
                onClick={() => selectMode("split")}
                className={`px-3 py-1.5 rounded-[5px] transition-colors duration-fast flex items-center gap-1.5 ${
                  viewMode === "split"
                    ? "bg-primary text-text-onAccent font-semibold"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>[Dual Split]</span>
              </button>
              <button
                type="button"
                onClick={() => selectMode("ai")}
                className={`px-3 py-1.5 rounded-[5px] transition-colors duration-fast flex items-center gap-1.5 ${
                  viewMode === "ai"
                    ? "bg-primary text-text-onAccent font-semibold"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <Crosshair className="w-3.5 h-3.5" />
                <span>[Full AI Telemetry]</span>
              </button>
              <button
                type="button"
                onClick={() => selectMode("raw")}
                className={`px-3 py-1.5 rounded-[5px] transition-colors duration-fast flex items-center gap-1.5 ${
                  viewMode === "raw"
                    ? "bg-primary text-text-onAccent font-semibold"
                    : "text-text-secondary hover:text-text-primary"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>[Raw 4K]</span>
              </button>
            </div>
          </div>
        </div>

        {/* Technical Viewport Chassis */}
        <div className="rounded-card border border-border-medium bg-[#090a0c] overflow-hidden shadow-elevated">
          {/* Top Telemetry Strip */}
          <div className="px-4 py-2.5 bg-surface-dim border-b border-border-subtle flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tabular-telemetry">
            <div className="flex flex-wrap items-center gap-4 text-text-secondary">
              <span className="flex items-center gap-2 text-text-primary font-semibold">
                <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
                CAM 01 // STAGE CENTER 4K 60FPS
              </span>
              <span className="hidden sm:inline text-border-medium">|</span>
              <span>
                TC: <strong className="text-text-primary">01:24.4</strong>
              </span>
              <span>
                TEMPO: <strong className="text-info">168 BPM</strong>
              </span>
              <span>
                BEAT: <strong className="text-primary">COUNT 4.7</strong>
              </span>
            </div>

            {/* Layer filter chips */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowAngles((v) => !v)}
                className={`px-2 py-0.5 rounded-badge border text-[10px] uppercase tracking-wider transition-colors ${
                  showAngles
                    ? "bg-success/15 border-success/40 text-success"
                    : "bg-container-low border-border-subtle text-text-muted"
                }`}
              >
                ANGLES {showAngles ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={() => setShowPropLattice((v) => !v)}
                className={`px-2 py-0.5 rounded-badge border text-[10px] uppercase tracking-wider transition-colors ${
                  showPropLattice
                    ? "bg-info/15 border-info/40 text-info"
                    : "bg-container-low border-border-subtle text-text-muted"
                }`}
              >
                SAAP MESH {showPropLattice ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={() => setShowVectors((v) => !v)}
                className={`px-2 py-0.5 rounded-badge border text-[10px] uppercase tracking-wider transition-colors ${
                  showVectors
                    ? "bg-primary/15 border-primary/40 text-primary"
                    : "bg-container-low border-border-subtle text-text-muted"
                }`}
              >
                VECTORS {showVectors ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          {/* Interactive Split-Screen Viewport (1376:768 exact aspect ratio) */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full aspect-[1376/768] select-none touch-none cursor-ew-resize overflow-hidden bg-[#090a0c]"
          >
            {/* BASE LAYER (LEFT): High-Definition Stage Photograph */}
            <div className="absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bhangra-leap-saap.jpg"
                alt="Collegiate Bhangra dancer executing explosive mid-air Chaal leap holding expanded wooden Saap"
                draggable={false}
                className="w-full h-full object-cover pointer-events-none"
              />
              {/* Subtle corner label on Raw side */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2.5 py-1 rounded-badge bg-[#0d0e11]/90 border border-border-medium font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-text-secondary">
                RAW 4K STAGE FEED
              </div>
            </div>

            {/* TOP LAYER (RIGHT): Dark Wireframe Computer Vision Skeleton */}
            <div
              className={`absolute inset-0 bg-[#07080b] ${
                isDragging ? "" : "transition-[clip-path] duration-200 ease-out"
              }`}
              style={{
                clipPath: `inset(0 0 0 ${splitPercent}%)`,
              }}
            >
              {/* Faint dark dancer depth silhouette so wireframe reads as locked onto exact body */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bhangra-leap-saap.jpg"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="w-full h-full object-cover pointer-events-none opacity-[0.14] grayscale contrast-150 brightness-75"
              />

              {/* Orthographic Calibration Grid */}
              <div className="absolute inset-0 telemetry-grid-fine pointer-events-none" />

              {/* Subtle Top-Right Label on AI Side */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 px-2.5 py-1 rounded-badge bg-[#0d0e11] border border-primary/50 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-primary">
                AI POSE &amp; PROP TELEMETRY
              </div>

              {/* Precision Calibrated 1376x768 Computer Vision SVG Overlay */}
              <svg
                viewBox="0 0 1376 768"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-label="Computer vision biomechanical skeleton wireframe"
              >
                <defs>
                  <filter id="glowAmber" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="glowCyan" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="glowEmerald" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <marker
                    id="arrowCyan"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#06b6d4" />
                  </marker>
                  <marker
                    id="arrowAmber"
                    viewBox="0 0 10 10"
                    refX="7"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#f58220" />
                  </marker>
                </defs>

                {/* Floor Ground Plane + Vertical Apex Reference */}
                <line
                  x1="360"
                  y1="686"
                  x2="1016"
                  y2="686"
                  stroke="rgba(6, 182, 212, 0.35)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                {/* Center-of-Mass Vertical Axis */}
                <line
                  x1="692"
                  y1="62"
                  x2="692"
                  y2="686"
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                {/* Apex clearance bracket */}
                <line
                  x1="692"
                  y1="598"
                  x2="692"
                  y2="686"
                  stroke="#06b6d4"
                  strokeWidth="2"
                  markerStart="url(#arrowCyan)"
                  markerEnd="url(#arrowCyan)"
                />
                <rect
                  x="706"
                  y="628"
                  width="126"
                  height="24"
                  rx="3"
                  fill="#0d0e11"
                  stroke="rgba(6, 182, 212, 0.45)"
                />
                <text
                  x="716"
                  y="644"
                  fill="#06b6d4"
                  fontSize="11"
                  fontFamily="var(--font-mono), monospace"
                  fontWeight="600"
                >
                  APEX: +58.4 cm
                </text>

                {/* Bounding Box Corner Brackets around Dancer */}
                <g stroke="rgba(245, 130, 32, 0.45)" strokeWidth="2" fill="none">
                  <path d="M 432 96 L 432 68 L 460 68" />
                  <path d="M 956 96 L 956 68 L 928 68" />
                  <path d="M 432 590 L 432 618 L 460 618" />
                  <path d="M 956 590 L 956 618 L 928 618" />
                </g>

                {/* Prop Tracking: Saap Wooden Lattice Wireframe */}
                {showPropLattice && (
                  <g filter="url(#glowCyan)" opacity="0.92">
                    {/* Cross-lattice struts */}
                    {SAAP_TOP.map((pt, i) => {
                      const nextBottom = SAAP_BOTTOM[i + 1];
                      const prevBottom = SAAP_BOTTOM[i];
                      return (
                        <g key={`saap-${i}`}>
                          {prevBottom && (
                            <line
                              x1={pt[0]}
                              y1={pt[1]}
                              x2={prevBottom[0]}
                              y2={prevBottom[1]}
                              stroke="#06b6d4"
                              strokeWidth="1.8"
                              strokeDasharray="4 3"
                            />
                          )}
                          {nextBottom && (
                            <line
                              x1={pt[0]}
                              y1={pt[1]}
                              x2={nextBottom[0]}
                              y2={nextBottom[1]}
                              stroke="#06b6d4"
                              strokeWidth="1.8"
                            />
                          )}
                          <circle
                            cx={pt[0]}
                            cy={pt[1]}
                            r="3.2"
                            fill="#0d0e11"
                            stroke="#06b6d4"
                            strokeWidth="1.5"
                          />
                        </g>
                      );
                    })}
                    {SAAP_BOTTOM.map((pt, i) => (
                      <circle
                        key={`saap-b-${i}`}
                        cx={pt[0]}
                        cy={pt[1]}
                        r="3"
                        fill="#0d0e11"
                        stroke="#06b6d4"
                        strokeWidth="1.5"
                      />
                    ))}
                    {/* Full Saap Expansion Span Arc */}
                    <line
                      x1="468"
                      y1="88"
                      x2="924"
                      y2="92"
                      stroke="rgba(6, 182, 212, 0.5)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <rect
                      x="756"
                      y="72"
                      width="156"
                      height="24"
                      rx="3"
                      fill="#0d0e11"
                      stroke="rgba(6, 182, 212, 0.55)"
                    />
                    <text
                      x="766"
                      y="88"
                      fill="#06b6d4"
                      fontSize="11"
                      fontFamily="var(--font-mono), monospace"
                      fontWeight="600"
                    >
                      SAAP SPAN: 138° LOCK
                    </text>
                  </g>
                )}

                {/* Torso Wireframe Polygon Fill */}
                <polygon
                  points={`${JOINTS.shoulderR.x},${JOINTS.shoulderR.y} ${JOINTS.shoulderL.x},${JOINTS.shoulderL.y} ${JOINTS.hipL.x},${JOINTS.hipL.y} ${JOINTS.hipR.x},${JOINTS.hipR.y}`}
                  fill="rgba(245, 130, 32, 0.08)"
                  stroke="rgba(245, 130, 32, 0.3)"
                  strokeWidth="1"
                />

                {/* Turla / Head Orientation Halo */}
                <ellipse
                  cx="692"
                  cy="178"
                  rx="32"
                  ry="42"
                  fill="none"
                  stroke="rgba(6, 182, 212, 0.45)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />

                {/* Skeletal Limb Connections */}
                {BONES.map(([from, to, color], idx) => {
                  const a = JOINTS[from];
                  const b = JOINTS[to];
                  const strokeColor =
                    color === "emerald"
                      ? "#10b981"
                      : color === "teal"
                      ? "#06b6d4"
                      : "#f58220";
                  const filterUrl =
                    color === "emerald"
                      ? "url(#glowEmerald)"
                      : color === "teal"
                      ? "url(#glowCyan)"
                      : "url(#glowAmber)";
                  return (
                    <line
                      key={`bone-${idx}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={strokeColor}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      filter={filterUrl}
                    />
                  );
                })}

                {/* Biomechanical Joint Angle Arcs */}
                {showAngles && (
                  <g>
                    {/* Right Knee (Viewer Left) 90 deg Locked Arc */}
                    <path
                      d="M 596 436 A 44 44 0 0 1 598 492"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      filter="url(#glowEmerald)"
                    />
                    {/* Left Knee (Viewer Right) 90 deg Locked Arc */}
                    <path
                      d="M 788 438 A 44 44 0 0 0 784 494"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      filter="url(#glowEmerald)"
                    />
                    {/* Left Shoulder Arm Elevation 135 deg Arc */}
                    <path
                      d="M 754 274 A 50 50 0 0 0 798 205"
                      fill="none"
                      stroke="#f58220"
                      strokeWidth="2.5"
                      filter="url(#glowAmber)"
                    />
                    <line
                      x1="754"
                      y1="224"
                      x2="754"
                      y2="288"
                      stroke="rgba(245, 130, 32, 0.45)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                  </g>
                )}

                {/* Kinetic Velocity Vectors */}
                {showVectors && (
                  <g>
                    {/* Upward Jump Center-of-Mass Vector */}
                    <line
                      x1="692"
                      y1="392"
                      x2="692"
                      y2="318"
                      stroke="#06b6d4"
                      strokeWidth="3"
                      markerEnd="url(#arrowCyan)"
                      filter="url(#glowCyan)"
                    />
                    {/* Outward Wrist Expansion Vectors */}
                    <line
                      x1="882"
                      y1="146"
                      x2="968"
                      y2="112"
                      stroke="#f58220"
                      strokeWidth="2.4"
                      markerEnd="url(#arrowAmber)"
                      filter="url(#glowAmber)"
                    />
                    <line
                      x1="502"
                      y1="138"
                      x2="416"
                      y2="104"
                      stroke="#f58220"
                      strokeWidth="2.4"
                      markerEnd="url(#arrowAmber)"
                      filter="url(#glowAmber)"
                    />
                    {/* Knee Snap Upward Vectors */}
                    <line
                      x1="822"
                      y1="472"
                      x2="876"
                      y2="418"
                      stroke="#06b6d4"
                      strokeWidth="2.2"
                      strokeDasharray="4 3"
                      markerEnd="url(#arrowCyan)"
                    />
                  </g>
                )}

                {/* 33-Keypoint Joint Circles */}
                {Object.entries(JOINTS).map(([key, pt]) => {
                  const isKnee = key === "kneeL" || key === "kneeR";
                  const isMajor =
                    isKnee ||
                    key === "shoulderL" ||
                    key === "shoulderR" ||
                    key === "elbowL" ||
                    key === "elbowR" ||
                    key === "wristL" ||
                    key === "wristR" ||
                    key === "hipL" ||
                    key === "hipR" ||
                    key === "ankleL" ||
                    key === "ankleR" ||
                    key === "pelvis";
                  const ringColor = isKnee
                    ? "#10b981"
                    : key.includes("wrist") || key.includes("hand") || key.includes("toe")
                    ? "#06b6d4"
                    : "#f58220";
                  return (
                    <g key={key}>
                      {isMajor && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isKnee ? 12 : 9}
                          fill="none"
                          stroke={ringColor}
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isMajor ? 5 : 3.2}
                        fill="#090a0c"
                        stroke={ringColor}
                        strokeWidth={isMajor ? 2.4 : 1.6}
                      />
                    </g>
                  );
                })}

                {/* TELEMETRY CALLOUT LABELS WITH LEADER LINES (Positioned on Right Side so visible in 50% Dual Split!) */}
                {/* 1. ARM ELEVATION: 135° */}
                <g>
                  <polyline
                    points="816,198 920,198 962,226"
                    fill="none"
                    stroke="#f58220"
                    strokeWidth="1.5"
                  />
                  <circle cx="962" cy="226" r="3" fill="#f58220" />
                  <rect
                    x="968"
                    y="208"
                    width="224"
                    height="40"
                    rx="4"
                    fill="#0d0e11"
                    stroke="#f58220"
                    strokeWidth="1.4"
                  />
                  <text
                    x="982"
                    y="224"
                    fill="#9ca3af"
                    fontSize="10"
                    fontFamily="var(--font-mono), monospace"
                    letterSpacing="0.08em"
                  >
                    LEFT SHOULDER VECTOR
                  </text>
                  <text
                    x="982"
                    y="241"
                    fill="#f58220"
                    fontSize="13.5"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="700"
                  >
                    ARM ELEVATION: 135°
                  </text>
                </g>

                {/* 2. VELOCITY: 3.4 m/s */}
                <g>
                  <polyline
                    points="876,418 936,350 980,350"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="1.5"
                  />
                  <circle cx="980" cy="350" r="3" fill="#06b6d4" />
                  <rect
                    x="986"
                    y="330"
                    width="206"
                    height="40"
                    rx="4"
                    fill="#0d0e11"
                    stroke="#06b6d4"
                    strokeWidth="1.4"
                  />
                  <text
                    x="1000"
                    y="346"
                    fill="#9ca3af"
                    fontSize="10"
                    fontFamily="var(--font-mono), monospace"
                    letterSpacing="0.08em"
                  >
                    CHAAL TAKEOFF IMPULSE
                  </text>
                  <text
                    x="1000"
                    y="363"
                    fill="#06b6d4"
                    fontSize="13.5"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="700"
                  >
                    VELOCITY: 3.4 m/s
                  </text>
                </g>

                {/* 3. KNEE FLEXION: 90° */}
                <g>
                  <polyline
                    points="822,472 918,472 962,494"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="1.5"
                  />
                  <circle cx="962" cy="494" r="3" fill="#10b981" />
                  <rect
                    x="968"
                    y="474"
                    width="224"
                    height="42"
                    rx="4"
                    fill="#0d0e11"
                    stroke="#10b981"
                    strokeWidth="1.4"
                  />
                  <text
                    x="982"
                    y="491"
                    fill="#9ca3af"
                    fontSize="10"
                    fontFamily="var(--font-mono), monospace"
                    letterSpacing="0.08em"
                  >
                    BIOMECHANICAL LOCK
                  </text>
                  <text
                    x="982"
                    y="508"
                    fill="#10b981"
                    fontSize="13.5"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="700"
                  >
                    KNEE FLEXION: 90°
                  </text>
                </g>

                {/* Additional Left-Side Callout visible when dragged into Full AI Telemetry */}
                <g>
                  <polyline
                    points="562,468 456,468 416,492"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="1.5"
                  />
                  <circle cx="416" cy="492" r="3" fill="#10b981" />
                  <rect
                    x="188"
                    y="472"
                    width="222"
                    height="42"
                    rx="4"
                    fill="#0d0e11"
                    stroke="#10b981"
                    strokeWidth="1.4"
                  />
                  <text
                    x="202"
                    y="489"
                    fill="#9ca3af"
                    fontSize="10"
                    fontFamily="var(--font-mono), monospace"
                    letterSpacing="0.08em"
                  >
                    SYMMETRY DELTA: 0.4°
                  </text>
                  <text
                    x="202"
                    y="506"
                    fill="#10b981"
                    fontSize="13.5"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="700"
                  >
                    KNEE FLEXION: 90°
                  </text>
                </g>
              </svg>
            </div>

            {/* DRAGGABLE VERTICAL SPLIT DIVIDER & HANDLE */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Compare raw stage footage and AI skeleton telemetry"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(splitPercent)}
              onKeyDown={handleKeyDown}
              className={`absolute top-0 bottom-0 z-20 -translate-x-1/2 flex items-center justify-center focus:outline-none ${
                isDragging ? "" : "transition-[left] duration-200 ease-out"
              }`}
              style={{ left: `${splitPercent}%` }}
            >
              {/* Luminous Vertical Hairline */}
              <div className="w-[2px] h-full bg-primary shadow-[0_0_16px_rgba(245,130,32,0.8)]" />

              {/* Center Interactive < AI SKELETON > Badge Handle */}
              <div className="absolute top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-badge bg-primary text-text-onAccent font-mono text-[11px] font-bold tracking-wider uppercase whitespace-nowrap shadow-glow border border-[#ffba7a] flex items-center gap-1.5 select-none">
                <span>&lt; &gt;</span>
              </div>
            </div>

            {/* LIVE FLOATING HUD BADGES (Bottom Perimeter — Solid Dark Telemetry Cards) */}
            <div className="hidden md:grid absolute bottom-4 left-4 right-4 z-30 grid-cols-3 gap-3 pointer-events-none">
              <div className="hud-panel rounded-subtle px-3.5 py-2.5 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    DETECTED PHRASE
                  </div>
                  <div className="font-sans text-xs font-semibold text-text-primary mt-0.5">
                    Step: Chaal Leap &amp; Saap Clack
                  </div>
                </div>
                <Layers className="w-4 h-4 text-primary shrink-0" />
              </div>

              <div className="hud-panel rounded-subtle px-3.5 py-2.5 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    CADENCE LOCK
                  </div>
                  <div className="font-mono text-xs font-bold text-success mt-0.5 tabular-telemetry flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    Lead Sync: {syncJitter} Locked
                  </div>
                </div>
                <Activity className="w-4 h-4 text-success shrink-0" />
              </div>

              <div className="hud-panel rounded-subtle px-3.5 py-2.5 flex items-center justify-between">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                    PROP GEOMETRY
                  </div>
                  <div className="font-mono text-xs font-bold text-info mt-0.5 tabular-telemetry">
                    Prop Angle: 138° Symmetric
                  </div>
                </div>
                <Crosshair className="w-4 h-4 text-info shrink-0" />
              </div>
            </div>
          </div>

          {/* Mobile HUD Badges Strip (Below viewport on small screens so image stays unobstructed) */}
          <div className="grid md:hidden grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 bg-surface-dim border-t border-border-subtle">
            <div className="bg-container-low border border-border-subtle rounded-subtle px-3 py-2">
              <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                DETECTED PHRASE
              </div>
              <div className="text-xs font-semibold text-text-primary mt-0.5">
                Step: Chaal Leap &amp; Saap Clack
              </div>
            </div>
            <div className="bg-container-low border border-border-subtle rounded-subtle px-3 py-2">
              <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                CADENCE LOCK
              </div>
              <div className="font-mono text-xs font-bold text-success mt-0.5 tabular-telemetry">
                Lead Sync: {syncJitter} Locked
              </div>
            </div>
            <div className="bg-container-low border border-border-subtle rounded-subtle px-3 py-2">
              <div className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
                PROP GEOMETRY
              </div>
              <div className="font-mono text-xs font-bold text-info mt-0.5 tabular-telemetry">
                Prop Angle: 138° Symmetric
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
