"use client";
import {
  Terminal,
  ChevronRight,
  ToggleLeft,
  ToggleRight,
  ChevronDown,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

type DemoKey = "separate" | "rename" | "merge";

type FlagDef =
  | {
      kind: "toggle";
      flag: string;
      label: string;
      default: boolean;
      description: string;
    }
  | {
      kind: "select";
      flag: string;
      label: string;
      options: { value: string; label: string }[];
      default: string;
      description: string;
    };

const flagDefs: Record<DemoKey, FlagDef[]> = {
  separate: [
    {
      kind: "select",
      flag: "--mode",
      label: "Mode",
      description: "How to group files",
      options: [
        { value: "ext", label: "By extension" },
        { value: "type", label: "By file type" },
        { value: "date", label: "By date" },
        { value: "file", label: "By filename" },
      ],
      default: "ext",
    },
    {
      kind: "toggle",
      flag: "--dry-run",
      label: "Dry run",
      description: "Preview without applying",
      default: false,
    },
    {
      kind: "toggle",
      flag: "--verbose",
      label: "Verbose",
      description: "Show full file paths",
      default: false,
    },
    {
      kind: "toggle",
      flag: "--recursive",
      label: "Recursive",
      description: "Include subdirectories",
      default: false,
    },
  ],
  rename: [
    {
      kind: "select",
      flag: "--pattern",
      label: "Pattern",
      description: "Rename pattern template",
      options: [
        { value: "{date}_{name}", label: "{date}_{name}" },
        { value: "{name}_{index}", label: "{name}_{index}" },
        { value: "{type}_{name}", label: "{type}_{name}" },
        { value: "{name}_bak", label: "{name}_bak" },
      ],
      default: "{date}_{name}",
    },
    {
      kind: "select",
      flag: "--ext",
      label: "Filter ext",
      description: "Only rename these types",
      options: [
        { value: "all", label: "All files" },
        { value: ".jpg .png", label: "Images" },
        { value: ".pdf .docx", label: "Documents" },
        { value: ".py .js .ts", label: "Scripts" },
      ],
      default: "all",
    },
    {
      kind: "toggle",
      flag: "--dry-run",
      label: "Dry run",
      description: "Preview without applying",
      default: false,
    },
    {
      kind: "toggle",
      flag: "--verbose",
      label: "Verbose",
      description: "Show every rename",
      default: false,
    },
  ],
  merge: [
    {
      kind: "select",
      flag: "--on-conflict",
      label: "On conflict",
      description: "What to do when filenames clash",
      options: [
        { value: "suffix", label: "Auto-suffix" },
        { value: "skip", label: "Skip duplicate" },
        { value: "overwrite", label: "Overwrite" },
      ],
      default: "suffix",
    },
    {
      kind: "toggle",
      flag: "--by-ext",
      label: "Group by ext",
      description: "Place into ext sub-folders",
      default: false,
    },
    {
      kind: "toggle",
      flag: "--dry-run",
      label: "Dry run",
      description: "Preview without applying",
      default: false,
    },
    {
      kind: "toggle",
      flag: "--verbose",
      label: "Verbose",
      description: "List every copied file",
      default: false,
    },
  ],
};

// ─── Output generators ────────────────────────────────────────────────────────

type Line = {
  type: "cmd" | "info" | "success" | "warn" | "comment" | "error";
  text: string;
};

function generateSeparateOutput(
  flags: Record<string, string | boolean>,
): Line[] {
  const mode = flags["--mode"] as string;
  const dryRun = flags["--dry-run"] as boolean;
  const verbose = flags["--verbose"] as boolean;
  const recursive = flags["--recursive"] as boolean;

  const modeLabel =
    {
      ext: "extension",
      type: "file type",
      date: "modified date",
      file: "filename prefix",
    }[mode] ?? mode;
  const lines: Line[] = [
    {
      type: "comment",
      text: `# Grouping files by ${modeLabel}${recursive ? " (recursive)" : ""}`,
    },
    {
      type: "info",
      text: `→  Scanning ./downloads/${recursive ? " + subdirectories" : ""}`,
    },
    { type: "info", text: "→  Found 24 files to organize" },
  ];

  if (mode === "ext") {
    if (verbose)
      lines.push({
        type: "info",
        text: "→  ./downloads/report_2024.pdf → ./downloads/pdf/",
      });
    lines.push({
      type: "success",
      text: "✔  .pdf  →  ./downloads/pdf/        (6 files)",
    });
    lines.push({
      type: "success",
      text: "✔  .jpg  →  ./downloads/jpg/        (9 files)",
    });
    lines.push({
      type: "success",
      text: "✔  .csv  →  ./downloads/csv/        (4 files)",
    });
    lines.push({
      type: "success",
      text: "✔  .py   →  ./downloads/py/         (3 files)",
    });
  } else if (mode === "type") {
    if (verbose)
      lines.push({
        type: "info",
        text: "→  ./downloads/report_2024.pdf → ./downloads/documents/",
      });
    lines.push({
      type: "success",
      text: "✔  Documents  →  ./downloads/documents/  (8 files)",
    });
    lines.push({
      type: "success",
      text: "✔  Images     →  ./downloads/images/     (9 files)",
    });
    lines.push({
      type: "success",
      text: "✔  Data       →  ./downloads/data/       (4 files)",
    });
    lines.push({
      type: "success",
      text: "✔  Scripts    →  ./downloads/scripts/    (3 files)",
    });
  } else if (mode === "date") {
    if (verbose)
      lines.push({
        type: "info",
        text: "→  ./downloads/report_2024.pdf → ./downloads/2024-03-15/",
      });
    lines.push({
      type: "success",
      text: "✔  2024-03-15  →  ./downloads/2024-03-15/  (11 files)",
    });
    lines.push({
      type: "success",
      text: "✔  2024-03-16  →  ./downloads/2024-03-16/  (8 files)",
    });
    lines.push({
      type: "success",
      text: "✔  2024-03-17  →  ./downloads/2024-03-17/  (5 files)",
    });
  } else {
    if (verbose)
      lines.push({
        type: "info",
        text: "→  ./downloads/report_2024.pdf → ./downloads/report/",
      });
    lines.push({
      type: "success",
      text: "✔  report_*  →  ./downloads/report/  (4 files)",
    });
    lines.push({
      type: "success",
      text: "✔  photo_*   →  ./downloads/photo/   (9 files)",
    });
    lines.push({
      type: "success",
      text: "✔  data_*    →  ./downloads/data/    (7 files)",
    });
  }

  lines.push({
    type: "warn",
    text: "⚠  2 files skipped (unrecognized format)",
  });

  if (dryRun) {
    lines.push({ type: "warn", text: "⚠  DRY RUN — no files were moved" });
    lines.push({ type: "info", text: "→  Remove --dry-run to apply changes" });
  } else {
    lines.push({
      type: "success",
      text: "✔  Done — 22 files organized successfully",
    });
  }
  return lines;
}

function generateRenameOutput(flags: Record<string, string | boolean>): Line[] {
  const pattern = flags["--pattern"] as string;
  const ext = flags["--ext"] as string;
  const dryRun = flags["--dry-run"] as boolean;
  const verbose = flags["--verbose"] as boolean;

  const extLabel = ext === "all" ? "all files" : ext;
  const lines: Line[] = [
    { type: "comment", text: `# Pattern: ${pattern}  •  Filter: ${extLabel}` },
    { type: "info", text: "→  Scanning ./photos/  —  18 files found" },
  ];

  if (pattern === "{date}_{name}") {
    lines.push({
      type: "success",
      text: "✔  photo_001.jpg     →  2024-03-15_photo_001.jpg",
    });
    lines.push({
      type: "success",
      text: "✔  photo_002.jpg     →  2024-03-15_photo_002.jpg",
    });
    if (verbose) {
      lines.push({
        type: "success",
        text: "✔  screenshot.png   →  2024-03-16_screenshot.png",
      });
      lines.push({
        type: "success",
        text: "✔  diagram.pdf      →  2024-03-16_diagram.pdf",
      });
    }
  } else if (pattern === "{name}_{index}") {
    lines.push({
      type: "success",
      text: "✔  photo.jpg         →  photo_001.jpg",
    });
    lines.push({
      type: "success",
      text: "✔  photo.jpg (dup)   →  photo_002.jpg",
    });
    if (verbose) {
      lines.push({
        type: "success",
        text: "✔  notes.txt        →  notes_001.txt",
      });
    }
  } else if (pattern === "{type}_{name}") {
    lines.push({
      type: "success",
      text: "✔  photo_001.jpg     →  image_photo_001.jpg",
    });
    lines.push({
      type: "success",
      text: "✔  report.pdf        →  document_report.pdf",
    });
    if (verbose) {
      lines.push({
        type: "success",
        text: "✔  script.py        →  script_script.py",
      });
    }
  } else {
    lines.push({
      type: "success",
      text: "✔  photo_001.jpg     →  photo_001_bak.jpg",
    });
    lines.push({
      type: "success",
      text: "✔  notes.txt         →  notes_bak.txt",
    });
    if (verbose) {
      lines.push({
        type: "success",
        text: "✔  report.pdf       →  report_bak.pdf",
      });
    }
  }

  if (!verbose) lines.push({ type: "info", text: "   ... 16 more files" });

  if (dryRun) {
    lines.push({ type: "warn", text: "⚠  DRY RUN — no files were renamed" });
    lines.push({ type: "info", text: "→  Remove --dry-run to apply" });
  } else {
    lines.push({ type: "success", text: "✔  18 files renamed successfully" });
    lines.push({
      type: "info",
      text: "→  History saved. Run 'filecraft revert' to undo.",
    });
  }
  return lines;
}

function generateMergeOutput(flags: Record<string, string | boolean>): Line[] {
  const conflict = flags["--on-conflict"] as string;
  const byExt = flags["--by-ext"] as boolean;
  const dryRun = flags["--dry-run"] as boolean;
  const verbose = flags["--verbose"] as boolean;

  const lines: Line[] = [
    {
      type: "comment",
      text: `# Merging ./downloads + ./desktop → ./archive/${byExt ? " (grouped by ext)" : ""}`,
    },
    { type: "info", text: "→  Source 1: ./downloads/  —  42 files" },
    { type: "info", text: "→  Source 2: ./desktop/    —  17 files" },
    { type: "warn", text: "⚠  3 filename conflicts detected" },
  ];

  if (conflict === "suffix") {
    lines.push({
      type: "success",
      text: "✔  Conflict strategy: auto-suffix  (_1, _2…)",
    });
    if (verbose)
      lines.push({
        type: "info",
        text: "   report.pdf → report_1.pdf (conflict)",
      });
  } else if (conflict === "skip") {
    lines.push({
      type: "success",
      text: "✔  Conflict strategy: skip duplicates",
    });
    if (verbose)
      lines.push({
        type: "warn",
        text: "   Skipping report.pdf — already exists in dest",
      });
  } else {
    lines.push({
      type: "warn",
      text: "⚠  Conflict strategy: overwrite — 3 files replaced",
    });
    if (verbose)
      lines.push({
        type: "info",
        text: "   report.pdf overwritten in ./archive/",
      });
  }

  if (byExt) {
    lines.push({
      type: "success",
      text: "✔  Sorted into ./archive/pdf/   (14 files)",
    });
    lines.push({
      type: "success",
      text: "✔  Sorted into ./archive/jpg/   (21 files)",
    });
    lines.push({
      type: "success",
      text: "✔  Sorted into ./archive/other/ (21 files)",
    });
  } else {
    lines.push({ type: "success", text: "✔  Copied 59 files to ./archive/" });
  }

  if (dryRun) {
    lines.push({ type: "warn", text: "⚠  DRY RUN — no files were moved" });
    lines.push({ type: "info", text: "→  Remove --dry-run to apply changes" });
  } else {
    lines.push({ type: "success", text: "✔  Merge complete. 0 files lost." });
  }
  return lines;
}

// ─── Command string builder ───────────────────────────────────────────────────

function buildCommand(
  cmd: DemoKey,
  flags: Record<string, string | boolean>,
): string {
  const base: Record<DemoKey, string> = {
    separate: "filecraft separate",
    rename: "filecraft rename",
    merge: "filecraft merge --sources ./downloads ./desktop --dest ./archive",
  };
  const defs = flagDefs[cmd];
  const parts: string[] = [base[cmd]];

  for (const def of defs) {
    const val = flags[def.flag];
    if (def.kind === "toggle") {
      if (val) parts.push(def.flag);
    } else {
      const isDefault = val === def.default;
      // for select: only skip if value is default and it's an optional flag
      const skip = def.flag === "--ext" && val === "all";
      if (!skip) {
        const raw = val as string;
        const needsQuotes = raw.includes("{");
        parts.push(`${def.flag} ${needsQuotes ? `'${raw}'` : raw}`);
      }
    }
  }
  return parts.join(" ");
}

// ─── Initial flag states ──────────────────────────────────────────────────────

function initFlags(cmd: DemoKey): Record<string, string | boolean> {
  const out: Record<string, string | boolean> = {};
  for (const def of flagDefs[cmd]) {
    out[def.flag] = def.default;
  }
  return out;
}

const typeColor: Record<string, string> = {
  info: "#64748b",
  success: "#34d399",
  warn: "#fbbf24",
  comment: "#475569",
  error: "#f87171",
};

const tabs: { key: DemoKey; label: string; color: string }[] = [
  { key: "separate", label: "separate", color: "#22d3ee" },
  { key: "rename", label: "rename", color: "#818cf8" },
  { key: "merge", label: "merge", color: "#34d399" },
];

// ─── Component ───────────────────────────────────────────────────────────────

export function CliDemo() {
  const [active, setActive] = useState<DemoKey>("separate");
  const [flagState, setFlagState] = useState<
    Record<DemoKey, Record<string, string | boolean>>
  >({
    separate: initFlags("separate"),
    rename: initFlags("rename"),
    merge: initFlags("merge"),
  });
  const [openSelect, setOpenSelect] = useState<string | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const prevActive = useRef(active);

  const flags = flagState[active];

  const updateFlag = (flag: string, value: string | boolean) => {
    setFlagState((prev) => ({
      ...prev,
      [active]: { ...prev[active], [flag]: value },
    }));
    setAnimKey((k) => k + 1);
  };

  useEffect(() => {
    if (prevActive.current !== active) {
      setAnimKey((k) => k + 1);
      prevActive.current = active;
    }
  }, [active]);

  const cmd = buildCommand(active, flags);
  const output =
    active === "separate"
      ? generateSeparateOutput(flags)
      : active === "rename"
        ? generateRenameOutput(flags)
        : generateMergeOutput(flags);

  const activeTab = tabs.find((t) => t.key === active)!;

  return (
    <section id="demo" className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.04)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span
            className="inline-block mb-3 text-xs px-3 py-1 rounded-full border font-mono"
            style={{
              borderColor: "rgba(34,211,238,0.3)",
              color: "#22d3ee",
              background: "rgba(34,211,238,0.06)",
            }}
          >
            Interactive CLI Demo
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
            Build your command
          </h2>
          <p
            className="mt-3 max-w-sm mx-auto text-sm"
            style={{ fontFamily: "'Inter', sans-serif", color: "#64748b" }}
          >
            Toggle flags and watch the terminal output update live.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-5 items-start">
          {/* ── Left panel: flag builder ── */}
          <div className="w-full lg:w-72 shrink-0 space-y-3">
            {/* Command tabs */}
            <div
              className="rounded-xl border p-1 flex gap-1"
              style={{
                borderColor: "rgba(148,163,184,0.1)",
                background: "rgba(6,12,24,0.8)",
              }}
            >
              {tabs.map((tab) => (
                <button
                  type="button"
                  key={tab.key}
                  onClick={() => {
                    setActive(tab.key);
                    setOpenSelect(null);
                  }}
                  className="flex-1 py-2 px-2 rounded-lg text-xs font-mono transition-all duration-200"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    background:
                      active === tab.key ? `${tab.color}18` : "transparent",
                    color: active === tab.key ? tab.color : "#475569",
                    border:
                      active === tab.key
                        ? `1px solid ${tab.color}30`
                        : "1px solid transparent",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Flags panel */}
            <div
              className="rounded-xl border overflow-hidden"
              style={{
                borderColor: "rgba(148,163,184,0.1)",
                background: "rgba(6,12,24,0.8)",
              }}
            >
              <div
                className="px-4 py-3 border-b flex items-center gap-2"
                style={{ borderColor: "rgba(148,163,184,0.08)" }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: activeTab.color }}
                />
                <span
                  className="text-xs font-mono"
                  style={{ color: "#475569" }}
                >
                  flags & options
                </span>
              </div>
              <div className="p-3 space-y-2">
                {flagDefs[active].map((def) => (
                  <FlagControl
                    key={`${active}-${def.flag}`}
                    def={def}
                    value={flags[def.flag]}
                    onChange={(v) => updateFlag(def.flag, v)}
                    accentColor={activeTab.color}
                    openSelect={openSelect}
                    setOpenSelect={setOpenSelect}
                  />
                ))}
              </div>
            </div>

            {/* Live command preview */}
            <div
              className="rounded-xl border p-3"
              style={{
                borderColor: `${activeTab.color}20`,
                background: `${activeTab.color}06`,
              }}
            >
              <p
                className="text-xs mb-2"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: "#475569",
                }}
              >
                # live command preview
              </p>
              <code
                className="text-xs break-all leading-relaxed"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: activeTab.color,
                }}
              >
                {cmd}
              </code>
            </div>
          </div>

          {/* ── Right panel: terminal ── */}
          <div
            className="flex-1 min-w-0 rounded-2xl border overflow-hidden"
            style={{
              borderColor: "rgba(14,165,233,0.2)",
              background: "rgba(4,8,18,0.97)",
              boxShadow:
                "0 0 50px rgba(6,182,212,0.07), 0 20px 50px rgba(0,0,0,0.5)",
            }}
          >
            {/* Window chrome */}
            <div
              className="flex items-center justify-between px-5 py-3.5 border-b"
              style={{
                borderColor: "rgba(14,165,233,0.12)",
                background: "rgba(14,165,233,0.03)",
              }}
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: "#ef4444", opacity: 0.8 }}
                />
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: "#f59e0b", opacity: 0.8 }}
                />
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: "#22c55e", opacity: 0.8 }}
                />
              </div>
              <div className="flex items-center gap-1.5">
                <Terminal
                  size={12}
                  style={{ color: "#22d3ee", opacity: 0.6 }}
                />
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: "#334155",
                  }}
                >
                  filecraft — zsh
                </span>
              </div>
              <div className="flex items-center gap-1">
                <div
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ background: "#34d399" }}
                />
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: "#334155",
                  }}
                >
                  live
                </span>
              </div>
            </div>

            {/* Output */}
            <div className="p-6 min-h-96 font-mono text-sm">
              {/* Prompt */}
              <div
                key={`prompt-${animKey}`}
                className="flex items-start gap-2 mb-4 flex-wrap"
                style={{ animation: "fadeInLine 0.25s ease-out both" }}
              >
                <span style={{ color: "#22d3ee", opacity: 0.8 }}>
                  ~/projects
                </span>
                <span style={{ color: "#475569" }}>on</span>
                <span style={{ color: "#818cf8" }}>⎇ main</span>
                <span style={{ color: "#64748b" }}>❯</span>
                <span
                  className="break-all"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.8rem",
                    color: "#f0f6ff",
                  }}
                >
                  {cmd}
                </span>
                <span
                  className="w-2 h-4 inline-block animate-pulse shrink-0"
                  style={{ background: "#22d3ee", opacity: 0.6 }}
                />
              </div>

              {/* Output lines */}
              <div key={`output-${animKey}`} className="space-y-1">
                {output.map((line, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.75rem",
                      color: typeColor[line.type] ?? "#94a3b8",
                      animation: "fadeInLine 0.18s ease-out both",
                      animationDelay: `${i * 0.04}s`,
                    }}
                  >
                    {line.type !== "comment" && (
                      <ChevronRight
                        size={10}
                        className="mt-0.5 shrink-0 opacity-30"
                      />
                    )}
                    {line.type === "comment" && (
                      <span className="shrink-0 w-4" />
                    )}
                    <span>{line.text}</span>
                  </div>
                ))}
              </div>

              {/* Next prompt */}
              <div className="mt-4 flex items-center gap-2 opacity-30">
                <span
                  style={{
                    color: "#22d3ee",
                    fontSize: "0.75rem",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  ~/projects ❯
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInLine {
          from { opacity: 0; transform: translateX(-5px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}

// ─── FlagControl ──────────────────────────────────────────────────────────────

function FlagControl({
  def,
  value,
  onChange,
  accentColor,
  openSelect,
  setOpenSelect,
}: {
  def: FlagDef;
  value: string | boolean;
  onChange: (v: string | boolean) => void;
  accentColor: string;
  openSelect: string | null;
  setOpenSelect: (k: string | null) => void;
}) {
  const isOpen = openSelect === def.flag;

  if (def.kind === "toggle") {
    const on = value as boolean;
    return (
      <button
        type="button"
        onClick={() => onChange(!on)}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border transition-all duration-150"
        style={{
          borderColor: on ? `${accentColor}30` : "rgba(148,163,184,0.08)",
          background: on ? `${accentColor}0c` : "transparent",
        }}
      >
        <div className="text-left">
          <div className="flex items-center gap-1.5">
            <code
              className="text-xs"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: on ? accentColor : "#475569",
              }}
            >
              {def.flag}
            </code>
          </div>
          <p
            className="text-xs mt-0.5"
            style={{ fontFamily: "'Inter', sans-serif", color: "#334155" }}
          >
            {def.description}
          </p>
        </div>
        {on ? (
          <ToggleRight
            size={18}
            style={{ color: accentColor, flexShrink: 0 }}
          />
        ) : (
          <ToggleLeft size={18} style={{ color: "#334155", flexShrink: 0 }} />
        )}
      </button>
    );
  }

  // select
  const selected = def.options.find((o) => o.value === value) ?? def.options[0];
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpenSelect(isOpen ? null : def.flag)}
        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg border transition-all duration-150"
        style={{
          borderColor: `${accentColor}30`,
          background: `${accentColor}08`,
        }}
      >
        <div className="text-left">
          <code
            className="text-xs"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: accentColor,
            }}
          >
            {def.flag}
          </code>
          <p
            className="text-xs mt-0.5"
            style={{ fontFamily: "'Inter', sans-serif", color: "#475569" }}
          >
            {selected.label}
          </p>
        </div>
        <ChevronDown
          size={14}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          style={{ color: "#475569", flexShrink: 0 }}
        />
      </button>
      {isOpen && (
        <div
          className="absolute left-0 right-0 z-50 mt-1 rounded-xl border overflow-hidden shadow-xl"
          style={{
            borderColor: "rgba(148,163,184,0.12)",
            background: "#080f1e",
          }}
        >
          {def.options.map((opt) => (
            <button
              type="button"
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpenSelect(null);
              }}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-left transition-colors hover:bg-white/5"
            >
              <div
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{
                  background: opt.value === value ? accentColor : "#1e293b",
                }}
              />
              <span
                className="text-xs"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: opt.value === value ? accentColor : "#64748b",
                }}
              >
                {opt.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
