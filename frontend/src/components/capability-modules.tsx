"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  AudioWaveform,
  Grid3X3,
  Pause,
  Play,
  Repeat,
  Timer,
} from "lucide-react";

const PHRASE_DATA = {
  Chaal: {
    bpm: 168,
    bars: [94, 42, 78, 56, 98, 38, 84, 60],
    sub: "Dhol Dagga Downbeat // 16-Count Opening",
  },
  Dhamaal: {
    bpm: 176,
    bars: [96, 62, 92, 66, 98, 58, 90, 74],
    sub: "High-Knee Double Hop // Peak Tempo",
  },
  Jhummar: {
    bpm: 148,
    bars: [88, 34, 62, 48, 86, 36, 64, 52],
    sub: "16-Beat Sway Cadence // Shoulder Roll",
  },
  Mirza: {
    bpm: 162,
    bars: [92, 50, 86, 44, 94, 48, 82, 54],
    sub: "Kato Snap & Diagonal Cross",
  },
} as const;

type PhraseKey = keyof typeof PHRASE_DATA;

interface DancerNode {
  id: string;
  label: string;
  row: "FRONT" | "MID" | "BACK";
  x: number;
  y: number;
  saapCm: number;
  khundaDeg: number;
  syncMs: number;
  spacingDeltaCm: number;
}

const FORMATION_DANCERS: DancerNode[] = [
  { id: "D01", label: "Lead Center", row: "FRONT", x: 50, y: 24, saapCm: 118, khundaDeg: 44, syncMs: 4, spacingDeltaCm: 1.2 },
  { id: "D02", label: "Front L1", row: "FRONT", x: 28, y: 30, saapCm: 117, khundaDeg: 45, syncMs: 9, spacingDeltaCm: 1.8 },
  { id: "D03", label: "Front R1", row: "FRONT", x: 72, y: 30, saapCm: 119, khundaDeg: 44, syncMs: 11, spacingDeltaCm: 1.4 },
  { id: "D04", label: "Wing Left", row: "MID", x: 14, y: 54, saapCm: 116, khundaDeg: 46, syncMs: 14, spacingDeltaCm: 2.3 },
  { id: "D05", label: "Mid L1", row: "MID", x: 38, y: 54, saapCm: 118, khundaDeg: 45, syncMs: 8, spacingDeltaCm: 1.1 },
  { id: "D06", label: "Mid R1", row: "MID", x: 62, y: 54, saapCm: 117, khundaDeg: 45, syncMs: 12, spacingDeltaCm: 1.6 },
  { id: "D07", label: "Wing Right", row: "MID", x: 86, y: 54, saapCm: 109, khundaDeg: 38, syncMs: 64, spacingDeltaCm: 9.4 },
  { id: "D08", label: "Back L2", row: "BACK", x: 20, y: 78, saapCm: 116, khundaDeg: 44, syncMs: 19, spacingDeltaCm: 2.7 },
  { id: "D09", label: "Back L1", row: "BACK", x: 40, y: 78, saapCm: 118, khundaDeg: 45, syncMs: 15, spacingDeltaCm: 2.0 },
  { id: "D10", label: "Back R1", row: "BACK", x: 60, y: 78, saapCm: 117, khundaDeg: 45, syncMs: 13, spacingDeltaCm: 1.9 },
  { id: "D11", label: "Back R2", row: "BACK", x: 80, y: 78, saapCm: 115, khundaDeg: 43, syncMs: 22, spacingDeltaCm: 3.1 },
  { id: "D12", label: "Anchor Center", row: "BACK", x: 50, y: 88, saapCm: 118, khundaDeg: 45, syncMs: 10, spacingDeltaCm: 1.5 },
];

const DRIFT_CLIPS = [
  {
    id: "CLIP-04",
    dancer: "D07 // Wing Right",
    phrase: "Dhamaal Transition (C5–C8)",
    timecode: "01:12.6",
    driftMs: "+64ms",
    detail: "Saap expansion apex delayed by 4 frames at 60fps.",
  },
  {
    id: "CLIP-09",
    dancer: "D11 // Back R2",
    phrase: "Khunda Diagonal Cross",
    timecode: "02:04.2",
    driftMs: "+53ms",
    detail: "Left foot strike trails lead dhol transient by 3.2 frames.",
  },
];

