"use client";
import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { CliDemo } from "./components/CliDemo";
import { Install } from "./components/Install";
import { OpenSource } from "./components/OpenSource";
import { Footer } from "./components/Footer";
import { SignInPopup } from "./components/SignInPopup";
import { Bell } from "lucide-react";

export default function App() {
  const [showPopup, setShowPopup] = useState(false);

  // Auto-show popup after 8 seconds (first visit feel)
  useEffect(() => {
    const dismissed = sessionStorage.getItem("fc_popup_dismissed");
    if (dismissed) return;
    const t = setTimeout(() => setShowPopup(true), 8000);
    return () => clearTimeout(t);
  }, []);

  const handleClose = () => {
    setShowPopup(false);
    sessionStorage.setItem("fc_popup_dismissed", "1");
  };

  return (
    <div
      style={{
        background: "#060d1a",
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <CliDemo />
        <Install />
        <OpenSource />
      </main>
      <Footer />

      {/* Floating notification bell */}
      <button
        type="button"
        onClick={() => setShowPopup(true)}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 group"
        style={{
          background: "linear-gradient(135deg, #0ea5e9, #06b6d4)",
          boxShadow: "0 0 24px rgba(6,182,212,0.45)",
        }}
        title="Get release notifications"
      >
        <Bell size={18} style={{ color: "#fff" }} />
        {/* Pulse ring */}
        <span
          className="absolute inset-0 rounded-full animate-ping opacity-30"
          style={{ background: "rgba(6,182,212,0.5)" }}
        />
        {/* Tooltip */}
        <span
          className="absolute right-14 bottom-1 whitespace-nowrap text-xs px-2.5 py-1.5 rounded-lg border opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
          style={{
            fontFamily: "'Inter', sans-serif",
            background: "rgba(6,10,20,0.95)",
            borderColor: "rgba(34,211,238,0.2)",
            color: "#94a3b8",
          }}
        >
          Get release notifications
        </span>
      </button>

      {showPopup && <SignInPopup onClose={handleClose} />}
    </div>
  );
}
