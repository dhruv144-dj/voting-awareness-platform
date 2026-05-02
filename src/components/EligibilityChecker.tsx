"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UserCheck, 
  ChevronRight, 
  CheckCircle, 
  XCircle, 
  ExternalLink,
  ShieldAlert,
  RotateCcw
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function EligibilityChecker() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [age, setAge] = useState("");
  const [isCitizen, setIsCitizen] = useState<boolean | null>(null);
  const [isRegistered, setIsRegistered] = useState<boolean | null>(null);
  const [result, setResult] = useState<"eligible" | "not-age" | "not-citizen" | "not-registered" | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const check = () => {
    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum < 18) {
      setResult("not-age");
    } else if (isCitizen === false) {
      setResult("not-citizen");
    } else if (isRegistered === false) {
      setResult("not-registered");
    } else {
      setResult("eligible");
    }
  };

  const reset = () => {
    setAge("");
    setIsCitizen(null);
    setIsRegistered(null);
    setResult(null);
  };

  const toggleBtnStyle = (active: boolean, isNo?: boolean): React.CSSProperties => ({
    flex: 1,
    padding: 12,
    borderRadius: 8,
    border: "2px solid",
    fontWeight: 600,
    fontSize: "0.875rem",
    cursor: "pointer",
    transition: "all 0.2s ease",
    backgroundColor: active ? (isNo ? "#FEF2F2" : "#1A3A6B") : "#FFFFFF",
    borderColor: active ? (isNo ? "#F87171" : "#1A3A6B") : "#DDE3ED",
    color: active ? (isNo ? "#DC2626" : "#FFFFFF") : "#555555",
  });

  if (!mounted) {
    return (
      <section id="eligibility" style={{ backgroundColor: "#FFFFFF", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container-main">
          <div style={{ maxWidth: 560, margin: "0 auto" }}>
            <div style={{ backgroundColor: "#FFFFFF", borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.1)", padding: 40, textAlign: "center" }}>
              <h2 className="section-title">Are You Eligible to Vote?</h2>
              <p style={{ fontSize: "0.875rem", color: "#555555" }}>Check your voting eligibility in seconds with our quick tool.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="eligibility" style={{ backgroundColor: "#FFFFFF", paddingTop: 80, paddingBottom: 80 }}>
      <div className="container-main">
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <div style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            padding: 40,
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{ position: "relative", zIndex: 10 }}>
              <div style={{ textAlign: "center", marginBottom: 32 }}>
                <div style={{
                  width: 56,
                  height: 56,
                  backgroundColor: "#1A3A6B",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                  color: "#FFFFFF",
                }}>
                  <UserCheck style={{ width: 24, height: 24 }} />
                </div>
                <h2 className="section-title" suppressHydrationWarning style={{ textAlign: "center" }}>{t("eligibility.title")}</h2>
                <p suppressHydrationWarning style={{ fontSize: "0.875rem", color: "#555555", maxWidth: 400, margin: "8px auto 0" }}>{t("eligibility.subtitle")}</p>
              </div>

              <AnimatePresence mode="wait">
                {!result ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{ display: "flex", flexDirection: "column", gap: 24 }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <label suppressHydrationWarning className="label-sm" style={{ marginLeft: 4 }}>{t("eligibility.q1")}</label>
                      <input 
                        type="number"
                        placeholder={t("eligibility.q1Placeholder")}
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        style={{
                          width: "100%",
                          border: "1px solid #DDE3ED",
                          borderRadius: 8,
                          padding: "12px 16px",
                          fontSize: "1rem",
                          fontWeight: 600,
                          color: "#1A1A1A",
                          outline: "none",
                          transition: "all 0.2s ease",
                        }}
                      />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <label suppressHydrationWarning className="label-sm" style={{ marginLeft: 4 }}>{t("eligibility.q2")}</label>
                      <div style={{ display: "flex", gap: 12 }}>
                         <button 
                           onClick={() => setIsCitizen(true)}
                           style={toggleBtnStyle(isCitizen === true)}
                         >
                           {t("eligibility.yes")}
                         </button>
                         <button 
                           onClick={() => setIsCitizen(false)}
                           style={toggleBtnStyle(isCitizen === false, true)}
                         >
                           {t("eligibility.no")}
                         </button>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <label suppressHydrationWarning className="label-sm" style={{ marginLeft: 4 }}>{t("eligibility.q3")}</label>
                      <div style={{ display: "flex", gap: 12 }}>
                         <button 
                           onClick={() => setIsRegistered(true)}
                           style={toggleBtnStyle(isRegistered === true)}
                         >
                           {t("eligibility.yes")}
                         </button>
                         <button 
                           onClick={() => setIsRegistered(false)}
                           style={toggleBtnStyle(isRegistered === false)}
                         >
                           {t("eligibility.no")}
                         </button>
                      </div>
                    </div>

                    <button 
                      onClick={check}
                      disabled={!age || isCitizen === null || isRegistered === null}
                      className="btn-primary"
                      style={{
                        width: "100%",
                        padding: 14,
                        marginTop: 8,
                        opacity: !age || isCitizen === null || isRegistered === null ? 0.3 : 1,
                        cursor: !age || isCitizen === null || isRegistered === null ? "not-allowed" : "pointer",
                      }}
                    >
                      <span suppressHydrationWarning>{t("eligibility.checkBtn")}</span>
                      <ChevronRight style={{ width: 20, height: 20 }} />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    style={{ textAlign: "center", padding: "24px 0" }}
                  >
                     {result === "eligible" ? (
                       <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                          <div className="animate-bounce-in" style={{ width: 64, height: 64, backgroundColor: "#138808", color: "#FFFFFF", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                             <CheckCircle style={{ width: 32, height: 32 }} />
                          </div>
                          <div>
                            <h3 suppressHydrationWarning style={{ fontSize: "1.5rem", fontWeight: 700, color: "#1A3A6B", marginBottom: 12 }}>{t("eligibility.eligible")}</h3>
                            <p suppressHydrationWarning style={{ color: "#555555", maxWidth: 320, margin: "0 auto", fontSize: "0.875rem" }}>{t("eligibility.eligibleMsg")}</p>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
                             <a href="https://voters.eci.gov.in" target="_blank" rel="noopener noreferrer" className="btn-primary">
                               <span suppressHydrationWarning>{t("eligibility.learnMore")}</span>
                               <ExternalLink style={{ width: 16, height: 16 }} />
                             </a>
                             <button onClick={reset} className="btn-outline">
                               <RotateCcw style={{ width: 16, height: 16 }} />
                               Check Again
                             </button>
                          </div>
                       </div>
                     ) : (
                       <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                          <div className="animate-shake" style={{ width: 64, height: 64, backgroundColor: "#EF4444", color: "#FFFFFF", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                             <ShieldAlert style={{ width: 32, height: 32 }} />
                          </div>
                          <div>
                            <h3 suppressHydrationWarning style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1A3A6B", marginBottom: 12 }}>
                              {result === "not-age" ? t("eligibility.notAge") : 
                               result === "not-citizen" ? t("eligibility.notCitizen") : 
                               t("eligibility.notRegistered")}
                            </h3>
                            <p suppressHydrationWarning style={{ color: "#555555", maxWidth: 320, margin: "0 auto", fontSize: "0.875rem" }}>
                              {result === "not-age" ? t("eligibility.notAgeMsg") : 
                               result === "not-citizen" ? t("eligibility.notCitizenMsg") : 
                               t("eligibility.notRegisteredMsg")}
                            </p>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
                             {result === "not-registered" ? (
                               <a href="https://voters.eci.gov.in" target="_blank" rel="noopener noreferrer" className="btn-primary">
                                 Register Now
                                 <ExternalLink style={{ width: 16, height: 16 }} />
                               </a>
                             ) : (
                               <a href="https://eci.gov.in" target="_blank" rel="noopener noreferrer" className="btn-primary">
                                 Official Guidelines
                                 <ExternalLink style={{ width: 16, height: 16 }} />
                               </a>
                             )}
                             <button onClick={reset} className="btn-outline">
                               <RotateCcw style={{ width: 16, height: 16 }} />
                               Check Again
                             </button>
                          </div>
                       </div>
                     )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
