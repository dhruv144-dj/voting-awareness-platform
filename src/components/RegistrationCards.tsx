"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { 
  UserPlus, 
  Edit3, 
  Download, 
  Search, 
  ArrowUpRight,
  Link as LinkIcon
} from "lucide-react";

const iconMap: Record<string, any> = {
  "New Registration": UserPlus,
  "Update Details": Edit3,
  "Download e-EPIC": Download,
  "Track Application": Search
};

const STATIC_CARDS = [
  { title: "New Registration", desc: "Register as a new voter", btn: "Register Now", link: "https://voters.eci.gov.in" },
  { title: "Update Details", desc: "Correct or update your voter information", btn: "Update Now", link: "https://voters.eci.gov.in" }
];

export default function RegistrationCards() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawCards = mounted ? t("registration.cards", { returnObjects: true }) : STATIC_CARDS;
  const cards = Array.isArray(rawCards) ? rawCards : STATIC_CARDS;

  const title = mounted ? t("registration.title") : "Voter Registration & Services";
  const subtitle = mounted ? t("registration.subtitle") : "Quick links to official Election Commission of India (ECI) services for registration, correction, and tracking.";

  // Always render the section to prevent ID mismatch during hydration
  return (
    <section id="registration" style={{ backgroundColor: "#F4F6F9", paddingTop: 80, paddingBottom: 80 }}>
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16 items-start">
          {/* Left info column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            >
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 12px",
                borderRadius: 9999,
                backgroundColor: "rgba(255,107,0,0.1)",
                border: "1px solid rgba(255,107,0,0.2)",
                color: "#FF6B00",
                fontSize: "0.75rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 24,
              }}>
                <LinkIcon style={{ width: 12, height: 12 }} />
                OFFICIAL LINKS
              </div>
              <h2 className="section-title" suppressHydrationWarning style={{ marginBottom: 16 }}>
                {title}
              </h2>
              <p suppressHydrationWarning style={{ fontSize: "1rem", color: "#555555", lineHeight: 1.7, maxWidth: 400, marginBottom: 32 }}>
                {subtitle}
              </p>
              <div className="card" style={{ padding: 24 }}>
                 <p style={{ color: "#555555", fontSize: "0.875rem", fontStyle: "italic", marginBottom: 20 }}>"Every Indian citizen must ensure their details are correctly updated in the electoral roll for a healthy democracy."</p>
                 <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: "rgba(255,107,0,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FF6B00", fontWeight: 700, fontSize: "0.875rem" }}>!</div>
                    <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "#1A3A6B", textTransform: "uppercase", letterSpacing: "0.05em", lineHeight: 1.5 }}>Registration Deadline:<br/><span style={{ color: "#FF6B00" }}>January 1st Qualifying Date</span></p>
                 </div>
              </div>
            </motion.div>
          </div>

          {/* Right cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {cards.map((card: any, idx: number) => {
              const Icon = iconMap[card.title] || UserPlus;
              return (
                <motion.a
                  key={idx}
                  href={card.link}
                  target="_blank" rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="card group"
                  style={{
                    padding: 24,
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    backgroundColor: "#FFFFFF",
                    textDecoration: "none",
                  }}
                >
                  <div style={{
                    width: 40,
                    height: 40,
                    backgroundColor: "#1A3A6B",
                    borderRadius: 8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 16,
                    color: "#FFFFFF",
                    flexShrink: 0,
                    transition: "background-color 0.2s ease",
                  }} className="group-hover:!bg-saffron">
                    <Icon style={{ width: 20, height: 20 }} />
                  </div>
                  <h3 suppressHydrationWarning style={{ fontSize: "1rem", fontWeight: 600, color: "#1A1A1A", marginBottom: 8, lineHeight: 1.3 }}>{card.title}</h3>
                  <p suppressHydrationWarning style={{ color: "#555555", fontSize: "0.875rem", marginBottom: 24, lineHeight: 1.7, flex: 1 }}>{card.desc}</p>
                  
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    color: "#FF6B00",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginTop: "auto",
                    paddingTop: 16,
                    paddingBottom: 4,
                    borderTop: "1px solid #DDE3ED",
                  }}>
                    <span suppressHydrationWarning>{card.btn}</span>
                    <ArrowUpRight style={{ width: 14, height: 14 }} />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
