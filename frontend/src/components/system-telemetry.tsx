"use client";

import { useEffect, useState } from "react";
import { fetchHealth, HealthResponse } from "@/lib/api";
import { Database, Server, HardDrive, Cpu, RefreshCw, AlertTriangle, CheckCircle2 } from "lucide-react";

export function SystemTelemetry() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const checkHealth = async () => {
    setLoading(true);
    try {
      const data = await fetchHealth();
      setHealth(data);
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to connect to backend");
      setHealth(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  const isConnected = (status?: string) => status === "connected";

  return (
    <div className="bg-container-low border border-border-subtle rounded-card p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-primary" />
          <span className="font-mono text-xs uppercase tracking-wider text-text-secondary font-semibold">
            System Telemetry & Services (Phase 1)
          </span>
        </div>
        <button
          onClick={checkHealth}
          disabled={loading}
          className="flex items-center gap-1.5 px-2 py-1 bg-container-high hover:bg-container-highest text-text-secondary rounded text-[11px] font-mono transition duration-fast disabled:opacity-50"
          title="Refresh health status"
        >
          <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
          <span>REFRESH</span>
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
        {/* Backend FastAPI */}
        <div className="bg-surface/50 border border-border-subtle rounded p-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-text-muted" />
            <span className="text-text-secondary">FASTAPI</span>
          </div>
          {health ? (
            <span className="flex items-center gap-1 text-[11px] text-success">
              <CheckCircle2 className="w-3 h-3" />
              ONLINE
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[11px] text-error">
              <AlertTriangle className="w-3 h-3" />
              OFFLINE
            </span>
          )}
        </div>

        {/* PostgreSQL */}
        <div className="bg-surface/50 border border-border-subtle rounded p-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-3.5 h-3.5 text-text-muted" />
            <span className="text-text-secondary">POSTGRES</span>
          </div>
          {isConnected(health?.database) ? (
            <span className="flex items-center gap-1 text-[11px] text-success">
              <CheckCircle2 className="w-3 h-3" />
              CONNECTED
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[11px] text-text-muted">
              {health ? health.database : "PENDING"}
            </span>
          )}
        </div>

        {/* Redis */}
        <div className="bg-surface/50 border border-border-subtle rounded p-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Server className="w-3.5 h-3.5 text-text-muted" />
            <span className="text-text-secondary">REDIS</span>
          </div>
          {isConnected(health?.redis) ? (
            <span className="flex items-center gap-1 text-[11px] text-success">
              <CheckCircle2 className="w-3 h-3" />
              CONNECTED
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[11px] text-text-muted">
              {health ? health.redis : "PENDING"}
            </span>
          )}
        </div>

        {/* MinIO */}
        <div className="bg-surface/50 border border-border-subtle rounded p-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HardDrive className="w-3.5 h-3.5 text-text-muted" />
            <span className="text-text-secondary">MINIO</span>
          </div>
          {isConnected(health?.storage) ? (
            <span className="flex items-center gap-1 text-[11px] text-success">
              <CheckCircle2 className="w-3 h-3" />
              CONNECTED
            </span>
          ) : (
            <span className="flex items-center gap-1 text-[11px] text-text-muted">
              {health ? health.storage : "PENDING"}
            </span>
          )}
        </div>
      </div>

      {error && (
        <div className="text-[11px] font-mono text-text-muted bg-surface/30 p-2 rounded border border-border-subtle">
          Backend communication note: Ensure backend is running (`uvicorn app.main:app --port 8000`) and Docker services are up (`docker-compose up -d`).
        </div>
      )}
    </div>
  );
}