export function CapabilityModules() {
  // Card 1 State: 8-Count & Dhol Sync
  const [selectedPhrase, setSelectedPhrase] = useState<PhraseKey>("Chaal");
  const [activeBeat, setActiveBeat] = useState<number>(3);
  const [playingBeats, setPlayingBeats] = useState<boolean>(true);

  useEffect(() => {
    if (!playingBeats) return;
    const msPerBeat = Math.round((60 / PHRASE_DATA[selectedPhrase].bpm) * 1000);
    const id = setInterval(() => {
      setActiveBeat((b) => (b + 1) % 8);
    }, msPerBeat);
    return () => clearInterval(id);
  }, [playingBeats, selectedPhrase]);

  // Card 2 State: Formation Grid
  const [selectedDancer, setSelectedDancer] = useState<DancerNode>(FORMATION_DANCERS[6]); // D07 highlighted by default to show anomaly detection

  // Card 3 State: Desync Loop Drill
  const [activeClipIdx, setActiveClipIdx] = useState<number>(0);
  const [slowMoLoop, setSlowMoLoop] = useState<boolean>(true);
  const [loopProgress, setLoopProgress] = useState<number>(0);

  useEffect(() => {
    const stepMs = slowMoLoop ? 70 : 35;
    const id = setInterval(() => {
      setLoopProgress((p) => (p + 2) % 100);
    }, stepMs);
    return () => clearInterval(id);
  }, [slowMoLoop]);

  const currentPhrase = PHRASE_DATA[selectedPhrase];
  const currentClip = DRIFT_CLIPS[activeClipIdx];
  const laggedProgress = (loopProgress + 88) % 100; // visual ~64ms lag behind lead

  return (
    <section id="telemetry" className="py-20 md:py-28 border-t border-border-subtle bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-badge bg-container-low border border-border-medium font-mono text-[11px] uppercase tracking-widest text-info">
              <Activity className="w-3.5 h-3.5" />
              <span>DOMAIN-ENGINEERED CAPABILITIES</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
              Engineered for Real Bhangra — From Solo Practice to 16-Dancer Sets.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-text-secondary max-w-md leading-relaxed">
            Built to help individual dancers break down any clip by Dhol acoustics and prop angles — and scale seamlessly to full collegiate team formation and sync audits.
          </p>
        </div>

        {/* 3 Interactive Capability Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CARD 1: Automated 8-Count & Dhol Transient Sync */}
          <article className="bg-container-low border border-border-medium rounded-card p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-info font-semibold flex items-center gap-1.5">
                  <AudioWaveform className="w-4 h-4" />
                  MODULE 01 // ACOUSTIC SYNC
                </span>
                <span className="font-mono text-[11px] text-text-muted tabular-telemetry">
                  {currentPhrase.bpm} BPM
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-text-primary">
                Automated 8-Count &amp; Dhol Transient Sync
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Auto-detects dhol chaal downbeats, segmenting routines into standard collegiate 8-count rehearsal phrases with zero manual timestamping.
              </p>
            </div>

            {/* Interactive Micro-Visualizer */}
            <div className="bg-surface-dim border border-border-subtle rounded-subtle p-4 space-y-3.5">
              {/* Phrase Tabs */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {(Object.keys(PHRASE_DATA) as PhraseKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setSelectedPhrase(key);
                        setActiveBeat(0);
                      }}
                      className={`px-2 py-1 rounded-badge font-mono text-[10px] uppercase tracking-wider transition-colors ${
                        selectedPhrase === key
                          ? "bg-container-highest text-primary border border-primary/40 font-semibold"
                          : "text-text-muted hover:text-text-primary"
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPlayingBeats((p) => !p)}
                  aria-label={playingBeats ? "Pause 8-count preview" : "Play 8-count preview"}
                  className="p-1.5 rounded-badge bg-container-high hover:bg-container-highest text-text-primary border border-border-subtle"
                >
                  {playingBeats ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                </button>
              </div>

              {/* Dhol Waveform + 8-Count Scrubber */}
              <div className="grid grid-cols-8 gap-1.5 items-end h-24 pt-2">
                {currentPhrase.bars.map((heightPct, idx) => {
                  const isActive = idx === activeBeat;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPlayingBeats(false);
                        setActiveBeat(idx);
                      }}
                      className="flex flex-col items-center gap-1.5 h-full justify-end group"
                    >
                      <div className="w-full flex-1 flex items-end justify-center">
                        <div
                          className={`w-full rounded-t-[2px] transition-all duration-fast ${
                            isActive
                              ? "bg-primary shadow-[0_0_10px_rgba(245,130,32,0.6)]"
                              : idx % 2 === 0
                              ? "bg-info/70 group-hover:bg-info"
                              : "bg-info/30 group-hover:bg-info/60"
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span
                        className={`font-mono text-[10px] tabular-telemetry w-full text-center py-0.5 rounded-[3px] border ${
                          isActive
                            ? "bg-primary text-text-onAccent border-primary font-bold"
                            : "bg-container-low text-text-muted border-border-subtle"
                        }`}
                      >
                        {idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-border-subtle font-mono text-[10px] text-text-muted tabular-telemetry">
                <span className="truncate">{currentPhrase.sub}</span>
                <span className="text-primary font-semibold shrink-0">
                  COUNT {activeBeat + 1}.0
                </span>
              </div>
            </div>
          </article>

          {/* CARD 2: Formation & Prop Telemetry Grid */}
          <article className="bg-container-low border border-border-medium rounded-card p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-primary font-semibold flex items-center gap-1.5">
                  <Grid3X3 className="w-4 h-4" />
                  MODULE 02 // SPATIAL VISION
                </span>
                <span className="font-mono text-[11px] text-success tabular-telemetry">
                  12 DANCERS TRACKED
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-text-primary">
                Formation &amp; Prop Telemetry Grid
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Computer vision calculates Saap expansion width, Khunda tilt angles, and floor spacing symmetry across all 12–16 dancers simultaneously.
              </p>
            </div>

            {/* Interactive Stage Formation Map */}
            <div className="bg-surface-dim border border-border-subtle rounded-subtle p-4 space-y-3">
              <div className="relative h-36 bg-[#090a0c] border border-border-subtle rounded-[6px] telemetry-grid-fine overflow-hidden">
                <div className="absolute top-1.5 left-2 font-mono text-[9px] uppercase tracking-widest text-text-muted">
                  STAGE FRONT (JUDGES)
                </div>
                {/* Center Stage Symmetry Line */}
                <div className="absolute top-0 bottom-0 left-1/2 w-px border-l border-dashed border-border-medium" />

                {FORMATION_DANCERS.map((d) => {
                  const isDrift = d.syncMs > 50;
                  const isSelected = selectedDancer.id === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDancer(d)}
                      onMouseEnter={() => setSelectedDancer(d)}
                      style={{ left: `${d.x}%`, top: `${d.y}%` }}
                      aria-label={`Inspect ${d.id} ${d.label}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center font-mono text-[8px] font-bold transition-transform duration-fast ${
                        isDrift
                          ? "bg-danger text-white ring-4 ring-danger/25"
                          : isSelected
                          ? "bg-primary text-text-onAccent ring-4 ring-primary/30 scale-110"
                          : "bg-success/20 text-success border border-success/70 hover:scale-110"
                      }`}
                    >
                      {d.id.slice(1)}
                    </button>
                  );
                })}
              </div>

              {/* Selected Dancer Live Readout */}
              <div className="grid grid-cols-3 gap-2 font-mono text-[10px] tabular-telemetry">
                <div className="bg-container-low border border-border-subtle rounded-[4px] p-2">
                  <div className="text-text-muted">DANCER</div>
                  <div className="text-text-primary font-bold truncate mt-0.5">
                    {selectedDancer.id} ({selectedDancer.row})
                  </div>
                </div>
                <div className="bg-container-low border border-border-subtle rounded-[4px] p-2">
                  <div className="text-text-muted">SAAP / KHUNDA</div>
                  <div className="text-info font-bold mt-0.5">
                    {selectedDancer.saapCm}cm / {selectedDancer.khundaDeg}°
                  </div>
                </div>
                <div className="bg-container-low border border-border-subtle rounded-[4px] p-2">
                  <div className="text-text-muted">SYNC DELTA</div>
                  <div
                    className={`font-bold mt-0.5 ${
                      selectedDancer.syncMs > 50 ? "text-danger" : "text-success"
                    }`}
                  >
                    +{selectedDancer.syncMs}ms
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* CARD 3: Desynchronization Detection & Loop Drills */}
          <article className="bg-container-low border border-border-medium rounded-card p-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-widest text-danger font-semibold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  MODULE 03 // DRIFT AUDIT
                </span>
                <span className="font-mono text-[11px] text-danger tabular-telemetry">
                  THRESHOLD &gt;50ms
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-text-primary">
                Desynchronization Detection &amp; Loop Drills
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                Flags any dancer lagging by &gt;50ms with automated time-coded clips and instant 0.5x slow-motion drill loops for targeted rehearsal fixes.
              </p>
            </div>

            {/* Interactive Flagged Clips + 0.5x Loop Drill Simulator */}
            <div className="bg-surface-dim border border-border-subtle rounded-subtle p-4 space-y-3">
              <div className="space-y-1.5">
                {DRIFT_CLIPS.map((clip, idx) => {
                  const active = idx === activeClipIdx;
                  return (
                    <button
                      key={clip.id}
                      type="button"
                      onClick={() => setActiveClipIdx(idx)}
                      className={`w-full text-left px-3 py-2 rounded-[5px] border transition-colors flex items-center justify-between gap-2 ${
                        active
                          ? "bg-danger/10 border-danger/50"
                          : "bg-container-low border-border-subtle hover:border-border-medium"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-[11px] font-semibold text-text-primary truncate">
                          {clip.dancer}
                        </div>
                        <div className="font-mono text-[10px] text-text-muted truncate">
                          {clip.timecode} • {clip.phrase}
                        </div>
                      </div>
                      <span className="px-1.5 py-0.5 rounded-badge bg-danger/20 border border-danger/40 font-mono text-[10px] font-bold text-danger tabular-telemetry shrink-0">
                        {clip.driftMs}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dual Sync Bar Comparator */}
              <div className="bg-[#090a0c] border border-border-subtle rounded-[5px] p-2.5 space-y-2 font-mono text-[10px]">
                <div className="flex items-center justify-between">
                  <span className="text-text-secondary flex items-center gap-1.5">
                    <Timer className="w-3 h-3 text-primary" />
                    DRILL LOOP COMPARISON
                  </span>
                  <button
                    type="button"
                    onClick={() => setSlowMoLoop((s) => !s)}
                    className={`px-2 py-0.5 rounded-badge border flex items-center gap-1 text-[10px] font-semibold transition-colors ${
                      slowMoLoop
                        ? "bg-primary/15 border-primary/50 text-primary"
                        : "bg-container-high border-border-subtle text-text-secondary"
                    }`}
                  >
                    <Repeat className="w-2.5 h-2.5" />
                    {slowMoLoop ? "0.5x LOOP" : "1.0x REALTIME"}
                  </button>
                </div>

                {/* Lead Track */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] text-text-muted">
                    <span>LEAD REFERENCE (D01)</span>
                    <span className="text-success">0ms LOCK</span>
                  </div>
                  <div className="h-1.5 bg-container-low rounded-full overflow-hidden relative">
                    <div
                      className="absolute top-0 bottom-0 w-8 bg-success rounded-full transition-all duration-75"
                      style={{ left: `calc(${loopProgress}% - 16px)` }}
                    />
                  </div>
                </div>

                {/* Lagging Dancer Track */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] text-text-muted">
                    <span>{currentClip.dancer.toUpperCase()}</span>
                    <span className="text-danger">{currentClip.driftMs} LAG</span>
                  </div>
                  <div className="h-1.5 bg-container-low rounded-full overflow-hidden relative">
                    <div
                      className="absolute top-0 bottom-0 w-8 bg-danger rounded-full transition-all duration-75"
                      style={{ left: `calc(${laggedProgress}% - 16px)` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
