"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { HelpCircle, CheckCircle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

const STATIC_MYTHS = [
  { myth: "Voting takes too long", fact: "With modern EVMs, voting is quick and efficient." },
  { myth: "My vote doesn't count", fact: "Every single vote is crucial in a democracy." }
];

export default function MythsFacts() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawItems = mounted ? t("myths.items", { returnObjects: true }) : STATIC_MYTHS;
  const items = Array.isArray(rawItems) ? rawItems : STATIC_MYTHS;

  const toggleFlip = (idx: number) => {
    if (flippedCards.includes(idx)) {
      setFlippedCards(flippedCards.filter(i => i !== idx));
    } else {
      setFlippedCards([...flippedCards, idx]);
    }
  };

  return (
    <section id="myths" style={{ backgroundColor: "#F4F6F9", paddingTop: 80, paddingBottom: 80 }}>
      <div className="container-main">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            className="section-title"
            suppressHydrationWarning
          >
            {mounted ? t("myths.title") : "Common Myths vs Facts"}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
            suppressHydrationWarning
          >
            {mounted ? t("myths.subtitle") : "Don't let misinformation keep you from exercising your right to vote."}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {items.map((item: any, idx: number) => (
            <div 
              key={idx} 
              className={!flippedCards.includes(idx) ? "myth-card-hover" : ""}
              style={{ height: 220, cursor: "pointer", perspective: 1000, transition: "transform 0.2s ease" }}
              onClick={() => toggleFlip(idx)}
              role="button"
              aria-label={`Myth: ${item.myth}. Click to reveal fact.`}
            >
              <motion.div 
                style={{ width: "100%", height: "100%", position: "relative", transformStyle: "preserve-3d" }}
                animate={{ rotateY: flippedCards.includes(idx) ? 180 : 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Front Side */}
                <div className="backface-hidden" style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#FFFFFF",
                  borderRadius: 12,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}>
                   <div style={{
                     width: 48,
                     height: 48,
                     backgroundColor: "#FEF2F2",
                     borderRadius: "50%",
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                     marginBottom: 16,
                     border: "1px solid #FECACA",
                   }}>
                      <HelpCircle style={{ color: "#EF4444", width: 20, height: 20 }} />
                   </div>
                   <h4 suppressHydrationWarning style={{ color: "#EF4444", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.6875rem", marginBottom: 12 }}>{mounted ? t("myths.myth") : "MYTH"}</h4>
                   <h3 suppressHydrationWarning style={{ fontSize: "1rem", fontWeight: 600, color: "#1A1A1A", lineHeight: 1.4 }}>{item.myth}</h3>
                   <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 6, color: "#888888", fontSize: "0.625rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      <RefreshCw style={{ width: 12, height: 12 }} />
                      <span suppressHydrationWarning>{mounted ? t("myths.clickToReveal") : "CLICK TO REVEAL"}</span>
                   </div>
                </div>

                {/* Back Side */}
                <div 
                  className="backface-hidden"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(19,136,8,0.05)",
                    borderRadius: 12,
                    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                    border: "2px solid rgba(19,136,8,0.2)",
                    padding: 28,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    transform: "rotateY(180deg)",
                  }}
                >
                   <div style={{ width: 48, height: 48, backgroundColor: "#138808", color: "#FFFFFF", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                      <CheckCircle style={{ width: 20, height: 20 }} />
                   </div>
                   <h4 suppressHydrationWarning style={{ color: "#138808", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.6875rem", marginBottom: 12 }}>{mounted ? t("myths.fact") : "FACT"}</h4>
                   <p suppressHydrationWarning style={{ fontSize: "0.875rem", fontWeight: 500, color: "#1A1A1A", lineHeight: 1.7 }}>{item.fact}</p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
