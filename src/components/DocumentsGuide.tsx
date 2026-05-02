"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { 
  Fingerprint, 
  Globe, 
  Car, 
  CreditCard, 
  Briefcase, 
  Book,
  ShieldCheck,
  AlertCircle,
  FileCheck
} from "lucide-react";

const iconMap: Record<string, any> = {
  "Aadhaar Card": Fingerprint,
  "Passport": Globe,
  "Driving License": Car,
  "PAN Card": CreditCard,
  "MNREGA Job Card": Briefcase,
  "Passbook with Photo": Book
};

const STATIC_DOCS = [
  { name: "Aadhaar Card" },
  { name: "Passport" },
  { name: "Driving License" }
];

export default function DocumentsGuide() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawItems = mounted ? t("documents.items", { returnObjects: true }) : STATIC_DOCS;
  const items = Array.isArray(rawItems) ? rawItems : STATIC_DOCS;

  const title = mounted ? t("documents.title") : "Document & Photo ID Guide";
  const subtitle = mounted ? t("documents.subtitle") : "Ensure you have the correct documents for registration and identity verification at the polling booth.";

  return (
    <section id="documents" style={{ backgroundColor: "#FFFFFF", paddingTop: 80, paddingBottom: 80 }}>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-[120px] items-start">
           {/* Left: Info cards */}
           <motion.div
             initial={{ opacity: 0, y: 10 }}
             viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
             style={{ display: "flex", flexDirection: "column", gap: 20 }}
           >
              <div className="card" style={{ padding: 24, position: "relative", overflow: "hidden" }}>
                 <div style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)", opacity: 0.08, pointerEvents: "none" }}>
                    <ShieldCheck style={{ color: "#1A3A6B", width: 80, height: 80 }} />
                 </div>
                 <div style={{ paddingRight: 100 }}>
                   <h3 suppressHydrationWarning style={{ fontSize: "1.125rem", fontWeight: 600, color: "#1A1A1A", marginBottom: 12 }}>{mounted ? t("documents.registrationTitle") : "For Voter Registration"}</h3>
                   <p suppressHydrationWarning style={{ color: "#555555", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: 16 }}>{mounted ? t("documents.registrationDesc") : "Standard documents required to apply for a voter ID card (Form 6)."}</p>
                   <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {["Form 6", "Age Proof", "Address Proof"].map((tag, i) => (
                        <span key={i} style={{ padding: "4px 12px", borderRadius: 9999, backgroundColor: "#F4F6F9", border: "1px solid #DDE3ED", fontSize: "0.75rem", fontWeight: 600, color: "#1A3A6B" }}>{tag}</span>
                      ))}
                   </div>
                 </div>
              </div>

              <div className="card" style={{ padding: 24, position: "relative", overflow: "hidden" }}>
                 <div style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)", opacity: 0.08, pointerEvents: "none" }}>
                    <ShieldCheck style={{ color: "#138808", width: 80, height: 80 }} />
                 </div>
                 <div style={{ paddingRight: 100 }}>
                   <h3 suppressHydrationWarning style={{ fontSize: "1.125rem", fontWeight: 600, color: "#1A1A1A", marginBottom: 12 }}>{mounted ? t("documents.votingTitle") : "For Voting Day"}</h3>
                   <p suppressHydrationWarning style={{ color: "#555555", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: 16 }}>{mounted ? t("documents.votingDesc") : "Accepted photo identity documents to carry with you to the polling station."}</p>
                   <div style={{ padding: 16, borderRadius: 8, backgroundColor: "rgba(255,107,0,0.05)", border: "1px solid rgba(255,107,0,0.15)", display: "flex", gap: 12 }}>
                      <AlertCircle style={{ color: "#FF6B00", flexShrink: 0, width: 20, height: 20, marginTop: 2 }} />
                      <p style={{ fontSize: "0.75rem", color: "#555555", lineHeight: 1.7 }}>Note: Digital photo IDs on mobile are generally NOT accepted at polling booths. Please carry physical copies.</p>
                   </div>
                 </div>
              </div>
           </motion.div>

           {/* Right: Document grid */}
           <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
              {items.map((item: any, idx: number) => {
                const Icon = iconMap[item.name] || FileCheck;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.98 }}
                    viewport={{ once: true }} whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="card group"
                    style={{ padding: 20, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
                  >
                    <div style={{
                      width: 40,
                      height: 40,
                      backgroundColor: "#F4F6F9",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 12,
                      color: "#1A3A6B",
                      border: "1px solid #DDE3ED",
                      transition: "all 0.2s ease",
                    }} className="group-hover:!bg-navy group-hover:!text-white group-hover:!border-navy">
                      <Icon style={{ width: 20, height: 20 }} />
                    </div>
                    <span suppressHydrationWarning style={{ fontWeight: 600, color: "#1A1A1A", fontSize: "0.875rem" }}>{item.name}</span>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0 }}
                viewport={{ once: true }} whileInView={{ opacity: 1 }}
                style={{
                  gridColumn: "span 2",
                  borderRadius: 10,
                  padding: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px dashed rgba(26,58,107,0.2)",
                  backgroundColor: "#F4F6F9",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                }}
              >
                <span style={{ fontWeight: 600, color: "#1A3A6B", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>+ 6 More Government Approved Photo IDs</span>
              </motion.div>
           </div>
        </div>
      </div>
    </section>
  );
}
