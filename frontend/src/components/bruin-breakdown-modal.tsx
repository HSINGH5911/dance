"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Pause,
  Play,
  X,
} from "lucide-react";

interface BruinBreakdownModalProps {
  open: boolean;
  onClose: () => void;
}

const TIMELINE_EVENTS = [
  {
    id: "e1",
    timeSec: 18,
    timeLabel: "00:18.2",
    title: "Chaal Entry & Saap Clack",
    phrase: "COUNT 1–8 // 168 BPM",
    status: "locked" as const,
    delta: "+8ms",
    kneeAngle: "90°",
    propAngle: "138°",
    note: "All 12 dancers hit first Saap expansion within 11ms window. Zero judges' sync deduction.",
  },
  {
    id: "e2",
    timeSec: 52,
    timeLabel: "00:52.4",
    title: "Dhamaal Front-Row Leap",
    phrase: "COUNT 4.7 // 176 BPM",
    status: "locked" as const,
    delta: "+12ms",
    kneeAngle: "91°",
    propAngle: "136°",
    note: "Peak vertical takeoff velocity 3.4 m/s across lead line with locked 90° bilateral knee flexion.",
  },
  {
    id: "e3",
    timeSec: 84,
    timeLabel: "01:24.4",
    title: "Back-Row Wing Drift Flagged",
    phrase: "COUNT 6.2 // 172 BPM",
    status: "warning" as const,
    delta: "+64ms",
    kneeAngle: "106°",
    propAngle: "121°",
    note: "Dancer #07 trails lead dhol transient by 64ms during diagonal Khunda cross. Auto-clipped for 0.5x drill.",
  },
  {
    id: "e4",
    timeSec: 108,
    timeLabel: "01:48.0",
    title: "Jhummar Phrasing Recovery",
    phrase: "COUNT 8.0 // 148 BPM",
    status: "locked" as const,
    delta: "+9ms",
    kneeAngle: "89°",
    propAngle: "140°",
    note: "Formation spacing tightens back to ±2.1cm symmetry entering final 32-count Jhummar sequence.",
  },
];

