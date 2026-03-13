"use client";
import { Check, Copy, Terminal } from "lucide-react";
import { useState } from "react";

const methods = [
  {
    label: "pipx",
    recommended: true,
    cmd: "pipx install filecraft-cli",
    note: "Recommended — installs in an isolated environment",
    color: "#22d3ee",
  },
  {
    label: "pip",
    recommended: false,
    cmd: "pip install filecraft-cli",
    note: "Standard Python package manager",
    color: "#38bdf8",
  },
  {
    label: "AUR",
    recommended: true,
    cmd: "yay -S filecraft-cli",
    note: "Arch User Repository — for Arch-based distributions",
    color: "#818cf8",
  },
  {
    label: "AUR-bin",
    recommended: true,
    cmd: "yay -S filecraft-cli-bin",
    note: "Arch User Repository — for Arch-based distributions",
    color: "#818cf8",
  },
];

export function Install() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="install" className="relative py-24 px-4 overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(6,182,212,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <span
            className="inline-block mb-3 text-xs px-3 py-1 rounded-full border font-mono"
            style={{
              borderColor: "rgba(34,211,238,0.3)",
              color: "#22d3ee",
              background: "rgba(34,211,238,0.06)",
            }}
          >
            Installation
          </span>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 700,
              color: "#f0f6ff",
              letterSpacing: "-0.02em",
            }}
          >
            Get started in seconds
          </h2>
          <p
            className="mt-3 text-sm"
            style={{ fontFamily: "'Inter', sans-serif", color: "#64748b" }}
          >
            Filecraft requires Python 3.8+. Choose your preferred install
            method.
          </p>
        </div>

        <div className="space-y-4">
          {methods.map(({ label, recommended, cmd, note, color }) => (
            <div
              key={label}
              className="group rounded-2xl border p-5 flex items-center justify-between gap-4 flex-wrap transition-all duration-200 hover:border-cyan-500/30"
              style={{
                borderColor: "rgba(148,163,184,0.12)",
                background: "rgba(6,12,24,0.7)",
              }}
            >
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: `${color}15`,
                    border: `1px solid ${color}25`,
                  }}
                >
                  <Terminal size={15} style={{ color }} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-xs font-mono px-2 py-0.5 rounded"
                      style={{ color, background: `${color}12` }}
                    >
                      {label}
                    </span>
                    {recommended && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(34,211,238,0.1)",
                          color: "#22d3ee",
                          border: "1px solid rgba(34,211,238,0.2)",
                        }}
                      >
                        Recommended
                      </span>
                    )}
                  </div>
                  <code
                    className="text-sm block"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: "#e2e8f0",
                    }}
                  >
                    {cmd}
                  </code>
                  <p
                    className="text-xs mt-0.5"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: "#475569",
                    }}
                  >
                    {note}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copy(cmd, label)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs transition-all duration-200 hover:bg-white/5 shrink-0"
                style={{
                  borderColor: "rgba(148,163,184,0.15)",
                  color: "#64748b",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {copied === label ? (
                  <>
                    <Check size={13} style={{ color: "#34d399" }} />
                    <span style={{ color: "#34d399" }}>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Quick start */}
        <div
          className="mt-8 rounded-2xl border p-5"
          style={{
            borderColor: "rgba(14,165,233,0.2)",
            background: "rgba(6,182,212,0.04)",
          }}
        >
          <p className="text-xs font-mono mb-3" style={{ color: "#22d3ee" }}>
            Quick start after install
          </p>
          <div className="space-y-2">
            {[
              { comment: "# Organize your downloads folder", cmd: null },
              {
                comment: null,
                cmd: "cd ~/Downloads && filecraft separate --mode ext --dry-run",
              },
              { comment: "# If you like what you see, apply it", cmd: null },
              { comment: null, cmd: "filecraft separate --mode ext" },
            ].map((line) => (
              <div
                key={line.cmd ?? line.comment ?? "quick-start-line"}
                className="text-xs"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: line.comment ? "#475569" : "#94a3b8",
                }}
              >
                {line.comment || line.cmd}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
