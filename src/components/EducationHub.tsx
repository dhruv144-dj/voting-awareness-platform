"use client";

import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { 
  Vote, 
  Heart, 
  Landmark, 
  Users, 
  ShieldCheck, 
  Lightbulb,
  Scale
} from "lucide-react";

const iconMap: Record<string, any> = {
  Vote,
  Heart,
  Landmark,
  Users
};

export default function EducationHub() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawSections = mounted ? t("education.sections", { returnObjects: true }) : [];
  const sections = Array.isArray(rawSections) ? rawSections : [];

  const title = mounted ? t("education.title") : "Voting Education Hub";
  const subtitle = mounted ? t("education.subtitle") : "Everything you need to know about the heart of Indian democracy";

  if (!mounted) {
    // Basic SSR placeholder to prevent mismatch
    return (
      <section id="education" style={{ backgroundColor: "#F4F6F9", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container-main">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 className="section-title">Voting Education Hub</h2>
            <p className="section-subtitle">Everything you need to know about the heart of Indian democracy</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="education" style={{ backgroundColor: "#F4F6F9", paddingTop: 80, paddingBottom: 80 }}>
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

        {/* Top 4 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6" style={{ marginBottom: 40, alignItems: "stretch" }}>
          {sections.map((section: any, idx: number) => {
            const Icon = iconMap[section.icon] || Lightbulb;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="card"
                style={{ padding: 28, display: "flex", flexDirection: "column", height: "100%" }}
                suppressHydrationWarning
              >
                <div style={{
                  width: 48,
                  height: 48,
                  backgroundColor: "#1A3A6B",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                  color: "#FFFFFF",
                  flexShrink: 0,
                }}>
                  <Icon style={{ width: 20, height: 20 }} />
                </div>
                <h3 style={{ fontSize: "1.125rem", fontWeight: 600, color: "#1A1A1A", marginBottom: 12, lineHeight: 1.3 }}>{section.title}</h3>
                <p style={{ fontSize: "0.9rem", color: "#555555", lineHeight: 1.7 }}>{section.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom 2 cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Voter Rights */}
          <motion.div 
             initial={{ opacity: 0, x: -10 }}
             viewport={{ once: true }} whileInView={{ opacity: 1, x: 0 }}
             className="card"
             style={{ padding: 28, display: "flex", flexDirection: "column", height: "100%" }}
          >
             <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                <div style={{ width: 40, height: 40, backgroundColor: "#138808", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", flexShrink: 0 }}>
                  <ShieldCheck style={{ width: 20, height: 20 }} />
                </div>
                <h3 style={{ fontSize: "1.125rem", fontWeight: 600, color: "#1A1A1A", lineHeight: 1.3 }}>Voter Rights</h3>
             </div>
             <p style={{ color: "#555555", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: 20 }}>
               In India, voting is a fundamental right. No citizen can be discriminated against based on 
               religion, race, caste, sex, or place of birth when it comes to exercising their franchise.
             </p>
             <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {[
                  "Right to Secrecy of Vote",
                  "Right to NOTA",
                  "Assistance for Disabled",
                  "Protection from Intimidation"
                ].map((item, i) => (
                  <div key={i} style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    color: "#1A1A1A",
                    fontWeight: 500,
                    fontSize: "0.875rem",
                    backgroundColor: "#F4F6F9",
                    padding: "8px 16px",
                    borderRadius: 9999,
                    border: "1px solid #DDE3ED",
                  }}>
                    <div style={{ width: 6, height: 6, backgroundColor: "#138808", borderRadius: "50%", flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
             </div>
          </motion.div>

          {/* How it Works */}
          <motion.div 
             initial={{ opacity: 0, x: 10 }}
             viewport={{ once: true }} whileInView={{ opacity: 1, x: 0 }}
             className="card"
             style={{ padding: 28, display: "flex", flexDirection: "column", height: "100%" }}
          >
             <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                <div style={{ width: 40, height: 40, backgroundColor: "#FF6B00", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", flexShrink: 0 }}>
                  <Scale style={{ width: 20, height: 20 }} />
                </div>
                <h3 style={{ fontSize: "1.125rem", fontWeight: 600, color: "#1A1A1A", lineHeight: 1.3 }}>How it Works</h3>
             </div>
             <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
                {[
                  { q: "Election Cycle", a: "General elections happen every 5 years unless dissolved earlier." },
                  { q: "Universal Suffrage", a: "Every citizen above 18 has exactly 1 vote, and every vote has equal value." },
                  { q: "Secret Ballot", a: "No one can ever know whom you voted for unless you choose to tell." }
                ].map((item, i) => (
                  <div key={i} style={{ borderBottom: i < 2 ? "1px solid #DDE3ED" : "none", paddingBottom: i < 2 ? 16 : 0 }}>
                    <h4 className="label-sm" style={{ color: "#FF6B00", marginBottom: 6 }}>{item.q}</h4>
                    <p style={{ color: "#555555", fontSize: "0.9rem", lineHeight: 1.7 }}>{item.a}</p>
                  </div>
                ))}
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
