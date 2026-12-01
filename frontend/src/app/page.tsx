import { Play, UploadCloud, Activity, Zap, CheckCircle2, ChevronRight, Sliders, Shield } from "lucide-react";
import { SystemTelemetry } from "@/components/system-telemetry";

export default function HomePage() {
  const counts = [1, 2, 3, 4, 5, 6, 7, 8];
  const activeCount = 4;

  return (
    <main className="min-h-screen bg-surface flex flex-col">
      {/* Top Telemetry Header */}
      <header className="border-b border-border-subtle bg-surface-dim/80 backdrop-blur px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-subtle bg-primary flex items-center justify-center font-bold text-surface-dim font-display text-base">
            ਬ
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-base tracking-tight text-text-primary">
                BHANGRA AI
              </span>
              <span className="text-[10px] font-mono tracking-widest uppercase bg-container-high px-1.5 py-0.5 rounded-badge text-primary border border-border-accent/40 font-semibold">
                TELEMETRY V1
              </span>
            </div>
            <p className="text-[11px] font-mono text-text-muted">BOL DYNAMICS // ATHLETIC EDITORIAL</p>
          </div>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs">
          <div className="hidden md:flex items-center gap-4 text-text-secondary">
            <span>BPM: <strong className="text-text-primary font-bold">168</strong></span>
            <span className="text-border-subtle">|</span>
            <span>PHRASE: <strong className="text-text-primary font-bold">CHAAL (16c)</strong></span>
            <span className="text-border-subtle">|</span>
            <span className="flex items-center gap-1.5 text-success">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              LOCK 98.4%
            </span>
          </div>

          <button className="flex items-center gap-2 px-3.5 py-1.5 bg-primary hover:bg-primary-hover active:bg-primary-active text-text-onAccent rounded-subtle font-sans font-semibold text-xs transition duration-fast shadow-glow">
            <UploadCloud className="w-4 h-4" />
            <span>UPLOAD VIDEO</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-6 space-y-6">
        {/* Service Telemetry & Backend Integration */}
        <SystemTelemetry />

        {/* Domain Pattern 1: 8-Count Scrubber Bar (DESIGN.md Section 5) */}
        <section className="bg-container-low border border-border-subtle rounded-card p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono uppercase tracking-wider text-text-secondary flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              8-Count Cadence Visualizer
            </span>
            <span className="font-mono text-text-muted text-[11px]">COUNT {activeCount}.0 OF 8.0 // SECTION: DHAMAAL LEAD</span>
          </div>

          {/* 8-Segment Grid */}
          <div className="grid grid-cols-8 gap-2">
            {counts.map((count) => {
              const isActive = count === activeCount;
              const isPast = count < activeCount;
              return (
                <div
                  key={count}
                  className={`relative p-3 rounded-subtle border text-center font-mono transition-all duration-fast ${
                    isActive
                      ? "bg-container-highest border-primary shadow-glow text-primary font-bold"
                      : isPast
                      ? "bg-container border-border-medium text-text-secondary"
                      : "bg-container-lowest border-border-subtle text-text-muted"
                  }`}
                >
                  <div className="text-xs font-semibold">C{count}</div>
                  <div className="text-[10px] mt-1 opacity-70">
                    {count % 2 === 1 ? "DHOL" : "TAAL"}
                  </div>
                  {isActive && (
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rotate-45" />
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Viewport & Telemetry HUD Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Viewport Mock (2 Cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative aspect-video bg-container-lowest border border-border-subtle rounded-card overflow-hidden flex flex-col justify-between p-4">
              
              {/* HUD Header Overlay */}
              <div className="flex items-center justify-between z-10">
                <span className="hud-glass px-2.5 py-1 rounded-badge text-[11px] font-mono text-text-secondary flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-danger" />
                  CAM 01 // POSE SKELETON ON
                </span>
                <span className="hud-glass px-2.5 py-1 rounded-badge text-[11px] font-mono text-text-secondary">
                  00:14.28 / 02:40.00
                </span>
              </div>

              {/* Viewport Center Graphic / Pose Mesh Placeholder */}
              <div className="my-auto text-center space-y-2">
                <div className="inline-flex p-4 rounded-full bg-surface-dim/90 border border-border-subtle text-primary">
                  <Play className="w-8 h-8 translate-x-0.5" />
                </div>
                <div className="text-sm font-sans font-medium text-text-muted">
                  Interactive Video Player with Synchronized Telemetry
                </div>
              </div>

              {/* HUD Bottom Telemetry Bar */}
              <div className="hud-glass p-3 rounded-subtle flex items-center justify-between font-mono text-xs text-text-secondary z-10">
                <div className="flex items-center gap-4">
                  <span>KNEE FLEXION: <strong className="text-success font-bold">92° / 90°</strong></span>
                  <span>ARM ELEVATION: <strong className="text-text-primary font-bold">142°</strong></span>
                  <span>SYNC OFFSET: <strong className="text-success font-bold">+8ms</strong></span>
                </div>
                <span className="text-primary font-semibold">SAAP REQUIRED</span>
              </div>
            </div>
          </div>

          {/* Domain Pattern 3: Choreography Card (DESIGN.md Section 5) */}
          <div className="space-y-4">
            <div className="bg-container border border-border-medium rounded-card p-5 space-y-4 shadow-card">
              <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                <div>
                  <span className="text-[11px] font-mono tracking-widest uppercase text-primary font-semibold">
                    PHRASE 01 // 8-COUNT
                  </span>
                  <h3 className="font-display text-lg font-bold text-text-primary mt-0.5">
                    Dhamaal Step-Hop
                  </h3>
                </div>
                <span className="px-2 py-0.5 rounded-badge bg-success/10 text-success text-[11px] font-mono font-semibold border border-success/20">
                  96% MATCH
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-[11px] font-mono text-text-muted uppercase">Prop Requirement</span>
                  <div className="text-text-primary font-sans font-medium">None (Open Hands / Muthiyan)</div>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-text-muted uppercase">Counts 1–4 Execution</span>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    Elevate right knee to 90 degrees on count 1 with synchronized shoulder bounce; drive both arms upwards with wrists angled inward.
                  </p>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-text-muted uppercase">Counts 5–8 Execution</span>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    Alternate onto left leg with continuous dhol tempo; hold core posture erect with zero slouch.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-border-subtle flex gap-2">
                <button className="flex-1 py-2 bg-container-high hover:bg-container-highest text-text-primary rounded-subtle font-sans text-xs font-semibold transition duration-fast border border-border-subtle flex items-center justify-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" />
                  Drill Section
                </button>
                <button className="flex-1 py-2 bg-primary/10 hover:bg-primary/20 text-primary border border-border-accent/40 rounded-subtle font-sans text-xs font-semibold transition duration-fast flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verify Step
                </button>
              </div>
            </div>

            {/* Quick Principles Banner from DESIGN.md */}
            <div className="bg-container-low border border-border-subtle rounded-card p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-text-secondary uppercase">
                <Shield className="w-3.5 h-3.5 text-primary" />
                Athletic Editorial Standard
              </div>
              <p className="text-xs text-text-muted leading-normal">
                Authentic Bhangra movement ontology (Chaal, Dhamaal, Mirza, Jhummar) paired with sub-50ms frame telemetry.
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
