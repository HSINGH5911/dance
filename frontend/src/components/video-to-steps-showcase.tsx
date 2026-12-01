"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Film,
  Footprints,
  Hand,
  Pause,
  Play,
  Repeat,
  Sparkles,
  UploadCloud,
} from "lucide-react";

interface StepBreakdownItem {
  id: string;
  index: string;
  timeRange: string;
  name: string;
  style: string;
  bpm: number;
  difficulty: "Core" | "Intermediate" | "Athletic";
  prop: string;
  kneeTarget: string;
  armTarget: string;
  footworkCue: string;
  upperBodyCue: string;
  counts1to4: string;
  counts5to8: string;
  beatAccents: string[];
}

const SAMPLE_STEPS: StepBreakdownItem[] = [
  {
    id: "chaal",
    index: "STEP 01",
    timeRange: "00:00 – 00:04",
    name: "Chaal Leap & Saap Clack",
    style: "CHAAL // 8-COUNT",
    bpm: 168,
    difficulty: "Athletic",
    prop: "Saap (138° Open)",
    kneeTarget: "90° Bilateral Tuck",
    armTarget: "135° High Expansion",
    footworkCue:
      "Push explosively off balls of feet on count 3; pull both knees cleanly toward 90° at the count 4 apex.",
    upperBodyCue:
      "Hold Saap wide at chest-to-shoulder height; snap open on the heavy dagga downbeat and close crisply on count 7.",
    counts1to4:
      "1: Step right & open Saap · 2: Prep bounce · 3: Drive upward · 4: Mid-air knee tuck & peak clack.",
    counts5to8:
      "5: Cushion landing on toes · 6: Reset shoulder bounce · 7: Snap Saap closed · 8: Pivot into next phrase.",
    beatAccents: ["OPEN", "SET", "DRIVE", "APEX", "LAND", "BOUNCE", "SNAP", "PIVOT"],
  },
  {
    id: "dhamaal",
    index: "STEP 02",
    timeRange: "00:04 – 00:08",
    name: "Dhamaal Double Step-Hop",
    style: "DHAMAAL // 8-COUNT",
    bpm: 176,
    difficulty: "Core",
    prop: "Open Hands (Muthiyan)",
    kneeTarget: "90° Alternating Lift",
    armTarget: "142° Overhead Drive",
    footworkCue:
      "Alternate crisp single-leg hops with the lifted thigh parallel to the floor—keep ankles springy, never flat-footed.",
    upperBodyCue:
      "Pump shoulders rhythmically on every odd beat while keeping chest lifted and wrists angled slightly inward.",
    counts1to4:
      "1: Right knee up 90° + arms high · 2: Hop on left · 3: Switch to left knee up · 4: Hop on right.",
    counts5to8:
      "5: Double shoulder pop right · 6: Drop & rebound · 7: Double shoulder pop left · 8: Square hips.",
    beatAccents: ["R-KNEE", "HOP", "L-KNEE", "HOP", "POP-R", "DROP", "POP-L", "RESET"],
  },
  {
    id: "jhummar",
    index: "STEP 03",
    timeRange: "00:08 – 00:12",
    name: "Jhummar Sway & Shoulder Roll",
    style: "JHUMMAR // 8-COUNT",
    bpm: 148,
    difficulty: "Intermediate",
    prop: "Khunda (45° Tilt)",
    kneeTarget: "84° Grounded Bend",
    armTarget: "118° Framed Sway",
    footworkCue:
      "Sink weight slightly lower into the knees so the sway glides smoothly across counts 1–3 before stepping through.",
    upperBodyCue:
      "Lead with the chest and shoulders rather than the arms; maintain a steady 45° forward tilt on the Khunda.",
    counts1to4:
      "1: Step right & drop weight · 2: Deep shoulder sway · 3: Transfer left · 4: Subtle heel tap.",
    counts5to8:
      "5: Open chest to diagonal · 6: Half-turn sweep · 7: Frame Khunda high · 8: Hold poise on beat.",
    beatAccents: ["STEP", "SWAY", "SHIFT", "TAP", "OPEN", "TURN", "FRAME", "HOLD"],
  },
  {
    id: "mirza",
    index: "STEP 04",
    timeRange: "00:12 – 00:16",
    name: "Mirza Diagonal & Kato Snap",
    style: "MIRZA // 8-COUNT",
    bpm: 162,
    difficulty: "Intermediate",
    prop: "Kato (Synced Clapper)",
    kneeTarget: "92° Cross Stride",
    armTarget: "130° Extended Hold",
    footworkCue:
      "Travel cleanly across the diagonal on counts 1–3 with tight hip alignment so landings stay balanced for the snap.",
    upperBodyCue:
      "Keep the Kato handle vertical and crisp—pull the clapper string right on the count 4 and count 8 dhol accents.",
    counts1to4:
      "1: Cross right foot forward · 2: Slide left behind · 3: Plant wide stance · 4: Pull Kato snap.",
    counts5to8:
      "5: Mirror cross left · 6: Slide right · 7: Drop into low stance · 8: Final Kato accent.",
    beatAccents: ["CROSS", "SLIDE", "PLANT", "CLAP", "CROSS", "SLIDE", "DROP", "CLAP"],
  },
];

