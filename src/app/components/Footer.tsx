import { ExternalLink, Github, Terminal } from "lucide-react";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/murtazapatel89100/Filecraft",
    icon: Github,
  },
  {
    label: "PyPI",
    href: "https://pypi.org/project/filecraft-cli/",
    icon: ExternalLink,
  },
  {
    label: "Documentation",
    href: "https://github.com/murtazapatel89100/Filecraft#readme",
    icon: ExternalLink,
  },
  { label: "Portfolio", href: "https://murtazapatel.dev/", icon: ExternalLink },
];

export function Footer() {
  return (
    <footer
      className="relative border-t py-12 px-4"
      style={{ borderColor: "rgba(148,163,184,0.08)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
                boxShadow: "0 0 10px rgba(6,182,212,0.3)",
              }}
            >
              <Terminal size={13} style={{ color: "#fff" }} />
            </div>
            <div>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  color: "#f0f6ff",
                }}
              >
                Filecraft
              </span>
              <p
                className="text-xs"
                style={{ fontFamily: "'Inter', sans-serif", color: "#334155" }}
              >
                {`MIT License © ${new Date().getFullYear()} Murtaza Patel`}
              </p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center gap-6 justify-center">
            {links.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="flex items-center gap-1.5 text-sm transition-colors duration-200 hover:text-cyan-400"
                style={{ fontFamily: "'Inter', sans-serif", color: "#475569" }}
              >
                <Icon size={13} />
                {label}
              </a>
            ))}
          </nav>

          {/* Tagline */}
          <p
            className="text-xs"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "#1e3a5f",
            }}
          >
            # made with{" "}
            <span style={{ color: "#22d3ee", opacity: 0.5 }}>♥</span> for the
            terminal
          </p>
        </div>

        {/* Bottom gradient line */}
        <div
          className="mt-8 h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(6,182,212,0.2), transparent)",
          }}
        />
      </div>
    </footer>
  );
}
