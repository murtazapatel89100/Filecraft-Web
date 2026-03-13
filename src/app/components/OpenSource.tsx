import {
  Archive,
  Download,
  ExternalLink,
  GitFork,
  Github,
  Package,
  Star,
  Tag,
  Users,
} from "lucide-react";

const githubStats = [
  { icon: Star, label: "Stars", value: "1+" },
  { icon: GitFork, label: "Forks", value: "-" },
  { icon: Users, label: "Contributors", value: "1" },
];

const pypiStats = [
  { icon: Download, label: "Downloads", value: "500+" },
  { icon: Tag, label: "Latest", value: "v1.1.0" },
  { icon: Package, label: "Py versions", value: "3.10 >" },
];

const aurStats = [
  { icon: Package, label: "Python pkg", value: "filecraft" },
  { icon: Archive, label: "Binary pkg", value: "filecraft-bin" },
];

export function OpenSource() {
  return (
    <section id="open-source" className="relative py-24 px-4 overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(6,182,212,0.07) 0%, rgba(14,165,233,0.04) 40%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto space-y-5">
        {/* ── GitHub card ── */}
        <SourceCard
          accentColor="#22d3ee"
          gradientFrom="rgba(6,182,212,0.06)"
          gradientTo="rgba(14,165,233,0.03)"
          badgeText="Open Source"
          icon={<Github size={20} style={{ color: "#22d3ee" }} />}
          iconBg="rgba(34,211,238,0.1)"
          iconBorder="rgba(34,211,238,0.2)"
          headingLine1="Built in public,"
          headingLine2="open to all."
          body="Filecraft is fully open source under the MIT license. Report bugs, request features, submit PRs — contributions of all sizes are welcome. Check out the contribution guide to get started."
          ctas={[
            {
              label: "Star on GitHub",
              href: "https://github.com/murtazapatel89100/Filecraft",
              icon: <Github size={14} />,
              primary: true,
            },
            {
              label: "Contribute",
              href: "https://github.com/murtazapatel89100/Filecraft/blob/main/CONTRIBUTING.md",
              icon: <GitFork size={14} />,
              primary: false,
            },
          ]}
          stats={githubStats}
          statAccent="#22d3ee"
          cornerGradId="grad-gh"
        />

        {/* ── PyPI card ── */}
        <SourceCard
          accentColor="#f59e0b"
          gradientFrom="rgba(245,158,11,0.05)"
          gradientTo="rgba(251,146,60,0.02)"
          badgeText="PyPI Package"
          icon={<Package size={20} style={{ color: "#f59e0b" }} />}
          iconBg="rgba(245,158,11,0.1)"
          iconBorder="rgba(245,158,11,0.2)"
          headingLine1="Available on PyPI,"
          headingLine2="pip-ready."
          body="Install filecraft-cli with pip or pipx in seconds. Published on the Python Package Index, fully versioned with changelogs and semantic releases. Always stable, always auditable."
          ctas={[
            {
              label: "View on PyPI",
              href: "https://pypi.org/project/filecraft-cli/",
              icon: <ExternalLink size={14} />,
              primary: true,
              color: "#f59e0b",
              shadow: "rgba(245,158,11,0.25)",
            },
            {
              label: "Changelog",
              href: "https://pypi.org/project/filecraft-cli/#changelog",
              icon: <Tag size={14} />,
              primary: false,
            },
          ]}
          stats={pypiStats}
          statAccent="#f59e0b"
          cornerGradId="grad-pypi"
          cornerStroke="#f59e0b"
        />

        {/* ── AUR card ── */}
        <SourceCard
          accentColor="#ff9500"
          gradientFrom="rgba(255,149,0,0.05)"
          gradientTo="rgba(255,149,0,0.02)"
          badgeText="AUR Package"
          icon={<Archive size={20} style={{ color: "#ff9500" }} />}
          iconBg="rgba(255,149,0,0.1)"
          iconBorder="rgba(255,149,0,0.2)"
          headingLine1="Available on AUR,"
          headingLine2="arch-ready."
          body="Install filecraft-cli with pacman in seconds. Published on the Arch User Repository, fully versioned with changelogs and semantic releases. Always stable, always auditable."
          ctas={[
            {
              label: "View on AUR",
              href: "https://aur.archlinux.org/packages/filecraft-cli",
              icon: <ExternalLink size={14} />,
              primary: true,
              color: "#ff9500",
              shadow: "rgba(255,149,0,0.25)",
            },
            {
              label: "Changelog",
              href: "https://aur.archlinux.org/packages/filecraft-cli/#changelog",
              icon: <Tag size={14} />,
              primary: false,
            },
          ]}
          stats={aurStats}
          statAccent="#ff9500"
          cornerGradId="grad-aur"
          cornerStroke="#ff9500"
        />
      </div>
    </section>
  );
}

