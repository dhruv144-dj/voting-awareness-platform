"use client";

import React, { useEffect, useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EducationHub from "@/components/EducationHub";
import VotingJourney from "@/components/VotingJourney";
import EVMSimulator from "@/components/EVMSimulator";
import EligibilityChecker from "@/components/EligibilityChecker";
import RegistrationCards from "@/components/RegistrationCards";
import DocumentsGuide from "@/components/DocumentsGuide";
import MythsFacts from "@/components/MythsFacts";
import FAQ from "@/components/FAQ";
import ResourcesHub from "@/components/ResourcesHub";
import Footer from "@/components/Footer";
import { ArrowUp } from "lucide-react";
import "@/lib/i18n"; // Ensure i18n is initialized

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Reveal content immediately on mount
    setLoaded(true);

    // Scroll-to-top visibility
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      {/* Page Loader - minimal and non-blocking */}
      {!loaded && (
        <div id="page-loader">
          <span style={{ fontSize: "1.5rem", fontWeight: 700, color: "#FFFFFF", letterSpacing: "0.05em" }}>
            VOTE INDIA
          </span>
          <div className="loader-ring" />
        </div>
      )}

      <main style={{ position: "relative", minHeight: "100vh", backgroundColor: "#FFFFFF", overflow: "hidden" }}>
        <Navbar />

        <div style={{ opacity: loaded ? 1 : 0 }}>
          <Hero />
          <EducationHub />
          <VotingJourney />
          <EVMSimulator />
          <EligibilityChecker />
          <RegistrationCards />
          <DocumentsGuide />
          <MythsFacts />
          <FAQ />
          <ResourcesHub />
          <Footer />
        </div>

        {/* Floating Scroll-to-Top */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={`scroll-top-btn ${showScrollTop ? "visible" : ""}`}
          style={{
            position: "fixed",
            bottom: 32,
            right: 32,
            zIndex: 40,
            width: 48,
            height: 48,
            backgroundColor: "#FF6B00",
            color: "#FFFFFF",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 4px 16px rgba(255,107,0,0.3)",
          }}
        >
          <ArrowUp style={{ width: 20, height: 20 }} />
        </button>
      </main>
    </>
  );
}