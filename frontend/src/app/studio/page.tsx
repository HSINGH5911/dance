"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Crosshair,
  Pause,
  Play,
  Repeat,
  Server,
  Sliders,
  UploadCloud,
} from "lucide-react";
import { SystemTelemetry } from "@/components/system-telemetry";

interface PhraseSpec {
  id: string;
  name: string;
  section: string;
  bpm: number;
  prop: string;
  targetKnee: number;
  targetArm: number;
  matchScore: number;
  c1to4: string;
  c5to8: string;
}

const PHRASES: PhraseSpec[] = [
  {
    id: "chaal",
    name: "Chaal Leap & Saap Clack",
    section: "PHRASE 01 // 8-COUNT",
    bpm: 168,
    prop: "Saap (138° Symmetric Expansion)",
    targetKnee: 90,
    targetArm: 135,
    matchScore: 98,
    c1to4:
      "Snap Saap open to 138° on count 1 dagga hit; hit bilateral 90° knee flexion at takeoff apex on count 4.",
    c5to8:
      "Land cushioned onto balls of feet with upright chest; close Saap sharply on count 7 into shoulder-bounce reset.",
  },
  {
    id: "dhamaal",
    name: "Dhamaal Step-Hop",
    section: "PHRASE 02 // 8-COUNT",
    bpm: 176,
    prop: "Open Hands (Muthiyan)",
    targetKnee: 90,
    targetArm: 142,
    matchScore: 96,
    c1to4:
      "Elevate right knee to 90 degrees on count 1 with synchronized shoulder bounce; drive both arms upwards with wrists angled inward.",
    c5to8:
      "Alternate onto left leg with continuous dhol tempo; hold core posture erect with zero lumbar slouch across counts 5–8.",
  },
  {
    id: "jhummar",
    name: "Jhummar 16-Beat Sway",
    section: "PHRASE 03 // 8-COUNT",
    bpm: 148,
    prop: "Khunda (45° Vertical Pitch)",
    targetKnee: 84,
    targetArm: 118,
    matchScore: 95,
    c1to4:
      "Drop weight into grounded sway on count 1; hold Khunda hook aligned at 45° forward tilt across front-row line.",
    c5to8:
      "Extend torso sway into half-turn transition on count 6 without breaking horizontal floor spacing symmetry.",
  },
  {
    id: "mirza",
    name: "Mirza Kato Diagonal",
    section: "PHRASE 04 // 8-COUNT",
    bpm: 162,
    prop: "Kato (Synced Clapper Snap)",
    targetKnee: 92,
    targetArm: 130,
    matchScore: 93,
    c1to4:
      "Execute crisp diagonal cross on count 1–3; trigger Kato clapper snap precisely on count 4 dhol accent.",
    c5to8:
      "Lock back-row line into V-formation on count 7; maintain <15ms timing spread across wings.",
  },
];

interface RosterDancer {
  id: string;
  name: string;
  position: string;
  syncMs: number;
  kneeDeg: number;
  armDeg: number;
  propDeg: number;
}

const ROSTER: RosterDancer[] = [
  { id: "D01", name: "Harpreet G.", position: "Lead Center", syncMs: 4, kneeDeg: 90, armDeg: 135, propDeg: 138 },
  { id: "D02", name: "Simran K.", position: "Front Left", syncMs: 9, kneeDeg: 91, armDeg: 136, propDeg: 137 },
  { id: "D03", name: "Arjun S.", position: "Front Right", syncMs: 11, kneeDeg: 89, armDeg: 134, propDeg: 139 },
  { id: "D04", name: "Meera D.", position: "Mid Left", syncMs: 14, kneeDeg: 92, armDeg: 133, propDeg: 136 },
  { id: "D05", name: "Kabir B.", position: "Mid Center", syncMs: 8, kneeDeg: 90, armDeg: 135, propDeg: 138 },
  { id: "D07", name: "Rohan M.", position: "Wing Right", syncMs: 64, kneeDeg: 106, armDeg: 121, propDeg: 122 },
  { id: "D11", name: "Dev P.", position: "Back Right", syncMs: 53, kneeDeg: 101, armDeg: 126, propDeg: 128 },
];