// ─── Reusable card ────────────────────────────────────────────────────────────

function SourceCard({
  accentColor,
  gradientFrom,
  gradientTo,
  badgeText,
  icon,
  iconBg,
  iconBorder,
  headingLine1,
  headingLine2,
  body,
  ctas,
  stats,
  statAccent,
  cornerGradId,
  cornerStroke = "#22d3ee",
}: {
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
  badgeText: string;
  icon: React.ReactNode;
  iconBg: string;
  iconBorder: string;
  headingLine1: string;
  headingLine2: string;
  body: string;
  ctas: {
    label: string;
    href: string;
    icon: React.ReactNode;
    primary: boolean;
    color?: string;
    shadow?: string;
  }[];
  stats: { icon: React.ElementType; label: string; value: string }[];
  statAccent: string;
  cornerGradId: string;
  cornerStroke?: string;
}) {
  return (
    <div
      className="rounded-3xl border p-8 md:p-12 relative overflow-hidden"
      style={{
        borderColor: `${accentColor}25`,
        background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 50%, rgba(4,8,18,0.8) 100%)`,
      }}
    >
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-40 h-40 pointer-events-none opacity-20">
        <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
          <title>Decorative corner accent</title>
          <path
            d="M160 0 L160 160 L0 160"
            stroke={`url(#${cornerGradId})`}
            strokeWidth="1"
          />
          <path
            d="M160 35 L125 35 L125 160"
            stroke={`url(#${cornerGradId})`}
            strokeWidth="0.5"
          />
          <defs>
            <linearGradient
              id={cornerGradId}
              x1="0"
              y1="0"
              x2="160"
              y2="160"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor={cornerStroke} />
              <stop offset="1" stopColor={cornerStroke} stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="flex flex-col md:flex-row items-start gap-8">
        {/* Content */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: iconBg, border: `1px solid ${iconBorder}` }}
            >
              {icon}
            </div>
            <span
              className="text-xs font-mono px-3 py-1 rounded-full"
              style={{
                color: accentColor,
                background: `${accentColor}10`,
                border: `1px solid ${accentColor}25`,
              }}
            >
              {badgeText}
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
              fontWeight: 700,
              color: "#f0f6ff",
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}
          >
            {headingLine1}
            <br />
            <span
              style={{
                background: `linear-gradient(135deg, ${accentColor}, ${accentColor}aa)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {headingLine2}
            </span>
          </h2>

          <p
            className="mt-4 text-sm"
            style={{
              fontFamily: "'Inter', sans-serif",
              color: "#64748b",
              lineHeight: 1.8,
              maxWidth: 380,
            }}
          >
            {body}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {ctas.map((cta) => (
              <a
                key={cta.label}
                href={cta.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
                style={
                  cta.primary
                    ? {
                        fontFamily: "'Inter', sans-serif",
                        background: `linear-gradient(135deg, ${cta.color ?? "#0ea5e9"}, ${cta.color ? `${cta.color}cc` : "#06b6d4"})`,
                        color: "#fff",
                        boxShadow: `0 0 20px ${cta.shadow ?? "rgba(6,182,212,0.25)"}`,
                      }
                    : {
                        fontFamily: "'Inter', sans-serif",
                        borderColor: "rgba(148,163,184,0.2)",
                        color: "#94a3b8",
                        border: "1px solid rgba(148,163,184,0.2)",
                      }
                }
              >
                {cta.icon}
                {cta.label}
              </a>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-row md:flex-col gap-3 shrink-0">
          {stats.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center rounded-2xl border p-4 min-w-[88px]"
              style={{
                borderColor: `${statAccent}18`,
                background: "rgba(6,12,24,0.6)",
              }}
            >
              <Icon size={14} style={{ color: statAccent, marginBottom: 5 }} />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "#f0f6ff",
                  lineHeight: 1,
                }}
              >
                {value}
              </span>
              <span
                className="text-xs mt-1 text-center"
                style={{ fontFamily: "'Inter', sans-serif", color: "#475569" }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