const PIPELINE_STEPS = [
  {
    num: "01",
    title: "Upload Any Dance Video",
    desc: "Drop a phone recording, rehearsal clip, or performance video—MP4, MOV, or multicam.",
  },
  {
    num: "02",
    title: "AI Segments Every 8-Count",
    desc: "Computer vision locks onto dhol downbeats and labels each Bhangra move, prop cue, and limb angle.",
  },
  {
    num: "03",
    title: "Learn & Drill Step-by-Step",
    desc: "Loop any tricky phrase at 0.5x or 0.75x speed with plain-English cues until the movement clicks.",
  },
];

export function VideoToStepsShowcase() {
  const [selectedStep, setSelectedStep] = useState<StepBreakdownItem>(SAMPLE_STEPS[0]);
  const [activeBeat, setActiveBeat] = useState<number>(3);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<0.5 | 0.75 | 1>(0.75);

  useEffect(() => {
    if (!isPlaying) return;
    const baseMs = (60 / selectedStep.bpm) * 1000;
    const intervalMs = Math.round(baseMs / speed);
    const id = setInterval(() => {
      setActiveBeat((b) => (b + 1) % 8);
    }, intervalMs);
    return () => clearInterval(id);
  }, [isPlaying, selectedStep.bpm, speed]);

  return (
    <section
      id="how-it-works"
      className="py-16 md:py-24 border-t border-border-subtle bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-badge bg-container-low border border-border-medium font-mono text-[11px] uppercase tracking-widest text-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HOW IT WORKS // VIDEO TO CHOREOGRAPHY BREAKDOWN</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
              Upload a Video. Get Every Step Broken Down by 8-Count.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-text-secondary max-w-md leading-relaxed">
            Stop rewinding the same 3 seconds of a performance clip. Bhangra AI turns any dance video into an interactive step-by-step lesson you can slow down, loop, and master.
          </p>
        </div>

        {/* 3-Step Pipeline Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PIPELINE_STEPS.map((item) => (
            <div
              key={item.num}
              className="bg-container-low border border-border-subtle rounded-card p-5 space-y-2"
            >
              <div className="font-mono text-xs font-bold text-primary tracking-widest">
                STEP {item.num}
              </div>
              <h3 className="font-display text-lg font-bold text-text-primary">
                {item.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Sample Routine Breakdown Preview */}
        <div className="rounded-card border border-border-medium bg-surface-dim overflow-hidden shadow-card">
          {/* Top Clip Bar */}
          <div className="px-4 sm:px-5 py-3 bg-container-low border-b border-border-subtle flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tabular-telemetry">
            <div className="flex items-center gap-2.5 text-text-secondary">
              <Film className="w-4 h-4 text-primary shrink-0" />
              <span className="text-text-primary font-semibold">
                SAMPLE UPLOAD: bruin_opening_16count.mp4
              </span>
              <span className="hidden sm:inline text-border-medium">|</span>
              <span className="hidden sm:inline text-success">
                4 STEPS DETECTED · 32 COUNTS
              </span>
            </div>
            <Link
              href="/studio"
              className="inline-flex items-center gap-1.5 text-primary hover:text-primary-hover font-semibold transition-colors"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              <span>UPLOAD YOUR OWN VIDEO</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Two-Column Breakdown Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 5 Cols: Auto-Extracted Step Sequence */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-border-subtle p-4 sm:p-5 space-y-2.5 bg-surface-dim">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-text-muted pb-1">
                <span>DETECTED CHOREOGRAPHY STEPS</span>
                <span>SELECT TO DRILL</span>
              </div>

              {SAMPLE_STEPS.map((step) => {
                const isSelected = step.id === selectedStep.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      setSelectedStep(step);
                      setActiveBeat(0);
                    }}
                    className={`w-full text-left p-3.5 rounded-subtle border transition-colors ${
                      isSelected
                        ? "bg-container border-primary shadow-[0_0_0_1px_rgba(245,130,32,0.3)]"
                        : "bg-container-low border-border-subtle hover:border-border-medium"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tabular-telemetry">
                      <span
                        className={
                          isSelected ? "text-primary font-bold" : "text-text-muted"
                        }
                      >
                        {step.index} // {step.timeRange}
                      </span>
                      <span className="px-1.5 py-0.5 rounded-badge bg-surface-dim border border-border-subtle text-text-secondary">
                        {step.bpm} BPM
                      </span>
                    </div>
                    <div className="font-display text-base font-bold text-text-primary mt-1">
                      {step.name}
                    </div>
                    <div className="flex items-center justify-between mt-2 font-mono text-[10px] text-text-secondary">
                      <span className="text-info">{step.prop}</span>
                      <span className="text-text-muted uppercase">{step.difficulty}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Active Step Learning & Slow-Mo Drill Card */}
            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-6 bg-[#0d0e11]">
              {/* Header + Speed Controls */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-widest text-primary font-semibold">
                      {selectedStep.style} // {selectedStep.timeRange}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-text-primary mt-1">
                      {selectedStep.name}
                    </h3>
                  </div>

                  {/* Playback & Drill Speed Controls */}
                  <div className="flex items-center gap-1.5 font-mono text-[11px] tabular-telemetry">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="px-2.5 py-1.5 rounded-subtle bg-primary hover:bg-primary-hover text-text-onAccent font-bold flex items-center gap-1"
                    >
                      {isPlaying ? (
                        <Pause className="w-3 h-3" />
                      ) : (
                        <Play className="w-3 h-3" />
                      )}
                      <span>{isPlaying ? "PAUSE" : "DRILL"}</span>
                    </button>
                    {([0.5, 0.75, 1] as const).map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setSpeed(spd)}
                        className={`px-2 py-1.5 rounded-subtle border transition-colors ${
                          speed === spd
                            ? "bg-container-highest border-primary/60 text-primary font-bold"
                            : "bg-container-low border-border-subtle text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live 8-Count Step Scrubber */}
                <div className="bg-container-low border border-border-subtle rounded-subtle p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-text-muted tabular-telemetry">
                    <span className="flex items-center gap-1.5 text-text-secondary">
                      <Repeat className="w-3 h-3 text-primary" />
                      8-COUNT LOOP DRILL ({Math.round(selectedStep.bpm * speed)} EFFECTIVE BPM)
                    </span>
                    <span className="text-primary font-bold">
                      COUNT {activeBeat + 1} — {selectedStep.beatAccents[activeBeat]}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                    {selectedStep.beatAccents.map((cue, idx) => {
                      const active = idx === activeBeat;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            setActiveBeat(idx);
                          }}
                          className={`py-2 px-1 rounded-[4px] border text-center font-mono transition-colors tabular-telemetry ${
                            active
                              ? "bg-primary text-text-onAccent border-primary font-bold"
                              : "bg-surface-dim text-text-secondary border-border-subtle hover:border-border-medium"
                          }`}
                        >
                          <div className="text-xs font-bold">{idx + 1}</div>
                          <div className="text-[9px] mt-0.5 tracking-tight truncate">
                            {cue}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Biomechanical & Form Guidance Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="bg-container-low border border-border-subtle rounded-subtle p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                      <span className="text-success font-semibold flex items-center gap-1.5">
                        <Footprints className="w-3.5 h-3.5" />
                        FOOTWORK &amp; LEGS
                      </span>
                      <span className="text-text-muted">{selectedStep.kneeTarget}</span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {selectedStep.footworkCue}
                    </p>
                  </div>

                  <div className="bg-container-low border border-border-subtle rounded-subtle p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                      <span className="text-info font-semibold flex items-center gap-1.5">
                        <Hand className="w-3.5 h-3.5" />
                        ARMS &amp; PROP CUE
                      </span>
                      <span className="text-text-muted">{selectedStep.armTarget}</span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {selectedStep.upperBodyCue}
                    </p>
                  </div>
                </div>

                {/* Count-by-Count Plain English Notes */}
                <div className="bg-container-low border border-border-subtle rounded-subtle p-3.5 space-y-2 text-xs">
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-badge bg-surface-dim border border-border-subtle text-primary shrink-0">
                      C1–C4
                    </span>
                    <p className="text-text-secondary leading-relaxed">
                      {selectedStep.counts1to4}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-badge bg-surface-dim border border-border-subtle text-info shrink-0">
                      C5–C8
                    </span>
                    <p className="text-text-secondary leading-relaxed">
                      {selectedStep.counts5to8}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer Action */}
              <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 font-mono text-[11px] text-success">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Works on solo practice videos &amp; full 16-dancer sets</span>
                </div>
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-text-onAccent rounded-subtle font-sans text-xs font-semibold transition-colors shadow-glow"
                >
                  <span>Practice This Step in Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
