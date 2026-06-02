import {
  Eye,
  FolderKanban,
  FolderOpen,
  FolderPen,
  GitMerge,
  RotateCcw,
  Terminal,
} from "lucide-react";

const features = [
  // {
  //   icon: FileText,
  //   title: "Safe Rename",
  //   description:
  //     "Intelligently rename files with pattern matching and conflict detection — never overwrite what matters.",
  //   color: "#22d3ee",
  //   glow: "rgba(34,211,238,0.15)",
  // },
  {
    icon: FolderOpen,
    title: "Smart Organize",
    description:
      "Sort by extension, date, MIME type. Your directory structure, your way.",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.15)",
  },
  {
    icon: FolderKanban,
    title: "Smart Sorting",
    description:
      "Seperate files into folders based on extension, date, MIME type. Your directory structure, your way.",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.15)",
  },
  {
    icon: FolderPen,
    title: "Easy Renaming",
    description: "Rename files with metadata, or sequential numbering.",
    color: "#38bdf8",
    glow: "rgba(56,189,248,0.15)",
  },
  {
    icon: GitMerge,
    title: "Merge Directories",
    description:
      "Pull files from multiple scattered directories into one clean destination with deduplication.",
    color: "#818cf8",
    glow: "rgba(129,140,248,0.15)",
  },
  {
    icon: Eye,
    title: "Dry-Run Preview",
    description:
      "See exactly what will change before anything moves. Inspect every operation first.",
    color: "#34d399",
    glow: "rgba(52,211,153,0.15)",
  },
  {
    icon: RotateCcw,
    title: "Revert with History",
    description:
      "Made a mistake? Every action is logged. Roll back any operation in seconds.",
    color: "#fb923c",
    glow: "rgba(251,146,60,0.15)",
  },
  {
    icon: Terminal,
    title: "Rich Terminal UI",
    description:
      "Beautiful spinners, detailed progress bars, and color-coded feedback keep you informed without cluttering your screen.",
    color: "#a855f7",
    glow: "rgba(168,85,247,0.15)",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 px-4">
      {/* Section glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(6,182,212,0.4), transparent)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span
            className="inline-block mb-3 text-xs px-3 py-1 rounded-full border font-mono"
            style={{
              borderColor: "rgba(34,211,238,0.3)",
              color: "#22d3ee",
              background: "rgba(34,211,238,0.06)",
            }}
          >
            Features
          </span>
          <h2
            className="mt-2"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 700,
              color: "#f0f6ff",
              letterSpacing: "-0.02em",
            }}
          >
            Everything you need,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #22d3ee, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              nothing you don't
            </span>
          </h2>
          <p
            className="mt-3 max-w-md mx-auto text-sm"
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#64748b",
              lineHeight: 1.7,
            }}
          >
            Filecraft is designed to be minimal yet powerful — the right set of
            tools for developers who value clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat) => (
            <FeatureCard key={feat.title} {...feat} />
          ))}
          {/* Wide promo card */}
          <div
            className="sm:col-span-2 lg:col-span-3 rounded-2xl border p-6 flex items-center justify-between gap-6 flex-wrap"
            style={{
              borderColor: "rgba(6,182,212,0.2)",
              background:
                "linear-gradient(135deg, rgba(6,182,212,0.06) 0%, rgba(14,165,233,0.03) 100%)",
            }}
          >
            <div>
              <p className="text-sm font-mono" style={{ color: "#22d3ee" }}>
                — All operations are composable
              </p>
              <p
                className="mt-1 text-sm"
                style={{ fontFamily: "'Inter', sans-serif", color: "#94a3b8" }}
              >
                Chain commands together for powerful automation pipelines.
                Filecraft integrates seamlessly with shell scripts, cron jobs,
                and CI workflows.
              </p>
            </div>
            <code
              className="text-xs px-4 py-2 rounded-lg border whitespace-nowrap"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "#22d3ee",
                borderColor: "rgba(34,211,238,0.2)",
                background: "rgba(34,211,238,0.05)",
              }}
            >
              filecraft separate --mode ext --dry-run
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
  glow,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  glow: string;
}) {
  return (
    <div
      className="group relative rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 cursor-default"
      style={{
        borderColor: "rgba(148,163,184,0.1)",
        background: "rgba(6,12,24,0.6)",
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${glow}, transparent 70%)`,
        }}
      />

      {/* Icon */}
      <div
        className="relative w-10 h-10 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${color}15`, border: `1px solid ${color}25` }}
      >
        <Icon size={18} style={{ color }} />
      </div>

      <h3
        className="relative"
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "1rem",
          fontWeight: 600,
          color: "#e2e8f0",
          lineHeight: 1.4,
        }}
      >
        {title}
      </h3>
      <p
        className="relative mt-2 text-sm"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#64748b",
          lineHeight: 1.65,
        }}
      >
        {description}
      </p>
    </div>
  );
}
