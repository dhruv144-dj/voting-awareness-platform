"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Zap, 
  RotateCcw, 
  CheckCircle, 
  Fingerprint, 
  AlertTriangle,
  Lightbulb,
  ShieldCheck,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";

const STATIC_CANDIDATES = [
  { name: "Candidate A", symbol: "☀", party: "Party A" },
  { name: "Candidate B", symbol: "☁", party: "Party B" },
  { name: "Candidate C", symbol: "☘", party: "Party C" },
];

export default function EVMSimulator() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  const [isVoted, setIsVoted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showVVPAT, setShowVVPAT] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawCandidates = mounted ? t("evm.candidates", { returnObjects: true }) : STATIC_CANDIDATES;
  const candidates = Array.isArray(rawCandidates) ? rawCandidates : STATIC_CANDIDATES;

  const handleVote = (idx: number) => {
    if (isVoted || isProcessing) return;
    setSelectedCandidate(idx);
    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      setShowVVPAT(true);
      const audio = new Audio("https://www.soundjay.com/buttons/sounds/beep-07a.mp3");
      audio.play().catch(() => {});
      
      setTimeout(() => {
        setIsVoted(true);
        setShowVVPAT(false);
      }, 3000);
    }, 2000);
  };

  const reset = () => {
    setSelectedCandidate(null);
    setIsVoted(false);
    setIsProcessing(false);
  };

  if (!mounted) {
    return (
      <section id="evm" style={{ backgroundColor: "#F4F6F9", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container-main">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2 className="section-title">EVM & VVPAT Interactive Demo</h2>
            <p className="section-subtitle">Experience the secure, paper-verified electronic voting process used in India.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="evm" style={{ backgroundColor: "#F4F6F9", paddingTop: 80, paddingBottom: 80 }}>
      <div className="container-main">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            className="section-title"
            suppressHydrationWarning
          >
            {t("evm.title")}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
            suppressHydrationWarning
          >
            {t("evm.subtitle")}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* EVM Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              padding: 32,
              position: "relative",
              width: "100%",
              maxWidth: 800,
              margin: "0 auto",
            }}
            className="lg:mx-0"
          >
            {/* EVM Header */}
            <div style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
              backgroundColor: "#F4F6F9",
              padding: 16,
              borderRadius: 8,
              border: "1px solid #DDE3ED",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                 <div style={{
                   width: 40,
                   height: 40,
                   borderRadius: 8,
                   display: "flex",
                   alignItems: "center",
                   justifyContent: "center",
                   backgroundColor: isProcessing ? "rgba(255,107,0,0.1)" : "#F4F6F9",
                   transition: "all 0.2s ease",
                 }}>
                    <Zap style={{ width: 20, height: 20, color: isProcessing ? "#FF6B00" : "#888888" }} className={isProcessing ? "animate-pulse" : ""} />
                 </div>
                 <div>
                    <p style={{ fontSize: "0.625rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#888888", lineHeight: 1, marginBottom: 4 }}>EVM Status</p>
                    <p suppressHydrationWarning style={{ fontWeight: 700, fontSize: "0.875rem", color: isProcessing ? "#FF6B00" : isVoted ? "#138808" : "#1A1A1A" }}>
                      {isProcessing ? "PROCESSING" : isVoted ? "VOTE RECORDED" : "READY"}
                    </p>
                 </div>
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                 <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ width: 12, height: 12, borderRadius: "50%", border: "1px solid", borderColor: !isProcessing && !isVoted ? "#138808" : "#DDE3ED", backgroundColor: !isProcessing && !isVoted ? "#138808" : "#DDE3ED", transition: "all 0.2s ease" }} />
                    <span style={{ fontSize: "0.5rem", fontWeight: 700, color: "#888888", textTransform: "uppercase" }}>Ready</span>
                 </div>
                 <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ width: 12, height: 12, borderRadius: "50%", border: "1px solid", borderColor: isProcessing ? "#EF4444" : "#DDE3ED", backgroundColor: isProcessing ? "#EF4444" : "#DDE3ED", transition: "all 0.2s ease" }} />
                    <span style={{ fontSize: "0.5rem", fontWeight: 700, color: "#888888", textTransform: "uppercase" }}>Busy</span>
                 </div>
              </div>
            </div>

            {/* VVPAT Window */}
            <div style={{
              marginBottom: 24,
              backgroundColor: "#111827",
              borderRadius: 8,
              position: "relative",
              height: 112,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              border: "1px solid #374151",
            }}>
               <div style={{ position: "absolute", top: 8, left: 16, fontSize: "0.5rem", fontWeight: 600, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em", textTransform: "uppercase" }}>VVPAT Unit Display</div>
               <AnimatePresence>
                 {showVVPAT && selectedCandidate !== null && (
                   <motion.div
                     initial={{ y: -60, opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     exit={{ y: 60, opacity: 0 }}
                     style={{
                       backgroundColor: "#FFFFFF",
                       padding: 12,
                       borderRadius: 8,
                       boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                       display: "flex",
                       alignItems: "center",
                       gap: 16,
                       width: 192,
                       border: "1px solid #DDE3ED",
                     }}
                   >
                      <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1A3A6B" }}>{selectedCandidate === 99 ? "X" : candidates[selectedCandidate].symbol}</div>
                      <div style={{ textAlign: "left" }}>
                        <p style={{ fontSize: "0.5rem", fontWeight: 600, color: "#888888", lineHeight: 1, marginBottom: 4 }}>OFFICIAL BALLOT SLIP</p>
                        <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#1A3A6B", lineHeight: 1.2, textTransform: "uppercase" }}>{selectedCandidate === 99 ? "NOTA" : candidates[selectedCandidate].name}</p>
                      </div>
                   </motion.div>
                 )}
               </AnimatePresence>
               {!showVVPAT && !isVoted && (
                 <div style={{ color: "rgba(255,255,255,0.1)", fontSize: "0.625rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>Screen Waiting</div>
               )}
               {isVoted && (
                 <div style={{ color: "rgba(19,136,8,0.3)", fontSize: "0.625rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>Vote Verified</div>
               )}
            </div>

            {/* Candidate List */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {candidates.map((candidate: any, idx: number) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ flex: 1, backgroundColor: "#F4F6F9", padding: 12, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "space-between", border: "1px solid #DDE3ED" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                       <div style={{ fontSize: "1.25rem", fontWeight: 700, width: 32, textAlign: "center" }}>{candidate.symbol}</div>
                       <div>
                         <p suppressHydrationWarning style={{ fontWeight: 600, color: "#1A1A1A", fontSize: "0.875rem", lineHeight: 1, marginBottom: 2 }}>{candidate.name}</p>
                         <p suppressHydrationWarning style={{ fontSize: "0.625rem", color: "#888888", textTransform: "uppercase", fontWeight: 600, letterSpacing: "0.05em" }}>{candidate.party}</p>
                       </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleVote(idx)}
                    disabled={isVoted || isProcessing}
                    aria-label={`Vote for ${candidate.name}`}
                    style={{
                      width: 56,
                      height: 40,
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid",
                      cursor: isVoted || isProcessing ? "not-allowed" : "pointer",
                      transition: "all 0.2s ease",
                      backgroundColor: selectedCandidate === idx ? "#138808" : isVoted || isProcessing ? "#F4F6F9" : "#1A3A6B",
                      borderColor: selectedCandidate === idx ? "#138808" : isVoted || isProcessing ? "#DDE3ED" : "#2A4F8F",
                      opacity: isVoted || isProcessing ? (selectedCandidate === idx ? 1 : 0.5) : 1,
                    }}
                  >
                    <div style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                       <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.5)" }} />
                    </div>
                  </button>
                </div>
              ))}
              
              {/* NOTA */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ flex: 1, backgroundColor: "#F4F6F9", padding: 12, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "space-between", border: "1px solid #DDE3ED" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                       <div style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#888888", border: "1px dashed #DDE3ED", borderRadius: 4 }}>X</div>
                       <div>
                         <p suppressHydrationWarning style={{ fontWeight: 600, color: "#1A1A1A", fontSize: "0.875rem", lineHeight: 1, marginBottom: 2 }}>{t("evm.nota")}</p>
                         <p suppressHydrationWarning style={{ fontSize: "0.625rem", color: "#888888", textTransform: "uppercase", fontWeight: 600, letterSpacing: "0.05em" }}>{t("evm.notaFull")}</p>
                       </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleVote(99)}
                    disabled={isVoted || isProcessing}
                    aria-label="Vote for NOTA"
                    style={{
                      width: 56,
                      height: 40,
                      borderRadius: 8,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid",
                      cursor: isVoted || isProcessing ? "not-allowed" : "pointer",
                      transition: "all 0.2s ease",
                      backgroundColor: selectedCandidate === 99 ? "#138808" : isVoted || isProcessing ? "#F4F6F9" : "#4B5563",
                      borderColor: selectedCandidate === 99 ? "#138808" : isVoted || isProcessing ? "#DDE3ED" : "#374151",
                      opacity: isVoted || isProcessing ? (selectedCandidate === 99 ? 1 : 0.5) : 1,
                    }}
                  >
                    <div style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                       <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.5)" }} />
                    </div>
                  </button>
                </div>
            </div>

            {/* Voted Overlay */}
            <AnimatePresence>
              {isVoted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    position: "absolute",
                    inset: 0,
                    zIndex: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 32,
                    backgroundColor: "rgba(255,255,255,0.95)",
                    backdropFilter: "blur(4px)",
                    borderRadius: 16,
                  }}
                >
                  <div style={{ textAlign: "center" }}>
                    <div style={{ width: 64, height: 64, backgroundColor: "#138808", color: "#FFFFFF", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                      <CheckCircle style={{ width: 32, height: 32 }} />
                    </div>
                    <h3 suppressHydrationWarning style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1A3A6B", marginBottom: 8 }}>{t("evm.voted")}</h3>
                    <p suppressHydrationWarning style={{ color: "#555555", marginBottom: 32, maxWidth: 240, margin: "0 auto 32px", fontSize: "0.875rem" }}>{t("evm.votedMsg")}</p>
                    <button onClick={reset} className="btn-outline" style={{ padding: "10px 24px", fontSize: "0.875rem" }}>
                      <RotateCcw style={{ width: 16, height: 16 }} />
                      {t("evm.reset")}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Info Side */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
             <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
                <div style={{ width: 48, height: 48, backgroundColor: "#1A3A6B", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF" }}>
                  <Info style={{ width: 20, height: 20 }} />
                </div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1A3A6B" }}>How to Use the EVM</h3>
             </div>
             
             <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  { icon: Fingerprint, title: "Identity Verification", desc: "Your identity is verified by polling officers before you enter the voting booth." },
                  { icon: Lightbulb, title: "Cast Your Vote", desc: "Press the blue button next to your chosen candidate's symbol. A long beep confirms it." },
                  { icon: ShieldCheck, title: "VVPAT Slip", desc: "The VVPAT prints a slip showing your choice. Verify it through the glass for 7 seconds." },
                  { icon: AlertTriangle, title: "Confidentiality", desc: "The voting process is completely private. No one can track your individual choice." },
                ].map((item, idx) => (
                  <div key={idx} style={{ display: "flex", gap: 16 }} className="group">
                    <div style={{
                      width: 40,
                      height: 40,
                      flexShrink: 0,
                      borderRadius: 8,
                      backgroundColor: "#F4F6F9",
                      border: "1px solid #DDE3ED",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.2s ease",
                      color: "#888888",
                    }} className="group-hover:!bg-navy group-hover:!text-white group-hover:!border-navy">
                       <item.icon style={{ width: 20, height: 20 }} />
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 600, color: "#1A1A1A", marginBottom: 4, fontSize: "0.875rem" }}>{item.title}</h4>
                      <p style={{ fontSize: "0.875rem", color: "#555555", lineHeight: 1.7 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
             </div>

             <div style={{
               marginTop: 40,
               padding: 20,
               borderRadius: 12,
               border: "1px solid rgba(255,107,0,0.2)",
               backgroundColor: "rgba(255,107,0,0.05)",
               display: "flex",
               gap: 16,
             }}>
                <AlertTriangle style={{ color: "#FF6B00", flexShrink: 0, width: 20, height: 20, marginTop: 2 }} />
                <p style={{ fontSize: "0.875rem", color: "#555555", lineHeight: 1.7 }}>
                   <strong style={{ color: "#1A1A1A" }}>Important Disclaimer:</strong> This is an educational simulator for awareness. 
                   Actual election procedures may have additional security steps as per ECI guidelines.
                </p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
