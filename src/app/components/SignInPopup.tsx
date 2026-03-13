"use client";
import {
  ArrowRight,
  Bell,
  Check,
  Github,
  Loader,
  Mail,
  Terminal,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

type Step = "prompt" | "email" | "success";

interface SignInPopupProps {
  onClose: () => void;
}

export function SignInPopup({ onClose }: SignInPopupProps) {
  const [step, setStep] = useState<Step>("prompt");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Slight delay so the animation plays on mount
    const t = setTimeout(() => setMounted(true), 10);
    return () => clearTimeout(t);
  }, []);

  const handleClose = () => {
    setMounted(false);
    setTimeout(onClose, 250);
  };

  const validateEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStep("success");
    }, 1400);
  };

  return (
    <>
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close sign in popup"
        className="fixed inset-0 z-100 transition-all duration-300"
        style={{
          background: "rgba(4,8,18,0.75)",
          backdropFilter: "blur(6px)",
          opacity: mounted ? 1 : 0,
        }}
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className="fixed left-1/2 top-1/2 z-101 w-full max-w-md -translate-x-1/2 transition-all duration-300"
        style={{
          transform: `translate(-50%, ${mounted ? "-50%" : "-48%"})`,
          opacity: mounted ? 1 : 0,
        }}
      >
        <div
          className="relative rounded-2xl border overflow-hidden mx-4"
          style={{
            borderColor: "rgba(34,211,238,0.2)",
            background: "rgba(6,10,20,0.97)",
            boxShadow:
              "0 0 80px rgba(6,182,212,0.12), 0 40px 80px rgba(0,0,0,0.7)",
          }}
        >
          {/* Top glow bar */}
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(34,211,238,0.5), transparent)",
            }}
          />

          {/* Corner decorations */}
          <div className="absolute top-3 left-3 w-4 h-4 pointer-events-none opacity-40">
            <div className="w-full h-px" style={{ background: "#22d3ee" }} />
            <div className="w-px h-full" style={{ background: "#22d3ee" }} />
          </div>
          <div className="absolute top-3 right-12 w-4 h-4 pointer-events-none opacity-40">
            <div className="w-full h-px" style={{ background: "#22d3ee" }} />
            <div
              className="ml-auto w-px h-full"
              style={{ background: "#22d3ee" }}
            />
          </div>

          {/* Close button */}
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg transition-colors hover:bg-white/10 z-10"
            style={{ color: "#475569" }}
          >
            <X size={15} />
          </button>

          {/* Content */}
          <div className="p-7">
            {step === "prompt" && (
              <PromptStep
                onEmailStep={() => setStep("email")}
                onGithubStep={() => setStep("email")}
              />
            )}
            {step === "email" && (
              <EmailStep
                email={email}
                setEmail={setEmail}
                error={emailError}
                loading={loading}
                onSubmit={handleEmailSubmit}
                onBack={() => setStep("prompt")}
              />
            )}
            {step === "success" && (
              <SuccessStep email={email} onClose={handleClose} />
            )}
          </div>

          {/* Bottom bar */}
          <div className="px-7 pb-5">
            <p
              className="text-center text-xs"
              style={{ fontFamily: "'Inter', sans-serif", color: "#1e3a5f" }}
            >
              No spam. Unsubscribe anytime. Release notes only.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Step: Prompt ─────────────────────────────────────────────────────────────

function PromptStep({
  onEmailStep,
  onGithubStep,
}: {
  onEmailStep: () => void;
  onGithubStep: () => void;
}) {
  return (
    <div className="text-center">
      {/* Icon */}
      <div
        className="mx-auto mb-5 w-14 h-14 rounded-2xl flex items-center justify-center relative"
        style={{
          background: "rgba(34,211,238,0.08)",
          border: "1px solid rgba(34,211,238,0.2)",
        }}
      >
        <Bell size={24} style={{ color: "#22d3ee" }} />
        <span
          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-xs"
          style={{
            background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
            color: "#fff",
            fontSize: "0.6rem",
            fontWeight: 700,
          }}
        >
          1
        </span>
      </div>

      {/* Logo + name */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <div
          className="w-6 h-6 rounded-md flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #0ea5e9, #06b6d4)" }}
        >
          <Terminal size={12} style={{ color: "#fff" }} />
        </div>
        <span className="text-sm font-mono" style={{ color: "#22d3ee" }}>
          filecraft
        </span>
      </div>

      <h3
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "1.35rem",
          fontWeight: 700,
          color: "#f0f6ff",
          letterSpacing: "-0.02em",
        }}
      >
        Stay in the loop
      </h3>
      <p
        className="mt-2 text-sm"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#64748b",
          lineHeight: 1.7,
        }}
      >
        Get notified when new versions of Filecraft drop — new commands, bug
        fixes, and breaking changes. No noise, just releases.
      </p>

      {/* Feature bullets */}
      <div className="mt-5 space-y-2 text-left mb-6">
        {[
          "New release notifications",
          "Changelog highlights",
          "Breaking change warnings",
        ].map((item) => (
          <div key={item} className="flex items-center gap-2.5">
            <div
              className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: "rgba(34,211,238,0.1)",
                border: "1px solid rgba(34,211,238,0.2)",
              }}
            >
              <Check size={9} style={{ color: "#22d3ee" }} />
            </div>
            <span
              className="text-sm"
              style={{ fontFamily: "'Inter', sans-serif", color: "#94a3b8" }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onEmailStep}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
          style={{
            fontFamily: "'Inter', sans-serif",
            background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
            color: "#fff",
            boxShadow: "0 0 20px rgba(6,182,212,0.3)",
          }}
        >
          <Mail size={15} />
          Subscribe with email
          <ArrowRight size={13} />
        </button>
        <button
          type="button"
          onClick={onGithubStep}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm border transition-all duration-200 hover:bg-white/5"
          style={{
            fontFamily: "'Inter', sans-serif",
            borderColor: "rgba(148,163,184,0.15)",
            color: "#64748b",
          }}
        >
          <Github size={15} />
          Watch on GitHub instead
        </button>
      </div>
    </div>
  );
}