export function BruinBreakdownModal({ open, onClose }: BruinBreakdownModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.5 | 1>(1);
  const [currentSec, setCurrentSec] = useState(52);
  const [activeEventIdx, setActiveEventIdx] = useState(1);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !isPlaying) return;
    const id = setInterval(() => {
      setCurrentSec((prev) => {
        const next = prev + 0.25 * speed;
        return next >= 120 ? 0 : next;
      });
    }, 250);
    return () => clearInterval(id);
  }, [open, isPlaying, speed]);

  useEffect(() => {
    // Sync active event highlight to currentSec
    let idx = 0;
    for (let i = 0; i < TIMELINE_EVENTS.length; i++) {
      if (currentSec >= TIMELINE_EVENTS[i].timeSec) idx = i;
    }
    setActiveEventIdx(idx);
  }, [currentSec]);

  if (!open) return null;

  const activeEvent = TIMELINE_EVENTS[activeEventIdx];
  const mins = Math.floor(currentSec / 60);
  const secs = (currentSec % 60).toFixed(1).padStart(4, "0");
  const beatCount = ((Math.floor(currentSec * 2.8) % 8) + 1);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bruin Prelims 2-Minute Telemetry Breakdown"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-surface-dim border border-border-strong rounded-card overflow-hidden shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-3.5 bg-container-low border-b border-border-subtle flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 rounded-badge bg-primary/15 border border-primary/40 font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
              CASE BREAKDOWN // 02:00
            </span>
            <h3 className="font-display text-base sm:text-lg font-bold text-text-primary">
              Bruin Bhangra Prelims — Multicam Sync Audit
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close breakdown modal"
            className="p-1.5 rounded-subtle bg-container-high hover:bg-container-highest text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Simulated Telemetry Video Stage */}
        <div className="relative aspect-[16/9] bg-[#07080b] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/actual.JPG"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-fill blur-2xl opacity-30 brightness-50 pointer-events-none"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/actual.JPG"
            alt="Bruin Prelims stage breakdown frame"
            className="relative h-full w-auto mx-auto opacity-65"
          />
          <div className="absolute inset-0 telemetry-grid-fine pointer-events-none" />

          {/* Top-Left Live Status */}
          <div className="absolute top-3 left-3 flex items-center gap-2 font-mono text-[11px] tabular-telemetry">
            <span className="hud-panel px-2.5 py-1 rounded-badge text-text-primary flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
              MULTICAM SYNC // 0{mins}:{secs} / 02:00.0
            </span>
            <span className="hud-panel px-2.5 py-1 rounded-badge text-primary font-semibold">
              COUNT {beatCount}.0
            </span>
          </div>

          {/* Center-Right Event Diagnostic HUD */}
          <div className="absolute bottom-4 left-4 right-4 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 hud-panel rounded-subtle p-3.5 space-y-1">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                {activeEvent.status === "warning" ? (
                  <span className="text-danger flex items-center gap-1 font-bold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    DESYNC ALERT (&gt;50MS)
                  </span>
                ) : (
                  <span className="text-success flex items-center gap-1 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    SYNC LOCKED
                  </span>
                )}
                <span className="text-text-muted">|</span>
                <span className="text-text-secondary">{activeEvent.phrase}</span>
              </div>
              <div className="font-display text-base font-bold text-text-primary">
                {activeEvent.title}
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                {activeEvent.note}
              </p>
            </div>

            <div className="hud-panel rounded-subtle p-3.5 flex flex-col justify-between font-mono text-xs tabular-telemetry">
              <div className="flex justify-between">
                <span className="text-text-muted">SYNC DELTA</span>
                <span
                  className={
                    activeEvent.status === "warning"
                      ? "text-danger font-bold"
                      : "text-success font-bold"
                  }
                >
                  {activeEvent.delta}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">KNEE FLEXION</span>
                <span className="text-text-primary font-bold">{activeEvent.kneeAngle}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">SAAP SPAN</span>
                <span className="text-info font-bold">{activeEvent.propAngle}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scrubber & Event Jump Bar */}
        <div className="p-4 sm:p-5 bg-surface-dim border-t border-border-subtle space-y-4">
          {/* Controls + Timeline Progress */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="px-3 py-1.5 rounded-subtle bg-primary hover:bg-primary-hover text-text-onAccent font-mono text-xs font-bold flex items-center gap-1.5"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? "PAUSE" : "PLAY"}
            </button>
            <button
              type="button"
              onClick={() => setSpeed((s) => (s === 1 ? 0.5 : 1))}
              className="px-2.5 py-1.5 rounded-subtle bg-container-high border border-border-medium font-mono text-xs text-text-primary"
            >
              {speed}x SPEED
            </button>

            <div className="flex-1 h-2 bg-container-low rounded-full overflow-hidden border border-border-subtle relative">
              <div
                className="h-full bg-primary transition-all duration-150"
                style={{ width: `${(currentSec / 120) * 100}%` }}
              />
            </div>

            <Link
              href="/studio"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-subtle bg-container-high hover:bg-container-highest border border-border-medium font-mono text-xs text-text-primary transition-colors"
            >
              <Activity className="w-3.5 h-3.5 text-primary" />
              OPEN FULL STUDIO
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Clickable Timestamped Event Markers */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {TIMELINE_EVENTS.map((ev, idx) => {
              const selected = idx === activeEventIdx;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => {
                    setCurrentSec(ev.timeSec);
                    setActiveEventIdx(idx);
                  }}
                  className={`text-left p-2.5 rounded-subtle border transition-colors ${
                    selected
                      ? "bg-container-high border-primary"
                      : "bg-container-low border-border-subtle hover:border-border-medium"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tabular-telemetry">
                    <span className="text-text-muted">{ev.timeLabel}</span>
                    <span
                      className={
                        ev.status === "warning"
                          ? "text-danger font-bold"
                          : "text-success font-bold"
                      }
                    >
                      {ev.delta}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-text-primary mt-1 truncate">
                    {ev.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
