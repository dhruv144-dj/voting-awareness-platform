"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ChevronRight, Play, ShieldCheck, Users, Globe, Vote } from "lucide-react";

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let current = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, start]);
  return value;
}

export default function Hero() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use simple static stats for build/SSR performance
  const stat1Num = mounted ? (t("hero.stat1Num") || "968") : "968";
  const stat2Num = mounted ? (t("hero.stat2Num") || "13") : "13";
  const stat3Num = mounted ? (t("hero.stat3Num") || "6") : "6";

  const content = mounted ? {
    badge: t("hero.badge"),
    title: t("hero.title"),
    titleHighlight: t("hero.titleHighlight"),
    subtitle: t("hero.subtitle"),
    startLearning: t("nav.startLearning"),
    cta2: t("hero.cta2"),
    stat1: t("hero.stat1"),
    stat2: t("hero.stat2"),
    stat3: t("hero.stat3"),
  } : {
    badge: "INDIA'S OFFICIAL VOTING AWARENESS PLATFORM",
    title: "Voting Made Simple",
    titleHighlight: "for Every Citizen",
    subtitle: "Empowering you with the knowledge to participate in the world's largest democracy. Register, learn, and cast your vote with confidence.",
    startLearning: "Start Learning",
    cta2: "Try EVM Simulator",
    stat1: "Million Voters",
    stat2: "Regional Languages",
    stat3: "Simple Steps",
  };

  return (
    <section id="home" style={{ backgroundColor: "#1A3A6B", position: "relative", overflow: "hidden" }}>
      <div className="container-main" style={{ paddingTop: 80, paddingBottom: 80 }}>
        <div className="flex flex-col lg:flex-row gap-[60px] items-center">
          {/* Left Column — 55% */}
          <div className="w-full lg:w-[55%] text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="flex flex-col items-center lg:items-start w-full">
              {/* Badge */}
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 16px",
                borderRadius: 9999,
                backgroundColor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#FF6B00",
                fontSize: "0.75rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 32,
              }}>
                {content.badge}
              </div>

              {/* Title */}
              <h1 style={{
                color: "#FFFFFF",
                lineHeight: 1.15,
                letterSpacing: "-0.01em",
                marginBottom: 24,
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3rem)",
              }}>
                {content.title}<br />
                <span style={{ color: "#FF6B00", display: "inline-block" }}>
                  {content.titleHighlight}
                </span>
              </h1>

              {/* Subtitle */}
              <p style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: "1rem",
                lineHeight: 1.7,
                maxWidth: 480,
                marginBottom: 40,
              }}>
                {content.subtitle}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-16 w-full justify-center lg:justify-start">
                <a
                  href="#education"
                  className="btn-primary"
                  aria-label="Start learning about voting"
                >
                  <span>{content.startLearning}</span>
                  <ChevronRight style={{ width: 16, height: 16 }} />
                </a>
                <a
                  href="#evm"
                  className="btn-secondary"
                  aria-label="Try the EVM simulator"
                >
                  <Play style={{ width: 16, height: 16 }} />
                  <span>{content.cta2}</span>
                </a>
              </div>

              {/* Stats Row */}
              <div className="flex flex-row gap-8 items-center pt-8 border-t border-white/10 w-full max-w-[560px] flex-wrap justify-center lg:justify-start">
                {[
                  { label: content.stat1, value: stat1Num },
                  { label: content.stat2, value: stat2Num },
                  { label: content.stat3, value: stat3Num },
                ].map((stat, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    {idx > 0 && <div className="hidden sm:block" style={{ width: 1, height: 32, backgroundColor: "rgba(255,255,255,0.15)", marginLeft: -16 }} />}
                    <div style={{ display: "flex", flexDirection: "column" }} className="items-center lg:items-start">
                      <span style={{ fontSize: "1.5rem", fontWeight: 700, color: "#FFFFFF", letterSpacing: "-0.01em" }}>
                        {stat.value}<span style={{ color: "#FF6B00" }}>+</span>
                      </span>
                      <span style={{ fontSize: "0.625rem", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — 45% */}
          <div
            className="w-full lg:w-[45%] hidden md:flex"
            style={{ alignItems: "center", justifyContent: "center" }}
          >
            <div style={{
              width: "100%",
              maxWidth: 420,
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              padding: 32,
              position: "relative",
            }}>
              {/* Secure Badge */}
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 12px",
                borderRadius: 9999,
                backgroundColor: "rgba(19,136,8,0.1)",
                border: "1px solid rgba(19,136,8,0.2)",
                color: "#138808",
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                marginBottom: 24,
              }}>
                <ShieldCheck style={{ width: 14, height: 14 }} />
                YOUR VOTE 100% SECURE
              </div>

              {/* EVM Card Content */}
              <div style={{
                backgroundColor: "#F4F6F9",
                borderRadius: 12,
                border: "1px solid #DDE3ED",
                padding: 24,
                marginBottom: 24,
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#1A3A6B", textTransform: "uppercase", letterSpacing: "0.05em" }}>Ballot Unit</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#138808" }} />
                    <span style={{ fontSize: "0.625rem", fontWeight: 600, color: "#888888", textTransform: "uppercase" }}>Ready</span>
                  </div>
                </div>
                {[
                  { id: "01", name: "Candidate A", color: "#FF6B00" },
                  { id: "02", name: "Candidate B", color: "#1A3A6B" },
                  { id: "03", name: "Candidate C", color: "#138808" },
                ].map((c) => (
                  <div key={c.id} style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: 12,
                    marginBottom: 8,
                    backgroundColor: "#FFFFFF",
                    borderRadius: 8,
                    border: "1px solid #DDE3ED",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: "0.75rem", fontFamily: "monospace", color: "#888888" }}>{c.id}</span>
                      <div style={{ width: 24, height: 24, borderRadius: "50%", backgroundColor: c.color }} />
                      <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1A1A1A" }}>{c.name}</span>
                    </div>
                    <div style={{
                      width: 40,
                      height: 28,
                      backgroundColor: "#1A3A6B",
                      borderRadius: 4,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}>
                      <div style={{ width: 16, height: 2, backgroundColor: "rgba(255,255,255,0.5)", borderRadius: 1 }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom tagline */}
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#1A3A6B", textTransform: "uppercase", letterSpacing: "0.05em" }}>Election 2026 — Ready to Vote</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