// ─── Step: Email form ─────────────────────────────────────────────────────────

function EmailStep({
  email,
  setEmail,
  error,
  loading,
  onSubmit,
  onBack,
}: {
  email: string;
  setEmail: (v: string) => void;
  error: string;
  loading: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onBack: () => void;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-1 text-xs mb-5 transition-colors hover:text-cyan-400"
        style={{ fontFamily: "'Inter', sans-serif", color: "#475569" }}
      >
        <ArrowRight size={11} className="rotate-180" />
        Back
      </button>

      <div className="mb-5">
        <h3
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "#f0f6ff",
            letterSpacing: "-0.02em",
          }}
        >
          Enter your email
        </h3>
        <p
          className="mt-1.5 text-sm"
          style={{ fontFamily: "'Inter', sans-serif", color: "#64748b" }}
        >
          We'll send you a message when filecraft v2 and future releases are
          live.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <div
            className="flex items-center gap-2 px-3 rounded-xl border transition-all duration-200"
            style={{
              borderColor: error
                ? "rgba(248,113,113,0.4)"
                : "rgba(34,211,238,0.2)",
              background: "rgba(6,12,24,0.8)",
            }}
          >
            <Mail
              size={14}
              style={{ color: error ? "#f87171" : "#475569", flexShrink: 0 }}
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-slate-600"
              style={{ fontFamily: "'Inter', sans-serif", color: "#e2e8f0" }}
            />
          </div>
          {error && (
            <p
              className="mt-1.5 text-xs"
              style={{ fontFamily: "'Inter', sans-serif", color: "#f87171" }}
            >
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium transition-all duration-200 disabled:opacity-70"
          style={{
            fontFamily: "'Inter', sans-serif",
            background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
            color: "#fff",
            boxShadow: "0 0 20px rgba(6,182,212,0.25)",
          }}
        >
          {loading ? (
            <>
              <Loader size={14} className="animate-spin" /> Subscribing…
            </>
          ) : (
            <>
              <Bell size={14} /> Notify me on releases
            </>
          )}
        </button>
      </form>

      {/* Code-flavored note */}
      <div
        className="mt-5 rounded-lg border p-3"
        style={{
          borderColor: "rgba(34,211,238,0.1)",
          background: "rgba(34,211,238,0.04)",
        }}
      >
        <code
          className="text-xs"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: "#334155",
          }}
        >
          # You can unsubscribe at any time
          <br />
          filecraft --unsubscribe {"<your-email>"}
        </code>
      </div>
    </div>
  );
}

// ─── Step: Success ────────────────────────────────────────────────────────────

function SuccessStep({
  email,
  onClose,
}: {
  email: string;
  onClose: () => void;
}) {
  return (
    <div className="text-center py-2">
      {/* Animated check */}
      <div
        className="mx-auto mb-5 w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{
          background: "rgba(52,211,153,0.1)",
          border: "1px solid rgba(52,211,153,0.25)",
        }}
      >
        <Check size={28} style={{ color: "#34d399" }} />
      </div>

      <h3
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "1.3rem",
          fontWeight: 700,
          color: "#f0f6ff",
          letterSpacing: "-0.02em",
        }}
      >
        You're subscribed!
      </h3>
      <p
        className="mt-2 text-sm"
        style={{
          fontFamily: "'Inter', sans-serif",
          color: "#64748b",
          lineHeight: 1.7,
        }}
      >
        We'll notify <span style={{ color: "#22d3ee" }}>{email || "you"}</span>{" "}
        whenever a new version of filecraft ships.
      </p>

      {/* Terminal message */}
      <div
        className="mt-5 rounded-xl border p-4 text-left"
        style={{
          borderColor: "rgba(52,211,153,0.15)",
          background: "rgba(52,211,153,0.04)",
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: "#ef4444", opacity: 0.7 }}
          />
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: "#f59e0b", opacity: 0.7 }}
          />
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: "#22c55e", opacity: 0.7 }}
          />
        </div>
        <code
          className="text-xs leading-relaxed"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: "#475569",
          }}
        >
          <span style={{ color: "#34d399" }}>✔</span> subscribed successfully
          <br />
          <span style={{ color: "#475569" }}>
            → watching: filecraft-cli releases
          </span>
          <br />
          <span style={{ color: "#475569" }}>→ method: email</span>
          <br />
          <span style={{ color: "#475569" }}>→ next: stay tuned for v2</span>
        </code>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="mt-5 w-full py-2.5 rounded-xl text-sm border transition-all duration-200 hover:bg-white/5"
        style={{
          fontFamily: "'Inter', sans-serif",
          borderColor: "rgba(148,163,184,0.15)",
          color: "#64748b",
        }}
      >
        Close
      </button>
    </div>
  );
}
