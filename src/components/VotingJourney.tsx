"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CheckCircle2, 
  UserPlus, 
  MapPin, 
  FileText, 
  Calendar, 
  CheckCircle,
  Volume2,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons = [CheckCircle2, UserPlus, MapPin, FileText, Calendar, CheckCircle];

const STATIC_STEPS = [
  { title: "Eligibility" },
  { title: "Registration" },
  { title: "Find Polling" },
  { title: "Documents" },
  { title: "Election Day" },
  { title: "Cast Vote" }
];

export default function VotingJourney() {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawSteps = mounted ? t("journey.steps", { returnObjects: true }) : STATIC_STEPS;
  const steps = Array.isArray(rawSteps) ? rawSteps : STATIC_STEPS;

  const title = mounted ? t("journey.title") : "Your Voting Journey";
  const subtitle = mounted ? t("journey.subtitle") : "A step-by-step guide to becoming an empowered voter in India";

  const speak = (text: string) => {
    if (typeof window === "undefined") return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = i18n.language;
    window.speechSynthesis.speak(utterance);
  };

  if (!mounted) {
    return (
      <section id="journey" style={{ backgroundColor: "#FFFFFF", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container-main">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 className="section-title">Your Voting Journey</h2>
            <p className="section-subtitle">A step-by-step guide to becoming an empowered voter in India</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="journey" style={{ backgroundColor: "#FFFFFF", paddingTop: 80, paddingBottom: 80 }}>
      <div className="container-main">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            className="section-title"
            suppressHydrationWarning
          >
            {title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
            suppressHydrationWarning
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Steps Row */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, overflowX: "auto", paddingBottom: 16, position: "relative" }} className="no-scrollbar">
            {/* Connecting line */}
            <div className="hidden sm:block" style={{ position: "absolute", top: 20, left: 0, right: 0, height: 1, backgroundColor: "#DDE3ED", zIndex: 0 }} />
            
            {steps.map((step: any, idx: number) => {
              const Icon = icons[idx];
              return (
                <motion.button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  initial={{ opacity: 0, y: 15 }}
                  viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  aria-label={`Step ${idx + 1}: ${step.title}`}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    flex: 1,
                    minWidth: 80,
                    position: "relative",
                    zIndex: 10,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <div
                    className={activeStep === idx ? "step-active" : ""}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid",
                      borderColor: activeStep === idx ? "#FF6B00" : activeStep > idx ? "#1A3A6B" : "#DDE3ED",
                      backgroundColor: activeStep === idx ? "#FF6B00" : activeStep > idx ? "#1A3A6B" : "#FFFFFF",
                      color: activeStep === idx || activeStep > idx ? "#FFFFFF" : "#888888",
                      transition: "all 0.3s ease",
                      flexShrink: 0,
                    }}
                  >
                    <Icon style={{ width: 20, height: 20 }} />
                  </div>
                  <span suppressHydrationWarning style={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    textAlign: "center",
                    maxWidth: 80,
                    lineHeight: 1.3,
                    color: activeStep === idx ? "#FF6B00" : "#888888",
                    transition: "color 0.2s ease",
                  }}>
                    {step.title}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-[#F4F6F9] rounded-xl border border-[#DDE3ED] p-8 flex flex-col md:flex-row gap-6 items-start"
          >
               <div style={{
                 width: 56,
                 height: 56,
                 backgroundColor: "#FFFFFF",
                 borderRadius: 12,
                 display: "flex",
                 alignItems: "center",
                 justifyContent: "center",
                 boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                 border: "1px solid #DDE3ED",
                 flexShrink: 0,
               }}>
                  {React.createElement(icons[activeStep], { style: { color: "#1A3A6B", width: 28, height: 28 } })}
               </div>
               <div style={{ flex: 1, width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 16 }}>
                    <h3 suppressHydrationWarning style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1A3A6B" }}>{steps[activeStep].title}</h3>
                    <button 
                      onClick={() => speak(`${steps[activeStep].title}. ${steps[activeStep].detail}`)}
                      style={{
                        padding: 10,
                        borderRadius: 8,
                        backgroundColor: "#FFFFFF",
                        color: "#888888",
                        border: "1px solid #DDE3ED",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                      }}
                      title="Listen to guide"
                    >
                      <Volume2 style={{ width: 16, height: 16 }} />
                    </button>
                  </div>
                  
                  <p suppressHydrationWarning style={{ color: "#555555", lineHeight: 1.7, fontSize: "1rem", marginBottom: 32 }}>
                    {steps[activeStep].detail}
                  </p>
                  
                  <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 24, borderTop: "1px solid #DDE3ED" }}>
                    {activeStep < steps.length - 1 ? (
                      <button 
                        onClick={() => setActiveStep(activeStep + 1)}
                        className="btn-primary"
                        style={{ padding: "12px 24px", fontSize: "0.875rem" }}
                      >
                        Next Step
                        <ChevronRight style={{ width: 16, height: 16 }} />
                      </button>
                    ) : (
                      <button 
                        onClick={() => setActiveStep(0)}
                        className="btn-outline"
                        style={{ padding: "12px 24px", fontSize: "0.875rem" }}
                      >
                        Start Over
                        <ChevronRight style={{ width: 16, height: 16 }} />
                      </button>
                    )}
                  </div>
               </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
