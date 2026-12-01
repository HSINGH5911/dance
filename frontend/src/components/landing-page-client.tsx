"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Crosshair,
  Lock,
  Menu,
  Play,
  Shield,
  Terminal,
  UploadCloud,
  X,
} from "lucide-react";
import { VideoToStepsShowcase } from "@/components/video-to-steps-showcase";
import { VisionSkeletonSlider } from "@/components/vision-skeleton-slider";
import { CapabilityModules } from "@/components/capability-modules";
import { BruinBreakdownModal } from "@/components/bruin-breakdown-modal";
import { LeadCaptureSection } from "@/components/lead-capture-section";

const HERO_METRICS = [
  { value: "8-Count", label: "Auto Step Segmentation", accent: "text-info" },
  { value: "33", label: "Biomechanical Keypoints", accent: "text-primary" },
  { value: "<12ms", label: "Dhol Beat Alignment", accent: "text-success" },
  { value: "100%", label: "Prop Angle Tracking", accent: "text-text-primary" },
];

export function LandingPageClient() {
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface text-text-primary flex flex-col">
      {/* 1. HEADER & NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-surface-dim/95 backdrop-blur-sm border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brandmark */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-[6px] bg-primary flex items-center justify-center font-display font-bold text-surface-dim text-base tracking-tighter">
              B/
            </div>
            <div className="flex items-center gap-2.5">
              <span className="font-display font-bold text-lg tracking-tight text-text-primary">
                BHANGRA AI
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-text-secondary"
          >
            <a href="#how-it-works" className="hover:text-text-primary transition-colors">
              How It Works
            </a>
            <a href="#telemetry" className="hover:text-text-primary transition-colors">
              Telemetry Engine
            </a>
            <a href="#access" className="hover:text-text-primary transition-colors">
              For Teams
            </a>
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/studio"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-primary hover:bg-primary-hover active:bg-primary-active text-text-onAccent rounded-subtle font-sans font-semibold text-xs sm:text-sm transition-colors duration-fast shadow-glow"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Upload a Video</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-subtle bg-container-low border border-border-subtle text-text-secondary hover:text-text-primary"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border-subtle bg-surface-dim px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2.5 text-sm text-text-secondary">
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-text-primary"
              >
                How It Works
              </a>
              <a
                href="#telemetry"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-text-primary"
              >
                Telemetry Engine
              </a>
              <a
                href="#access"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-text-primary"
              >
                For Teams
              </a>
            </div>
            <Link
              href="/studio"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-2.5 bg-primary text-text-onAccent rounded-subtle font-semibold text-sm"
            >
              Upload a Video
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 2. HERO SECTION & VALUE PROPOSITION */}
        <section id="overview" className="relative editorial-grid overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-16 md:pt-24 md:pb-20">
            <div className="max-w-4xl space-y-7">
              {/* Headline */}
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary tracking-tight leading-[1.06]">
                Upload Any Bhangra Video. Learn Every Step.
              </h1>

              {/* Subhead */}
              <p className="text-base sm:text-lg lg:text-xl text-text-secondary max-w-3xl leading-relaxed">
                Drop any dance clip or rehearsal recording and turn it into an interactive 8-count breakdown — with named moves, biomechanical joint &amp; prop cues, and 0.5x slow-motion drill loops. Built for individual dancers and powerful enough for competitive teams.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-primary hover:bg-primary-hover active:bg-primary-active text-text-onAccent rounded-subtle font-sans font-semibold text-sm transition-colors duration-fast shadow-glow"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>Upload a Dance Video</span>
                </Link>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-container-low hover:bg-container-high border border-border-medium hover:border-border-strong text-text-primary rounded-subtle font-sans font-semibold text-sm transition-colors duration-fast"
                >
                  <Crosshair className="w-4 h-4 text-primary" />
                  <span>Try Sample Step Breakdown</span>
                </a>
              </div>
            </div>

            {/* Metrics Strip */}
            <div className="mt-14 pt-8 border-t border-border-subtle grid grid-cols-2 lg:grid-cols-4 gap-4">
              {HERO_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-container-low border border-border-subtle rounded-subtle p-4 sm:p-5 flex flex-col justify-between"
                >
                  <div
                    className={`font-mono text-2xl sm:text-3xl font-bold tracking-tight tabular-telemetry ${metric.accent}`}
                  >
                    {metric.value}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary mt-2">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CORE WORKFLOW: VIDEO -> 8-COUNT STEP BREAKDOWN SHOWCASE */}
        <VideoToStepsShowcase />

        {/* 4. SIGNATURE INTERACTIVE FEATURE: "BEFORE/AFTER" VISION AI SKELETON SLIDER */}
        <VisionSkeletonSlider />

        {/* 5. PRODUCT CAPABILITY BREAKDOWN (DOMAIN-SPECIFIC CARDS) */}
        <CapabilityModules />

        {/* 6. SECONDARY FOCUS: FOR COLLEGIATE TEAMS & CAPTAINS DEMO FORM */}
        <LeadCaptureSection />
      </main>

      {/* MINIMALIST TECHNICAL FOOTER */}
      <footer className="bg-[#090a0c] border-t border-border-subtle py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Brand Spec */}
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-[5px] bg-primary flex items-center justify-center font-display font-bold text-surface-dim text-sm">
                  B/
                </div>
                <span className="font-display font-bold text-base tracking-tight text-text-primary">
                  BHANGRA AI
                </span>
              </div>
              <p className="text-xs text-text-secondary max-w-sm leading-relaxed">
                AI-powered computer vision &amp; step-by-step choreography breakdowns for learning Bhangra from any dance video — with multi-dancer sync telemetry for collegiate teams.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[10px] text-text-muted">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-badge bg-container-low border border-border-subtle text-success">
                  <Lock className="w-3 h-3" />
                  AES-256 VIDEO ENCRYPTION
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-badge bg-container-low border border-border-subtle text-info">
                  <Shield className="w-3 h-3" />
                  PRIVATE UNLISTED UPLOADS
                </span>
              </div>
            </div>

            {/* Product Links */}
            <div className="md:col-span-2 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-widest text-text-primary font-semibold">
                Platform
              </div>
              <ul className="space-y-2 text-xs text-text-secondary">
                <li>
                  <a href="#how-it-works" className="hover:text-text-primary">
                    Video Step Breakdown
                  </a>
                </li>
                <li>
                  <a href="#vision-demo" className="hover:text-text-primary">
                    Vision Skeleton Engine
                  </a>
                </li>
                <li>
                  <a href="#telemetry" className="hover:text-text-primary">
                    8-Count Dhol Sync
                  </a>
                </li>
                <li>
                  <Link href="/studio" className="hover:text-primary font-mono text-[11px]">
                    Telemetry Studio App
                  </Link>
                </li>
              </ul>
            </div>

            {/* Documentation */}
            <div className="md:col-span-2 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-widest text-text-primary font-semibold">
                Documentation
              </div>
              <ul className="space-y-2 text-xs text-text-secondary">
                <li>
                  <a href="#how-it-works" className="hover:text-text-primary">
                    8-Count Step Ontology
                  </a>
                </li>
                <li>
                  <a href="#telemetry" className="hover:text-text-primary">
                    33-Keypoint Pose Spec
                  </a>
                </li>
                <li>
                  <a href="#telemetry" className="hover:text-text-primary">
                    Saap / Khunda Calibration
                  </a>
                </li>
                <li>
                  <a href="#access" className="hover:text-text-primary">
                    Collegiate Team Access
                  </a>
                </li>
              </ul>
            </div>

            {/* Security Specs */}
            <div className="md:col-span-3 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-widest text-text-primary font-semibold flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-primary" />
                Security &amp; Footage Specs
              </div>
              <div className="bg-container-low border border-border-subtle rounded-subtle p-3 space-y-2 font-mono text-[11px] text-text-secondary">
                <div className="flex justify-between">
                  <span className="text-text-muted">STORAGE</span>
                  <span className="text-text-primary">AES-256-GCM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">UPLOAD VISIBILITY</span>
                  <span className="text-success">UNLISTED ONLY</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">MODEL TRAINING</span>
                  <span className="text-text-primary">OPT-OUT DEFAULT</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">PURGE SLA</span>
                  <span className="text-info">&lt; 60 SECONDS</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-text-muted">
            <div>© 2026 BHANGRA AI INC. // ALL RIGHTS RESERVED</div>
            <div>LEARN EVERY BHANGRA STEP FROM ANY VIDEO</div>
          </div>
        </div>
      </footer>

      {/* Interactive Sample Breakdown Modal */}
      <BruinBreakdownModal open={breakdownOpen} onClose={() => setBreakdownOpen(false)} />
    </div>
  );
}
