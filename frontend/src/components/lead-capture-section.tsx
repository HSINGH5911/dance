"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";

export function LeadCaptureSection() {
  const [teamName, setTeamName] = useState("");
  const [email, setEmail] = useState("");
  const [rosterSize, setRosterSize] = useState("12–16 Dancers (Official Comp Lineup)");
  const [circuit, setCircuit] = useState("West Coast / Bruin Bhangra");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !teamName.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="access"
      className="py-20 md:py-28 border-t border-border-subtle bg-surface-dim relative"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Centered Header for Secondary Collegiate / Team Focus */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-badge bg-container-low border border-border-medium font-mono text-[11px] uppercase tracking-widest text-primary">
            <Users className="w-3.5 h-3.5" />
            <span>FOR COLLEGIATE TEAMS &amp; CAPTAINS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight">
            Running a Competitive Lineup or Academy?
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-xl mx-auto leading-relaxed">
            Share every 8-count breakdown across your entire roster, track 12–16 dancers simultaneously, and flag timing drift before competition lights.
          </p>
        </div>

        {/* Centered Team Demo Inquiry Form */}
        <div className="bg-container-low border border-border-medium rounded-card p-6 sm:p-8 shadow-card">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-success/15 border border-success/40 text-success flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="font-mono text-xs uppercase tracking-widest text-success font-bold">
                DEMO REQUEST LOGGED // PRIORITY QUEUE
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary">
                Telemetry Sandbox Ready for {teamName}
              </h3>
              <p className="text-sm text-text-secondary max-w-md mx-auto">
                We sent onboarding credentials and a private upload link to{" "}
                <strong className="text-text-primary font-mono">{email}</strong>. You can explore the live interactive Telemetry Studio right now.
              </p>
              <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-hover text-text-onAccent rounded-subtle font-sans text-sm font-semibold transition-colors shadow-glow"
                >
                  <span>Launch Telemetry Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setTeamName("");
                    setEmail("");
                  }}
                  className="px-4 py-2.5 bg-container-high hover:bg-container-highest text-text-secondary hover:text-text-primary rounded-subtle font-mono text-xs border border-border-subtle"
                >
                  SUBMIT ANOTHER TEAM
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="border-b border-border-subtle pb-4">
                <div className="font-mono text-[11px] uppercase tracking-widest text-primary font-semibold">
                  REQUEST TEAM DEMO &amp; SANDBOX
                </div>
                <h3 className="font-display text-xl font-bold text-text-primary mt-1">
                  Schedule a Live Rehearsal Tape Breakdown
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="team-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
                  >
                    Team / Organization *
                  </label>
                  <input
                    id="team-name"
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. Bruin Bhangra"
                    className="w-full px-3.5 py-2.5 bg-surface-dim border border-border-medium focus:border-primary focus:outline-none rounded-subtle text-sm text-text-primary placeholder:text-text-muted"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="captain-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
                  >
                    Captain or Team Email *
                  </label>
                  <input
                    id="captain-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="captains@university.edu"
                    className="w-full px-3.5 py-2.5 bg-surface-dim border border-border-medium focus:border-primary focus:outline-none rounded-subtle text-sm text-text-primary placeholder:text-text-muted font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="roster-size"
                    className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
                  >
                    Active Roster Size
                  </label>
                  <select
                    id="roster-size"
                    value={rosterSize}
                    onChange={(e) => setRosterSize(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-surface-dim border border-border-medium focus:border-primary focus:outline-none rounded-subtle text-sm text-text-primary"
                  >
                    <option>8–11 Dancers (Small Set / Academy)</option>
                    <option>12–16 Dancers (Official Comp Lineup)</option>
                    <option>17+ Dancers (Full Varsity + Alternates)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="circuit"
                    className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary"
                  >
                    Primary Target Circuit
                  </label>
                  <select
                    id="circuit"
                    value={circuit}
                    onChange={(e) => setCircuit(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-surface-dim border border-border-medium focus:border-primary focus:outline-none rounded-subtle text-sm text-text-primary"
                  >
                    <option>West Coast / Bruin Bhangra</option>
                    <option>East Coast / Bhangra Blowout &amp; Bell</option>
                    <option>Midwest / Buckeye Mela &amp; Motor City</option>
                    <option>Independent / Elite Open Circuit</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 bg-primary hover:bg-primary-hover active:bg-primary-active text-text-onAccent rounded-subtle font-sans font-semibold text-sm transition-colors duration-fast shadow-glow flex items-center justify-center gap-2"
              >
                <span>Request Team Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="font-mono text-[11px] text-text-muted text-center">
                Includes a complimentary 1-routine 8-count sync audit on your own practice tape.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