export default function TelemetryStudioPage() {
  const [selectedPhrase, setSelectedPhrase] = useState<PhraseSpec>(PHRASES[0]);
  const [selectedDancer, setSelectedDancer] = useState<RosterDancer>(ROSTER[0]);
  const [activeCount, setActiveCount] = useState<number>(4);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [slowMo, setSlowMo] = useState<boolean>(false);
  const [showSkeleton, setShowSkeleton] = useState<boolean>(true);
  const [showDiagnostics, setShowDiagnostics] = useState<boolean>(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const baseMs = (60 / selectedPhrase.bpm) * 1000;
    const intervalMs = Math.round(slowMo ? baseMs * 2 : baseMs);
    const id = setInterval(() => {
      setActiveCount((c) => (c % 8) + 1);
    }, intervalMs);
    return () => clearInterval(id);
  }, [isPlaying, selectedPhrase.bpm, slowMo]);

  const isDesync = selectedDancer.syncMs > 50;

  return (
    <main className="min-h-screen bg-surface flex flex-col">
      {/* Studio Top Bar */}
      <header className="border-b border-border-subtle bg-surface-dim px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-1.5 rounded-subtle bg-container-low hover:bg-container-high border border-border-subtle text-text-secondary hover:text-text-primary transition-colors"
            title="Back to Landing Page"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="w-8 h-8 rounded-[6px] bg-primary flex items-center justify-center font-display font-bold text-surface-dim text-sm">
            B/
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-base tracking-tight text-text-primary">
                BHANGRA AI
              </span>
              <span className="text-[10px] font-mono tracking-widest uppercase bg-container-high px-1.5 py-0.5 rounded-badge text-primary border border-border-accent/40 font-semibold">
                TELEMETRY STUDIO
              </span>
            </div>
            <p className="text-[11px] font-mono text-text-muted">
              BRUIN PRELIMS DRESS REHEARSAL // CAM 01 + 02 SYNCED
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs tabular-telemetry">
          <div className="hidden xl:flex items-center gap-4 text-text-secondary">
            <span>
              BPM: <strong className="text-text-primary font-bold">{selectedPhrase.bpm}</strong>
            </span>
            <span className="text-border-subtle">|</span>
            <span>
              PHRASE: <strong className="text-text-primary font-bold">{selectedPhrase.id.toUpperCase()} (8c)</strong>
            </span>
            <span className="text-border-subtle">|</span>
            <span className="flex items-center gap-1.5 text-success">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              LOCK 98.4%
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowDiagnostics((v) => !v)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-container-low hover:bg-container-high border border-border-medium text-text-secondary hover:text-text-primary rounded-subtle text-xs transition-colors"
          >
            <Server className="w-3.5 h-3.5 text-info" />
            <span>SERVICES</span>
          </button>

          <label className="cursor-pointer flex items-center gap-2 px-3.5 py-1.5 bg-primary hover:bg-primary-hover text-text-onAccent rounded-subtle font-sans font-semibold text-xs transition duration-fast shadow-glow">
            <UploadCloud className="w-4 h-4" />
            <span>UPLOAD TAPE</span>
            <input
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setUploadNotice(`Queued "${file.name}" for 33-keypoint pose & dhol transient analysis.`);
                }
              }}
            />
          </label>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {uploadNotice && (
          <div className="bg-success/10 border border-success/40 rounded-subtle px-4 py-2.5 flex items-center justify-between font-mono text-xs text-success">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {uploadNotice}
            </span>
            <button
              type="button"
              onClick={() => setUploadNotice(null)}
              className="text-text-secondary hover:text-text-primary text-[11px]"
            >
              DISMISS
            </button>
          </div>
        )}

        {/* Collapsible Backend Service Telemetry (FastAPI / Postgres / Redis / MinIO) */}
        {showDiagnostics && <SystemTelemetry />}

        {/* Domain Pattern 1: Interactive 8-Count Cadence Scrubber */}
        <section className="bg-container-low border border-border-medium rounded-card p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-mono uppercase tracking-wider text-text-secondary flex items-center gap-2 font-semibold">
                <Activity className="w-4 h-4 text-primary" />
                8-Count Cadence Visualizer
              </span>
              <div className="flex items-center gap-1">
                {PHRASES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedPhrase(p);
                      setActiveCount(1);
                    }}
                    className={`px-2 py-0.5 rounded-badge font-mono text-[10px] uppercase transition-colors ${
                      selectedPhrase.id === p.id
                        ? "bg-primary text-text-onAccent font-bold"
                        : "bg-surface-dim text-text-muted hover:text-text-primary border border-border-subtle"
                    }`}
                  >
                    {p.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 font-mono text-[11px] tabular-telemetry">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="px-2.5 py-1 rounded-badge bg-container-high hover:bg-container-highest text-text-primary border border-border-subtle flex items-center gap-1"
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isPlaying ? "PAUSE" : "PLAY"}
              </button>
              <button
                type="button"
                onClick={() => setSlowMo((s) => !s)}
                className={`px-2.5 py-1 rounded-badge border flex items-center gap-1 ${
                  slowMo
                    ? "bg-primary/15 border-primary/50 text-primary font-bold"
                    : "bg-container-high border-border-subtle text-text-secondary"
                }`}
              >
                <Repeat className="w-3 h-3" />
                {slowMo ? "0.5x DRILL" : "1.0x SYNC"}
              </button>
              <span className="text-text-muted hidden sm:inline">
                COUNT <strong className="text-primary">{activeCount}.0</strong> OF 8.0
              </span>
            </div>
          </div>

          {/* 8-Segment Interactive Grid */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => {
              const isActive = count === activeCount;
              const isPast = count < activeCount;
              return (
                <button
                  key={count}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveCount(count);
                  }}
                  className={`relative p-3 rounded-subtle border text-center font-mono transition-all duration-fast tabular-telemetry ${
                    isActive
                      ? "bg-container-highest border-primary shadow-glow text-primary font-bold"
                      : isPast
                      ? "bg-container border-border-medium text-text-secondary"
                      : "bg-surface-dim border-border-subtle text-text-muted hover:border-border-medium"
                  }`}
                >
                  <div className="text-xs font-semibold">C{count}</div>
                  <div className="text-[10px] mt-1 opacity-75">
                    {count % 2 === 1 ? "DHOL" : "TAAL"}
                  </div>
                  {isActive && (
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rotate-45" />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Main Viewport + Choreography & Roster Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 8 Columns: Interactive Pose Telemetry Viewport */}
          <div className="lg:col-span-8 space-y-4">
            <div className="relative aspect-[1376/768] bg-[#07080b] border border-border-medium rounded-card overflow-hidden flex flex-col justify-between p-4">
              {/* Stage Visual */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/bhangra-leap-saap.jpg"
                alt="Stage rehearsal telemetry viewport"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
                  showSkeleton ? "opacity-45" : "opacity-100"
                }`}
              />

              {/* Toggleable Wireframe Grid + Skeleton Overlay */}
              {showSkeleton && (
                <>
                  <div className="absolute inset-0 telemetry-grid-fine pointer-events-none" />
                  <svg
                    viewBox="0 0 1376 768"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <g stroke={isDesync ? "#ef4444" : "#f58220"} strokeWidth="3.5" strokeLinecap="round">
                      <line x1="690" y1="184" x2="692" y2="392" />
                      <line x1="628" y1="224" x2="754" y2="224" />
                      <line x1="628" y1="224" x2="566" y2="198" />
                      <line x1="566" y1="198" x2="502" y2="138" />
                      <line x1="754" y1="224" x2="816" y2="198" />
                      <line x1="816" y1="198" x2="882" y2="146" />
                    </g>
                    <g stroke={isDesync ? "#ef4444" : "#10b981"} strokeWidth="3.5" strokeLinecap="round">
                      <line x1="638" y1="392" x2="562" y2="468" />
                      <line x1="562" y1="468" x2="652" y2="522" />
                      <line x1="748" y1="392" x2="822" y2="472" />
                      <line x1="822" y1="472" x2="726" y2="522" />
                    </g>
                    {[
                      [690, 184],
                      [628, 224],
                      [754, 224],
                      [566, 198],
                      [816, 198],
                      [502, 138],
                      [882, 146],
                      [638, 392],
                      [748, 392],
                      [562, 468],
                      [822, 472],
                      [652, 522],
                      [726, 522],
                    ].map(([x, y], i) => (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="6"
                        fill="#090a0c"
                        stroke={isDesync ? "#ef4444" : "#06b6d4"}
                        strokeWidth="2.5"
                      />
                    ))}
                  </svg>
                </>
              )}

              {/* HUD Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 z-10">
                <div className="flex items-center gap-2">
                  <span className="hud-panel px-2.5 py-1 rounded-badge text-[11px] font-mono text-text-primary flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
                    {selectedDancer.id} // {selectedDancer.name.toUpperCase()} ({selectedDancer.position.toUpperCase()})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSkeleton((s) => !s)}
                    className={`px-2.5 py-1 rounded-badge text-[11px] font-mono border transition-colors ${
                      showSkeleton
                        ? "bg-primary text-text-onAccent border-primary font-bold"
                        : "hud-panel text-text-secondary"
                    }`}
                  >
                    SKELETON {showSkeleton ? "ON" : "OFF"}
                  </button>
                </div>

                <span className="hud-panel px-2.5 py-1 rounded-badge text-[11px] font-mono text-text-secondary tabular-telemetry">
                  01:24.{activeCount} / 07:45.0
                </span>
              </div>

              {/* HUD Bottom Telemetry Bar */}
              <div className="hud-panel p-3 rounded-subtle flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-text-secondary z-10 tabular-telemetry">
                <div className="flex flex-wrap items-center gap-4">
                  <span>
                    KNEE FLEXION:{" "}
                    <strong className={isDesync ? "text-danger font-bold" : "text-success font-bold"}>
                      {selectedDancer.kneeDeg}° / {selectedPhrase.targetKnee}°
                    </strong>
                  </span>
                  <span>
                    ARM ELEVATION:{" "}
                    <strong className="text-text-primary font-bold">
                      {selectedDancer.armDeg}°
                    </strong>
                  </span>
                  <span>
                    SYNC OFFSET:{" "}
                    <strong className={isDesync ? "text-danger font-bold" : "text-success font-bold"}>
                      +{selectedDancer.syncMs}ms
                    </strong>
                  </span>
                </div>
                <span className="text-info font-semibold flex items-center gap-1.5">
                  <Crosshair className="w-3.5 h-3.5" />
                  PROP: {selectedDancer.propDeg}°
                </span>
              </div>
            </div>

            {/* Roster Sync Strip */}
            <div className="bg-container-low border border-border-medium rounded-card p-4 space-y-3">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-text-secondary uppercase tracking-wider font-semibold">
                  LINEUP TELEMETRY AUDIT (CLICK DANCER TO ISOLATE)
                </span>
                <span className="text-danger text-[11px]">
                  2 FLAGGED &gt;50MS DRIFT
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {ROSTER.map((d) => {
                  const flagged = d.syncMs > 50;
                  const active = d.id === selectedDancer.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDancer(d)}
                      className={`p-2.5 rounded-subtle border text-left font-mono transition-colors tabular-telemetry ${
                        active
                          ? "bg-container-highest border-primary"
                          : flagged
                          ? "bg-danger/10 border-danger/40 hover:border-danger"
                          : "bg-surface-dim border-border-subtle hover:border-border-medium"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-text-primary">{d.id}</span>
                        {flagged && <AlertTriangle className="w-3 h-3 text-danger" />}
                      </div>
                      <div className="text-[11px] text-text-secondary truncate mt-0.5">
                        {d.name}
                      </div>
                      <div
                        className={`text-xs font-bold mt-1 ${
                          flagged ? "text-danger" : "text-success"
                        }`}
                      >
                        +{d.syncMs}ms
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Choreography Card */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-container border border-border-medium rounded-card p-5 space-y-4 shadow-card">
              <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                <div>
                  <span className="text-[11px] font-mono tracking-widest uppercase text-primary font-semibold">
                    {selectedPhrase.section}
                  </span>
                  <h2 className="font-display text-lg font-bold text-text-primary mt-0.5">
                    {selectedPhrase.name}
                  </h2>
                </div>
                <span className="px-2 py-0.5 rounded-badge bg-success/10 text-success text-[11px] font-mono font-semibold border border-success/20 tabular-telemetry">
                  {selectedPhrase.matchScore}% MATCH
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-[11px] font-mono text-text-muted uppercase">
                    Prop Requirement
                  </span>
                  <div className="text-text-primary font-sans font-medium mt-0.5">
                    {selectedPhrase.prop}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-text-muted uppercase">
                    Counts 1–4 Execution
                  </span>
                  <p className="text-text-secondary text-xs leading-relaxed mt-0.5">
                    {selectedPhrase.c1to4}
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-text-muted uppercase">
                    Counts 5–8 Execution
                  </span>
                  <p className="text-text-secondary text-xs leading-relaxed mt-0.5">
                    {selectedPhrase.c5to8}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-border-subtle flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSlowMo(true);
                    setIsPlaying(true);
                  }}
                  className="flex-1 py-2 bg-container-high hover:bg-container-highest text-text-primary rounded-subtle font-sans text-xs font-semibold transition duration-fast border border-border-subtle flex items-center justify-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  0.5x Drill Loop
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDancer(ROSTER[0])}
                  className="flex-1 py-2 bg-primary/15 hover:bg-primary/25 text-primary border border-border-accent/40 rounded-subtle font-sans text-xs font-semibold transition duration-fast flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Compare Lead
                </button>
              </div>
            </div>

            {isDesync && (
              <div className="bg-danger/10 border border-danger/50 rounded-card p-4 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-danger uppercase">
                  <AlertTriangle className="w-4 h-4" />
                  DESYNC FLAG // +{selectedDancer.syncMs}ms LAG
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {selectedDancer.name} ({selectedDancer.position}) exceeds the 50ms competition synchronization threshold on {selectedPhrase.name}. Engage 0.5x Drill Loop to align takeoff impulse.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
