"use client";
import { Github, Menu, Terminal, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#demo", label: "Demo" },
  { href: "#install", label: "Install" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        borderColor: "rgba(148,163,184,0.08)",
        background: "rgba(7,13,26,0.85)",
        backdropFilter: "blur(16px)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
              boxShadow: "0 0 12px rgba(6,182,212,0.4)",
            }}
          >
            <Terminal size={13} style={{ color: "#fff" }} />
          </div>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: "0.95rem",
              color: "#f0f6ff",
            }}
          >
            Filecraft
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm transition-colors duration-200 hover:text-cyan-400"
              style={{ fontFamily: "'Inter', sans-serif", color: "#64748b" }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/murtazapatel89100/Filecraft"
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex items-center gap-1.5 text-sm transition-colors hover:text-cyan-400"
            style={{ fontFamily: "'Inter', sans-serif", color: "#64748b" }}
          >
            <Github size={15} />
            GitHub
          </a>
          <a
            href="#install"
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:-translate-y-0.5"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
              color: "#fff",
              boxShadow: "0 0 14px rgba(6,182,212,0.3)",
            }}
          >
            Install
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden p-1.5 rounded-lg"
            style={{ color: "#94a3b8" }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t px-4 py-4 space-y-3"
          style={{
            borderColor: "rgba(148,163,184,0.08)",
            background: "rgba(7,13,26,0.97)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-sm"
              style={{ fontFamily: "'Inter', sans-serif", color: "#64748b" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm"
            style={{ fontFamily: "'Inter', sans-serif", color: "#64748b" }}
          >
            <Github size={14} /> GitHub
          </a>
        </div>
      )}
    </header>
  );
}
