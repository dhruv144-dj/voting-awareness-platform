"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Globe, 
  Menu, 
  X, 
  ChevronDown, 
  Search,
  Check,
  Type,
  Contrast
} from "lucide-react";
import { SUPPORTED_LANGUAGES, changeLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Static fallback labels used during SSR to prevent hydration mismatch
const STATIC_NAV_ITEMS = [
  { name: "Home", href: "#home" },
  { name: "Learn", href: "#education" },
  { name: "Journey", href: "#journey" },
  { name: "EVM Demo", href: "#evm" },
  { name: "Check", href: "#eligibility" },
  { name: "Register", href: "#registration" },
  { name: "FAQ", href: "#faq" },
  { name: "Resources", href: "#resources" },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [langSearch, setLangSearch] = useState("");
  const [accessibilityMode, setAccessibilityMode] = useState<"normal" | "large" | "high-contrast">("normal");
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  // Mark as mounted (client-side only)
  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll shadow + active section tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Track which section is in view
      const sections = ["home", "education", "journey", "evm", "eligibility", "registration", "documents", "myths", "faq", "resources"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(`#${sections[i]}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredLanguages = SUPPORTED_LANGUAGES.filter(lang => 
    lang.name.toLowerCase().includes(langSearch.toLowerCase()) || 
    lang.nativeName.toLowerCase().includes(langSearch.toLowerCase())
  );

  const toggleAccessibility = (mode: "normal" | "large" | "high-contrast") => {
    setAccessibilityMode(mode);
    document.body.classList.remove("large-text", "high-contrast");
    if (mode === "large") document.body.classList.add("large-text");
    if (mode === "high-contrast") document.body.classList.add("high-contrast");
  };

  // Use translated nav items only after mount; static fallbacks during SSR
  const navItems = mounted
    ? [
        { name: t("nav.home"), href: "#home" },
        { name: t("nav.education"), href: "#education" },
        { name: t("nav.journey"), href: "#journey" },
        { name: t("nav.evm"), href: "#evm" },
        { name: t("nav.eligibility"), href: "#eligibility" },
        { name: t("nav.registration"), href: "#registration" },
        { name: t("nav.faq"), href: "#faq" },
        { name: t("nav.resources"), href: "#resources" },
      ]
    : STATIC_NAV_ITEMS;

  // Language display name — only use i18n after mount
  const currentLangDisplay = mounted
    ? (SUPPORTED_LANGUAGES.find(l => l.code === i18n.language)?.nativeName || "English")
    : "English";

  return (
    <>
      <nav
        className={scrolled ? "nav-scrolled" : ""}
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: 68,
          backgroundColor: "#1A3A6B",
          borderBottom: "3px solid #FF6B00",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <div className="container-main" suppressHydrationWarning style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <div
            style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", flexShrink: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Go to top"
          >
            <span style={{ fontSize: "1.125rem", fontWeight: 700, color: "#FFFFFF", letterSpacing: "-0.01em" }}>VOTE INDIA</span>
          </div>

          {/* Desktop Nav Links */}
          <div suppressHydrationWarning style={{ display: "flex", alignItems: "center", gap: 4, flex: 1, justifyContent: "center" }} className="hidden lg:flex">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                suppressHydrationWarning={true}
                aria-label={`Navigate to ${item.href.replace("#", "")} section`}
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: activeSection === item.href ? "#FFFFFF" : "rgba(255,255,255,0.8)",
                  padding: "8px 12px",
                  letterSpacing: "0.05em",
                  textDecoration: "none",
                  position: "relative",
                  whiteSpace: "nowrap",
                  transition: "color 0.2s ease",
                }}
                className="group"
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                onMouseLeave={(e) => {
                  if (activeSection !== item.href) {
                    e.currentTarget.style.color = "rgba(255,255,255,0.8)";
                  }
                }}
              >
                {!mounted ? STATIC_NAV_ITEMS[idx].name : item.name}
                {/* Orange underline — persistent for active, slide-in on hover */}
                <span style={{
                  position: "absolute",
                  bottom: 0,
                  left: 12,
                  right: 12,
                  height: 2,
                  backgroundColor: "#FF6B00",
                  transform: activeSection === item.href ? "scaleX(1)" : "scaleX(0)",
                  transition: "transform 0.25s ease",
                  transformOrigin: "left",
                }} className="group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          {/* Right: Language + Hamburger */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            <button
              onClick={() => setIsLangModalOpen(true)}
              aria-label="Change language"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 12px",
                borderRadius: 6,
                border: "1px solid rgba(255,255,255,0.2)",
                color: "rgba(255,255,255,0.8)",
                background: "transparent",
                cursor: "pointer",
                fontSize: "0.8rem",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#FFFFFF";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)";
                e.currentTarget.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.8)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <Globe style={{ width: 16, height: 16 }} />
              <span className="hidden sm:inline" suppressHydrationWarning style={{ fontWeight: 500, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                {currentLangDisplay}
              </span>
              <ChevronDown style={{ width: 12, height: 12 }} />
            </button>

            <button 
              className="lg:hidden"
              aria-label="Toggle mobile menu"
              style={{
                padding: 8,
                color: "#FFFFFF",
                background: "transparent",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
                transition: "background 0.2s ease",
              }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X style={{ width: 20, height: 20 }} /> : <Menu style={{ width: 20, height: 20 }} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Language Modal — only rendered client-side */}
      <AnimatePresence>
        {mounted && isLangModalOpen && (
          <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLangModalOpen(false)}
              style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              style={{ position: "relative", width: "100%", maxWidth: 672, backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", boxShadow: "0 25px 50px rgba(0,0,0,0.25)" }}
            >
              <div style={{ padding: 24, borderBottom: "1px solid #DDE3ED", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <h2 style={{ fontSize: "1.25rem", fontWeight: 700, color: "#1A3A6B" }}>{t("languageSelector.title")}</h2>
                  <p style={{ color: "#555555", fontSize: "0.875rem" }}>{t("languageSelector.current")}: {SUPPORTED_LANGUAGES.find(l => l.code === i18n.language)?.name}</p>
                </div>
                <button onClick={() => setIsLangModalOpen(false)} aria-label="Close language selector" style={{ padding: 8, borderRadius: "50%", border: "none", background: "transparent", cursor: "pointer", color: "#888888" }}>
                  <X style={{ width: 20, height: 20 }} />
                </button>
              </div>

              <div style={{ padding: 24 }}>
                <div style={{ position: "relative", marginBottom: 24 }}>
                  <Search style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "#888888" }} />
                  <input 
                    type="text"
                    placeholder={t("languageSelector.search")}
                    value={langSearch}
                    onChange={(e) => setLangSearch(e.target.value)}
                    aria-label="Search languages"
                    style={{ width: "100%", backgroundColor: "#F4F6F9", border: "1px solid #DDE3ED", borderRadius: 8, padding: "12px 16px 12px 44px", color: "#1A1A1A", fontSize: "0.9rem", outline: "none" }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 8, maxHeight: 400, overflowY: "auto", paddingRight: 8 }}>
                  {filteredLanguages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={async () => {
                        await changeLanguage(lang.code);
                        setIsLangModalOpen(false);
                      }}
                      aria-label={`Switch to ${lang.code}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: 12,
                        borderRadius: 8,
                        border: i18n.language === lang.code ? "1px solid #1A3A6B" : "1px solid #DDE3ED",
                        background: i18n.language === lang.code ? "#1A3A6B" : "#FFFFFF",
                        color: i18n.language === lang.code ? "#FFFFFF" : "#1A1A1A",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ fontWeight: 700, fontSize: "1rem" }}>{lang.nativeName}</span>
                        <span style={{ fontSize: "0.625rem", textTransform: "uppercase", fontWeight: 600, letterSpacing: "0.05em", opacity: i18n.language === lang.code ? 0.6 : 0.5 }}>{lang.name}</span>
                      </div>
                      {i18n.language === lang.code && <Check style={{ width: 16, height: 16 }} />}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Menu — only rendered client-side */}
      <AnimatePresence>
        {mounted && isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 999,
              backgroundColor: "#1A3A6B",
              display: "flex",
              flexDirection: "column",
              paddingTop: 96,
              paddingLeft: 24,
              paddingRight: 24,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  aria-label={`Navigate to ${item.href.replace("#", "")} section`}
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 600,
                    color: activeSection === item.href ? "#FF6B00" : "#FFFFFF",
                    padding: "16px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.1)",
                    textDecoration: "none",
                    transition: "color 0.2s ease",
                  }}
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
            
            <div style={{ marginTop: "auto", marginBottom: 40 }}>
               <div style={{ display: "flex", alignItems: "center", gap: 12, backgroundColor: "rgba(255,255,255,0.05)", padding: 16, borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)" }}>
                  <button onClick={() => toggleAccessibility("normal")} aria-label="Default text size" style={{ flex: 1, padding: "12px 0", borderRadius: 8, backgroundColor: accessibilityMode === "normal" ? "rgba(255,107,0,0.2)" : "rgba(255,255,255,0.1)", border: accessibilityMode === "normal" ? "1px solid #FF6B00" : "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer", color: "#FFFFFF", transition: "all 0.2s ease" }}>
                    <Type style={{ width: 20, height: 20 }} />
                    <span style={{ fontSize: "0.625rem", textTransform: "uppercase", fontWeight: 700, color: "rgba(255,255,255,0.6)" }}>Default</span>
                  </button>
                  <button onClick={() => toggleAccessibility("large")} aria-label="Large text size" style={{ flex: 1, padding: "12px 0", borderRadius: 8, backgroundColor: accessibilityMode === "large" ? "rgba(255,107,0,0.2)" : "rgba(255,255,255,0.1)", border: accessibilityMode === "large" ? "1px solid #FF6B00" : "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer", color: "#FFFFFF", transition: "all 0.2s ease" }}>
                    <Type style={{ width: 24, height: 24 }} />
                    <span style={{ fontSize: "0.625rem", textTransform: "uppercase", fontWeight: 700, color: "rgba(255,255,255,0.6)" }}>Large</span>
                  </button>
                  <button onClick={() => toggleAccessibility("high-contrast")} aria-label="High contrast mode" style={{ flex: 1, padding: "12px 0", borderRadius: 8, backgroundColor: accessibilityMode === "high-contrast" ? "rgba(255,107,0,0.2)" : "rgba(255,255,255,0.1)", border: accessibilityMode === "high-contrast" ? "1px solid #FF6B00" : "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer", color: "#FFFFFF", transition: "all 0.2s ease" }}>
                    <Contrast style={{ width: 20, height: 20 }} />
                    <span style={{ fontSize: "0.625rem", textTransform: "uppercase", fontWeight: 700, color: "rgba(255,255,255,0.6)" }}>High</span>
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
