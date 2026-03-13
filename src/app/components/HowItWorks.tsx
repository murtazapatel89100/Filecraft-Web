import { ArrowRight, CheckCircle2, FolderOpen, Terminal } from "lucide-react";

const steps = [
  {
    icon: FolderOpen,
    label: "Messy Files",
    description:
      "Your unorganized directory with random files of all types scattered around.",
    color: "#f97316",
    files: ["report.pdf", "photo.jpg", "notes.txt", "data.csv", "video.mp4"],
  },
  {
    icon: Terminal,
    label: "Filecraft CLI",
    description:
      "Run a single command. Filecraft analyzes, plans, and previews changes.",
    color: "#22d3ee",
    files: ["filecraft separate", "--mode ext", "--dry-run", "--verbose"],
  },
  {
    icon: CheckCircle2,
    label: "Organized Folders",
    description:
      "Files neatly placed into typed subdirectories. Clean, consistent, reversible.",
    color: "#34d399",
    files: ["📁 docs/", "📁 images/", "📁 data/", "📁 videos/"],
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 px-4 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-0 w-full h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(6,182,212,0.1), transparent)",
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
            How it works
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
            Three steps to clarity
          </h2>
          <p
            className="mt-3 max-w-md mx-auto text-sm"
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#64748b",
              lineHeight: 1.7,
            }}
          >
            From chaos to clean in a single command. Filecraft handles the logic
            so you don't have to.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-stretch gap-4 md:gap-0">
          {steps.map((step, i) => (
            <div
              key={step.label}
              className="flex flex-col md:flex-row items-center flex-1"
            >
              <StepCard {...step} index={i + 1} />
              {i < steps.length - 1 && (
                <div className="flex items-center justify-center my-2 md:my-0 md:mx-2 shrink-0">
                  <div className="hidden md:flex flex-col items-center gap-1">
                    <div
                      className="w-8 h-px"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(6,182,212,0.3), rgba(6,182,212,0.7))",
                      }}
                    />
                    <ArrowRight
                      size={14}
                      style={{ color: "#22d3ee", opacity: 0.7 }}
                    />
                    <div
                      className="w-8 h-px"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(6,182,212,0.7), rgba(6,182,212,0.3))",
                      }}
                    />
                  </div>
                  <ArrowRight
                    size={18}
                    className="md:hidden rotate-90"
                    style={{ color: "#22d3ee", opacity: 0.5 }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Connector line */}
        <div className="mt-16 flex items-center gap-3">
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(6,182,212,0.3))",
            }}
          />
          <code
            className="text-xs px-3 py-1.5 rounded-lg border"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "#64748b",
              borderColor: "rgba(148,163,184,0.1)",
              background: "rgba(6,12,24,0.6)",
            }}
          >
            # filecraft handles the rest
          </code>
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,182,212,0.3), transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function StepCard({
  icon: Icon,
  label,
  description,
  color,
  files,
  index,
}: {
  icon: React.ElementType;
  label: string;
  description: string;
  color: string;
  files: string[];
  index: number;
}) {
  return (
    <div
      className="flex-1 rounded-2xl border p-6 relative"
      style={{
        borderColor: `${color}25`,
        background: `linear-gradient(135deg, ${color}08 0%, rgba(6,12,24,0.8) 100%)`,
      }}
    >
      <div
        className="absolute top-4 right-4 text-xs font-mono"
        style={{ color: `${color}50` }}
      >
        0{index}
      </div>

      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${color}15`, border: `1px solid ${color}30` }}
      >
        <Icon size={18} style={{ color }} />
      </div>

      <h3
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "1rem",
          fontWeight: 600,
          color: "#e2e8f0",
        }}
      >
        {label}
      </h3>
      <p
        className="mt-1 text-sm"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#64748b",
          lineHeight: 1.65,
        }}
      >
        {description}
      </p>

      <div className="mt-4 space-y-1.5">
        {files.map((f) => (
          <div key={f} className="flex items-center gap-2">
            <div
              className="w-1 h-1 rounded-full"
              style={{ background: color, opacity: 0.6 }}
            />
            <span
              className="text-xs"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "#475569",
              }}
            >
              {f}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
