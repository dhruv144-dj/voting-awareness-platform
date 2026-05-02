"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { 
  ExternalLink, 
  Download, 
  Smartphone, 
  Globe, 
  ShieldCheck,
  Phone
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ResourcesHub() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const resources = [
    { 
      title: mounted ? t("resources.eci") : "ECI Main Website", 
      desc: mounted ? t("resources.eciDesc") : "Official website of the Election Commission of India.", 
      link: "https://eci.gov.in", 
      icon: Globe,
    },
    { 
      title: mounted ? t("resources.voterPortal") : "Voter Service Portal", 
      desc: mounted ? t("resources.portalDesc") : "Single point of access for all voter services.", 
      link: "https://voters.eci.gov.in", 
      icon: ShieldCheck,
    },
    { 
      title: mounted ? t("resources.nvsp") : "NVSP Service Portal", 
      desc: mounted ? t("resources.nvspDesc") : "National Voter's Service Portal for e-EPIC download.", 
      link: "https://www.nvsp.in", 
      icon: Download,
    },
    { 
      title: mounted ? t("resources.app") : "Voter Helpline App", 
      desc: mounted ? t("resources.appDesc") : "Download the official ECI app for mobile services.", 
      link: "https://play.google.com/store/apps/details?id=com.eci.citizen", 
      icon: Smartphone,
    }
  ];

  return (
    <section id="resources" style={{ backgroundColor: "#F4F6F9", paddingTop: 80, paddingBottom: 80 }}>
      <div className="container-main">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            className="section-title"
            suppressHydrationWarning
          >
            {mounted ? t("resources.title") : "Official Resources"}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
            suppressHydrationWarning
          >
            {mounted ? t("resources.subtitle") : "Access verified information and tools directly from the Election Commission of India."}
          </motion.p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
           {resources.map((item, idx) => (
             <motion.a
               key={idx}
               href={item.link}
               target="_blank" rel="noopener noreferrer"
               initial={{ opacity: 0, y: 10 }}
               viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.05 }}
               className="card group"
               style={{
                 padding: 24,
                 display: "flex",
                 gap: 16,
                 alignItems: "flex-start",
                 backgroundColor: "#FFFFFF",
                 textDecoration: "none",
               }}
             >
                <div style={{
                  width: 48,
                  height: 48,
                  flexShrink: 0,
                  borderRadius: 8,
                  backgroundColor: "#1A3A6B",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  transition: "background-color 0.2s ease",
                }} className="group-hover:!bg-saffron">
                   <item.icon style={{ width: 20, height: 20 }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                   <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                      <h3 suppressHydrationWarning style={{ fontSize: "1rem", fontWeight: 600, color: "#1A1A1A" }}>{item.title}</h3>
                      <ExternalLink style={{ width: 16, height: 16, color: "#888888", flexShrink: 0, transition: "color 0.2s ease" }} className="group-hover:!text-saffron" />
                   </div>
                   <p suppressHydrationWarning style={{ color: "#555555", fontSize: "0.875rem", lineHeight: 1.7 }}>{item.desc}</p>
                </div>
             </motion.a>
           ))}
        </div>

        {/* Helpline Bar */}
        <div className="mt-8 bg-[#1A3A6B] rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
           <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <span style={{ fontSize: "1.875rem", fontWeight: 700, color: "#FFFFFF" }}>1950</span>
              <div>
                <h4 style={{ color: "#FFFFFF", fontWeight: 600, fontSize: "0.875rem" }}>Voter Helpline Number</h4>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.875rem" }}>Toll-free national helpline for any election queries.</p>
              </div>
           </div>
           <div style={{ display: "flex", gap: 12 }}>
              <a href="tel:1950" className="btn-primary" style={{ padding: "12px 24px", fontSize: "0.875rem" }}>
                 <Phone style={{ width: 16, height: 16 }} />
                 Call Helpline
              </a>
              <a href="https://voterportal.eci.gov.in" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: "12px 24px", fontSize: "0.875rem" }}>
                 Online Help
              </a>
           </div>
        </div>
      </div>
    </section>
  );
}
