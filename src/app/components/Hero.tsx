"use client";
import { ArrowRight, Check, Copy, Github, Terminal, Zap } from "lucide-react";
import { useState } from "react";

const installCommands = [
  { label: "pipx", cmd: "pipx install filecraft-cli" },
  { label: "pip", cmd: "pip install filecraft-cli" },
  { label: "AUR", cmd: "yay -S filecraft-cli" },
  { label: "AUR-bin", cmd: "yay -S filecraft-cli-bin" },
];

export function Hero() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-[radial-gradient(ellipse,rgba(6,182,212,0.12)_0%,rgba(14,165,233,0.06)_40%,transparent_70%)] pointer-events-none" />

      {/* Floating file nodes visual */}
      <FilesGraphic />

      {/* Badge */}
      <div className="relative z-10 mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-sm font-mono">
        <Zap size={13} className="text-cyan-400" />
        <span>v1.0 — Now available on PyPI</span>
      </div>

      {/* Headline */}
      <h1
        className="relative z-10 text-center"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: "-0.03em",
          color: "#f0f6ff",
        }}
      >
        Filecraft
      </h1>
      <p
        className="relative z-10 mt-4 text-center max-w-xl"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "clamp(1.1rem, 2.5vw, 1.45rem)",
          fontWeight: 400,
          color: "#94a3b8",
          lineHeight: 1.5,
        }}
      >
        A CLI organizer you didn't know you needed —{" "}
        <span style={{ color: "#22d3ee" }}>yet.</span>
      </p>
      <p
        className="relative z-10 mt-4 text-center max-w-lg text-sm"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#64748b",
          lineHeight: 1.7,
        }}
      >
        Drop filecraft into any messy directory and watch it sort, rename,
        merge, and preview changes — all from your terminal, all reversible.
      </p>

      {/* CTAs */}
      <div className="relative z-10 mt-8 flex flex-wrap gap-3 justify-center">
        <a
          href="#install"
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
            color: "#fff",
            boxShadow: "0 0 20px rgba(6,182,212,0.35)",
          }}
        >
          <Terminal size={15} />
          Install with pipx
          <ArrowRight
            size={13}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </a>
        <a
          href="https://github.com/murtazapatel89100/Filecraft"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border transition-all duration-200 hover:bg-white/5"
          style={{
            fontFamily: "'Inter', sans-serif",
            borderColor: "rgba(148,163,184,0.2)",
            color: "#94a3b8",
          }}
        >
          <Github size={15} />
          View on GitHub
        </a>
      </div>

      {/* Code block */}
      <div
        className="relative z-10 mt-10 w-full max-w-lg rounded-xl border overflow-hidden"
        style={{
          borderColor: "rgba(14,165,233,0.2)",
          background: "rgba(6,12,24,0.8)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Terminal bar */}
        <div
          className="flex items-center gap-1.5 px-4 py-3 border-b"
          style={{
            borderColor: "rgba(14,165,233,0.15)",
            background: "rgba(14,165,233,0.04)",
          }}
        >
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-green-500/70" />
          <span
            className="ml-3 text-xs"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "#475569",
            }}
          >
            install
          </span>
        </div>
        <div className="p-4 space-y-3">
          {installCommands.map(({ label, cmd }) => (
            <div
              key={label}
              className="flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <span
                  className="text-xs px-2 py-0.5 rounded"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    background: "rgba(6,182,212,0.12)",
                    color: "#22d3ee",
                  }}
                >
                  {label}
                </span>
                <span
                  className="text-sm"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: "#e2e8f0",
                  }}
                >
                  {cmd}
                </span>
              </div>
              <button
                type="button"
                onClick={() => copy(cmd, label)}
                className="ml-2 p-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/10"
                style={{ color: "#64748b" }}
              >
                {copied === label ? (
                  <Check size={13} style={{ color: "#22d3ee" }} />
                ) : (
                  <Copy size={13} />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div
          className="w-px h-8 rounded-full"
          style={{
            background:
              "linear-gradient(to bottom, rgba(6,182,212,0.5), transparent)",
          }}
        />
      </div>
    </section>
  );
}

function FilesGraphic() {
  const files = [
    {
      label: "report_2024.pdf",
      x: "8%",
      y: "22%",
      delay: "0s",
      color: "#ef4444",
    },
    {
      label: "photo_001.jpg",
      x: "82%",
      y: "18%",
      delay: "0.3s",
      color: "#f59e0b",
    },
    { label: "notes.txt", x: "5%", y: "62%", delay: "0.6s", color: "#10b981" },
    { label: "data.csv", x: "85%", y: "58%", delay: "0.9s", color: "#8b5cf6" },
    { label: "script.py", x: "12%", y: "80%", delay: "1.2s", color: "#06b6d4" },
    {
      label: "archive.zip",
      x: "78%",
      y: "82%",
      delay: "1.5s",
      color: "#f97316",
    },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {files.map((f) => (
        <div
          key={f.label}
          className="absolute flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border"
          style={{
            left: f.x,
            top: f.y,
            borderColor: `${f.color}25`,
            background: `${f.color}0a`,
            opacity: 0.7,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            color: f.color,
            animation: `float 4s ease-in-out infinite`,
            animationDelay: f.delay,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 2,
              background: f.color,
              opacity: 0.7,
            }}
          />
          {f.label}
        </div>
      ))}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}
