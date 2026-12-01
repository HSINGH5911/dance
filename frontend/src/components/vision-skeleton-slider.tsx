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

// Exact anatomical keypoints calibrated to actual.JPG (500x752) centered in 1376x768 viewport
const JOINTS = {
  turlaCrest: { x: 705, y: 122 },
  headTop: { x: 678, y: 162 },
  nose: { x: 679, y: 207 },
  eyeR: { x: 666, y: 196 },
  eyeL: { x: 691, y: 196 },
  earR: { x: 649, y: 207 },
  earL: { x: 710, y: 207 },
  neck: { x: 682, y: 264 },
  shoulderR: { x: 625, y: 280 },
  shoulderL: { x: 742, y: 276 },
  elbowR: { x: 594, y: 396 },
  elbowL: { x: 786, y: 374 },
  wristR: { x: 564, y: 372 },
  wristL: { x: 774, y: 320 },
  handR: { x: 552, y: 346 },
  handL: { x: 766, y: 290 },
  spineMid: { x: 684, y: 362 },
  pelvis: { x: 675, y: 454 },
  hipR: { x: 632, y: 456 },
  hipL: { x: 718, y: 454 },
  kneeR: { x: 558, y: 512 },
  kneeL: { x: 724, y: 588 },
  ankleR: { x: 582, y: 718 },
  ankleL: { x: 714, y: 730 },
  heelR: { x: 602, y: 730 },
  heelL: { x: 710, y: 750 },
  toeR: { x: 548, y: 760 },
  toeL: { x: 754, y: 764 },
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
  // Legs (Emerald lifted Chaal knee & grounded stance axis)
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

// Calibrated Khunda shaft landmarks (viewer left tip to curved finial)
const KHUNDA_NODES: Array<[number, number]> = [
  [438, 374],
  [552, 345],
  [636, 323],
  [766, 290],
  [790, 283],
  [904, 254],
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
              Drag the split handle across any uploaded frame to see the exact knee bend, arm elevation, and Khunda prop angle behind every move — so you learn clean form on the first try.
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
                TIMESTAMP: <strong className="text-text-primary">01:24.4</strong>
              </span>
              <span>
                TEMPO: <strong className="text-info">168 BPM</strong>
              </span>
              <span>
                BEAT: <strong className="text-primary">COUNT 4</strong>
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
                KHUNDA AXIS {showPropLattice ? "ON" : "OFF"}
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
            className="relative w-full aspect-[1376/768] select-none touch-none cursor-ew-resize overflow-hidden bg-[#09080f]"
          >
            {/* BASE LAYER (LEFT): High-Definition Stage Photograph */}
            <div className="absolute inset-0 bg-[#09080f]">
              {/* Subtle ambient stage curtain backdrop extending horizontal edges seamlessly */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/actual.JPG"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="absolute inset-0 w-full h-full object-fill blur-2xl opacity-45 brightness-[0.42] pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#09080f] via-transparent to-[#09080f] pointer-events-none" />
              {/* Crisp centered portrait stage frame (exact 500x752 fit inside 1376x768) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/actual.JPG"
                alt="Bhangra dancer performing single-leg Chaal knee lift holding angled Khunda staff on stage"
                draggable={false}
                className="relative h-full w-auto mx-auto pointer-events-none"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
                }}
              />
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
                src="/images/actual.JPG"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="relative h-full w-auto mx-auto pointer-events-none opacity-[0.16] grayscale contrast-150 brightness-75"
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
                }}
              />

              {/* Orthographic Calibration Grid */}
              <div className="absolute inset-0 telemetry-grid-fine pointer-events-none" />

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

                {/* Floor Ground Plane + Center-of-Mass Reference */}
                <line
                  x1="380"
                  y1="758"
                  x2="996"
                  y2="758"
                  stroke="rgba(6, 182, 212, 0.35)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                {/* Center-of-Mass Vertical Axis */}
                <line
                  x1="682"
                  y1="108"
                  x2="682"
                  y2="758"
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />

                {/* Bounding Box Corner Brackets around Dancer */}
                <g stroke="rgba(245, 130, 32, 0.45)" strokeWidth="2" fill="none">
                  <path d="M 424 136 L 424 108 L 452 108" />
                  <path d="M 922 136 L 922 108 L 894 108" />
                  <path d="M 424 734 L 424 762 L 452 762" />
                  <path d="M 922 734 L 922 762 L 894 762" />
                </g>

                {/* Prop Tracking: Khunda Staff Axis & Nodes */}
                {showPropLattice && (
                  <g filter="url(#glowCyan)" opacity="0.94">
                    {/* Primary Khunda Axis Line */}
                    <line
                      x1={KHUNDA_NODES[0][0]}
                      y1={KHUNDA_NODES[0][1]}
                      x2={KHUNDA_NODES[KHUNDA_NODES.length - 1][0]}
                      y2={KHUNDA_NODES[KHUNDA_NODES.length - 1][1]}
                      stroke="#06b6d4"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    {/* Parallel calibration guide rail */}
                    <line
                      x1={KHUNDA_NODES[0][0]}
                      y1={KHUNDA_NODES[0][1] - 10}
                      x2={KHUNDA_NODES[KHUNDA_NODES.length - 1][0]}
                      y2={KHUNDA_NODES[KHUNDA_NODES.length - 1][1] - 10}
                      stroke="rgba(6, 182, 212, 0.45)"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                    {/* Horizontal Datum & 14.4 deg Tilt Arc from Left Palm */}
                    <line
                      x1="766"
                      y1="290"
                      x2="904"
                      y2="290"
                      stroke="rgba(6, 182, 212, 0.45)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <path
                      d="M 852 290 A 86 86 0 0 0 849 268"
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="2"
                    />
                    {/* Tracked Khunda Landmarks (Tips, Grips, Pompoms) */}
                    {KHUNDA_NODES.map((pt, i) => (
                      <g key={`khunda-${i}`}>
                        <circle
                          cx={pt[0]}
                          cy={pt[1]}
                          r={i === 0 || i === KHUNDA_NODES.length - 1 ? 6.5 : 4.2}
                          fill="#0d0e11"
                          stroke="#06b6d4"
                          strokeWidth="1.8"
                        />
                        {(i === 0 || i === KHUNDA_NODES.length - 1) && (
                          <circle
                            cx={pt[0]}
                            cy={pt[1]}
                            r="11"
                            fill="none"
                            stroke="rgba(6, 182, 212, 0.45)"
                            strokeWidth="1.2"
                          />
                        )}
                      </g>
                    ))}
                    <rect
                      x="764"
                      y="174"
                      width="156"
                      height="24"
                      rx="3"
                      fill="#0d0e11"
                      stroke="rgba(6, 182, 212, 0.55)"
                    />
                    <text
                      x="774"
                      y="190"
                      fill="#06b6d4"
                      fontSize="11"
                      fontFamily="var(--font-mono), monospace"
                      fontWeight="600"
                    >
                      KHUNDA AXIS: 14.4°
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
                  cx="679"
                  cy="204"
                  rx="34"
                  ry="44"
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
                    {/* Right Lifted Knee (Viewer Left) 92 deg Chaal Flexion Arc */}
                    <path
                      d="M 592 486 A 42 42 0 0 1 564 554"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                      filter="url(#glowEmerald)"
                    />
                    {/* Left Standing Knee (Viewer Right) Alignment Arc */}
                    <path
                      d="M 722 548 A 40 40 0 0 1 721 628"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.2"
                      strokeDasharray="4 3"
                      filter="url(#glowEmerald)"
                    />
                    {/* Left Elbow Khunda Stabilization Arc */}
                    <path
                      d="M 767 332 A 46 46 0 0 1 776 329"
                      fill="none"
                      stroke="#f58220"
                      strokeWidth="2.8"
                      filter="url(#glowAmber)"
                    />
                  </g>
                )}

                {/* Kinetic Velocity Vectors */}
                {showVectors && (
                  <g>
                    {/* Upward Chaal Knee Drive Vector (Viewer Left) */}
                    <line
                      x1="558"
                      y1="512"
                      x2="558"
                      y2="434"
                      stroke="#06b6d4"
                      strokeWidth="2.8"
                      markerEnd="url(#arrowCyan)"
                      filter="url(#glowCyan)"
                    />
                    {/* Khunda Finial Rotational Lift Vector (Viewer Right) */}
                    <line
                      x1="904"
                      y1="254"
                      x2="942"
                      y2="210"
                      stroke="#f58220"
                      strokeWidth="2.4"
                      markerEnd="url(#arrowAmber)"
                      filter="url(#glowAmber)"
                    />
                    {/* Left Palm Stabilizer Vector */}
                    <line
                      x1="766"
                      y1="290"
                      x2="824"
                      y2="246"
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
                {/* 1. KHUNDA TILT ANGLE: 14.4° */}
                <g>
                  <polyline
                    points="904,254 946,254 978,236"
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="1.5"
                  />
                  <circle cx="978" cy="236" r="3" fill="#06b6d4" />
                  <rect
                    x="984"
                    y="216"
                    width="222"
                    height="40"
                    rx="4"
                    fill="#0d0e11"
                    stroke="#06b6d4"
                    strokeWidth="1.4"
                  />
                  <text
                    x="998"
                    y="232"
                    fill="#9ca3af"
                    fontSize="10"
                    fontFamily="var(--font-mono), monospace"
                    letterSpacing="0.08em"
                  >
                    KHUNDA PROP AXIS
                  </text>
                  <text
                    x="998"
                    y="249"
                    fill="#06b6d4"
                    fontSize="13.5"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="700"
                  >
                    TILT ANGLE: 14.4°
                  </text>
                </g>

                {/* 2. LEFT ARM ELBOW LOCK: 64° */}
                <g>
                  <polyline
                    points="786,374 934,374 978,358"
                    fill="none"
                    stroke="#f58220"
                    strokeWidth="1.5"
                  />
                  <circle cx="978" cy="358" r="3" fill="#f58220" />
                  <rect
                    x="984"
                    y="338"
                    width="222"
                    height="40"
                    rx="4"
                    fill="#0d0e11"
                    stroke="#f58220"
                    strokeWidth="1.4"
                  />
                  <text
                    x="998"
                    y="354"
                    fill="#9ca3af"
                    fontSize="10"
                    fontFamily="var(--font-mono), monospace"
                    letterSpacing="0.08em"
                  >
                    LEFT ARM STABILIZATION
                  </text>
                  <text
                    x="998"
                    y="371"
                    fill="#f58220"
                    fontSize="13.5"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="700"
                  >
                    ELBOW LOCK: 64°
                  </text>
                </g>


                {/* Additional Left-Side Callout visible when dragged into Full AI Telemetry */}
                <g>
                  <polyline
                    points="558,512 452,512 414,492"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="1.5"
                  />
                  <circle cx="414" cy="492" r="3" fill="#10b981" />
                  <rect
                    x="186"
                    y="472"
                    width="222"
                    height="42"
                    rx="4"
                    fill="#0d0e11"
                    stroke="#10b981"
                    strokeWidth="1.4"
                  />
                  <text
                    x="200"
                    y="489"
                    fill="#9ca3af"
                    fontSize="10"
                    fontFamily="var(--font-mono), monospace"
                    letterSpacing="0.08em"
                  >
                    CHAAL KNEE DRIVE
                  </text>
                  <text
                    x="200"
                    y="506"
                    fill="#10b981"
                    fontSize="13.5"
                    fontFamily="var(--font-mono), monospace"
                    fontWeight="700"
                  >
                    KNEE LIFT: 92°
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
                <span>&lt;&gt;</span>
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
                    Step: Chaal Khunda Lift &amp; Groove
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
                    Khunda Axis: 14.4° Locked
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
                Step: Chaal Khunda Lift &amp; Groove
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
                Khunda Axis: 14.4° Locked
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
