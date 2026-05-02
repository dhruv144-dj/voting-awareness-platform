"use client";

import React, { useEffect, useState, useCallback } from "react";
import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n";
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
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Page loader: reveal after brief delay
    const timer = setTimeout(() => setLoaded(true), 800);

    // Scroll-to-top visibility
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      {/* Page Loader */}
      <div id="page-loader" className={loaded ? "hidden" : ""}>
        <span style={{ fontSize: "1.5rem", fontWeight: 700, color: "#FFFFFF", letterSpacing: "0.05em" }}>
          VOTE INDIA
        </span>
        <div className="loader-ring" />
      </div>

      <main style={{ position: "relative", minHeight: "100vh", backgroundColor: "#FFFFFF" }}>
        {/* Global Scroll Progress Bar */}
        <motion.div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: 3,
            backgroundColor: "#FF6B00",
            zIndex: 1001,
            transformOrigin: "left",
            scaleX,
          }}
        />

        <Navbar />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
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
        </motion.div>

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
    </I18nextProvider>
  );
}