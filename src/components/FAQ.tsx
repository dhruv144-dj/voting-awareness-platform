"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  ChevronDown, 
  HelpCircle, 
  MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

const STATIC_CATEGORIES = ["All", "Registration", "Voting"];
const STATIC_FAQ_ITEMS = [
  { q: "Who can vote?", a: "Any Indian citizen aged 18 or above.", category: "Registration" },
  { q: "How to register?", a: "Apply online at voters.eci.gov.in.", category: "Registration" }
];

export default function FAQ() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openItems, setOpenItems] = useState<number[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const rawCategories = mounted ? t("faq.categories", { returnObjects: true }) : STATIC_CATEGORIES;
  const rawFaqItems = mounted ? t("faq.items", { returnObjects: true }) : STATIC_FAQ_ITEMS;
  
  const categories = Array.isArray(rawCategories) ? rawCategories : STATIC_CATEGORIES;
  const faqItems = Array.isArray(rawFaqItems) ? rawFaqItems : STATIC_FAQ_ITEMS;

  const filteredItems = faqItems.filter((item: any) => {
    const matchesSearch = item.q.toLowerCase().includes(search.toLowerCase()) || 
                         item.a.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (idx: number) => {
    if (openItems.includes(idx)) {
      setOpenItems(openItems.filter(i => i !== idx));
    } else {
      setOpenItems([...openItems, idx]);
    }
  };

  return (
    <section id="faq" style={{ backgroundColor: "#FFFFFF", paddingTop: 80, paddingBottom: 80 }}>
      <div className="container-main">
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            className="section-title"
            suppressHydrationWarning
          >
            {mounted ? t("faq.title") : "Frequently Asked Questions"}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
            suppressHydrationWarning
          >
            {mounted ? t("faq.subtitle") : "Find answers to the most common questions about the voting process in India."}
          </motion.p>
        </div>

        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          {/* Search & Filters */}
          <div style={{ marginBottom: 40 }}>
             <div style={{ position: "relative", marginBottom: 16 }}>
                <Search style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", width: 16, height: 16, color: "#888888" }} />
                <input 
                  type="text"
                  placeholder={mounted ? t("faq.searchPlaceholder") : "Search questions..."}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{
                    width: "100%",
                    border: "1px solid #DDE3ED",
                    borderRadius: 8,
                    padding: "12px 16px 12px 48px",
                    color: "#1A1A1A",
                    fontSize: "0.9rem",
                    outline: "none",
                    transition: "all 0.2s ease",
                  }}
                />
             </div>
             <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8 }} className="no-scrollbar">
                {categories.map((cat: string) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    suppressHydrationWarning
                    style={{
                      padding: "8px 16px",
                      borderRadius: 8,
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      border: "1px solid",
                      fontSize: "0.875rem",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      backgroundColor: activeCategory === cat ? "#1A3A6B" : "#FFFFFF",
                      borderColor: activeCategory === cat ? "#1A3A6B" : "#DDE3ED",
                      color: activeCategory === cat ? "#FFFFFF" : "#555555",
                    }}
                  >
                    {cat}
                  </button>
                ))}
             </div>
          </div>

          {/* Accordion */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
             {filteredItems.map((item: any, idx: number) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 10 }}
                 viewport={{ once: true }} whileInView={{ opacity: 1, y: 0 }}
                 transition={{ delay: idx * 0.03 }}
                 className={openItems.includes(idx) ? "faq-item-active" : ""}
                 style={{
                   borderRadius: 8,
                   border: "1px solid",
                   borderColor: openItems.includes(idx) ? "#1A3A6B" : "#DDE3ED",
                   backgroundColor: "#FFFFFF",
                   boxShadow: openItems.includes(idx) ? "0 1px 4px rgba(0,0,0,0.05)" : "none",
                   transition: "all 0.3s ease",
                 }}
               >
                 <button 
                   onClick={() => toggleItem(idx)}
                   style={{
                     width: "100%",
                     padding: "16px 20px",
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "space-between",
                     gap: 16,
                     textAlign: "left",
                     background: "none",
                     border: "none",
                     cursor: "pointer",
                   }}
                 >
                    <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
                       <span suppressHydrationWarning style={{ fontSize: "0.625rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#888888", flexShrink: 0 }}>{item.category}</span>
                       <h3 suppressHydrationWarning style={{
                         fontSize: "0.875rem",
                         fontWeight: 600,
                         color: openItems.includes(idx) ? "#1A3A6B" : "#1A1A1A",
                         transition: "color 0.2s ease",
                         overflow: "hidden",
                         textOverflow: "ellipsis",
                         whiteSpace: "nowrap",
                       }}>{item.q}</h3>
                    </div>
                    <ChevronDown style={{
                      width: 16,
                      height: 16,
                      color: openItems.includes(idx) ? "#1A3A6B" : "#888888",
                      transition: "transform 0.3s ease",
                      transform: openItems.includes(idx) ? "rotate(180deg)" : "rotate(0deg)",
                      flexShrink: 0,
                    }} />
                 </button>
                 <AnimatePresence>
                    {openItems.includes(idx) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        style={{ overflow: "hidden" }}
                      >
                         <div style={{ padding: "0 20px 20px" }}>
                            <p suppressHydrationWarning style={{ color: "#555555", lineHeight: 1.7, fontSize: "0.875rem" }}>
                               {item.a}
                            </p>
                         </div>
                      </motion.div>
                    )}
                 </AnimatePresence>
               </motion.div>
             ))}
          </div>

          <div className="mt-12 text-center">
             <div className="inline-flex flex-col md:flex-row items-center gap-4 bg-[#F4F6F9] p-6 rounded-xl border border-[#DDE3ED]">
                <div style={{
                  width: 48,
                  height: 48,
                  backgroundColor: "#FFFFFF",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid #DDE3ED",
                  color: "#FF6B00",
                }}>
                   <HelpCircle style={{ width: 24, height: 24 }} />
                </div>
                <div className="text-center md:text-left">
                   <h4 style={{ fontWeight: 600, color: "#1A3A6B", fontSize: "0.875rem" }}>Still have questions?</h4>
                   <p style={{ fontSize: "0.875rem", color: "#555555" }}>Contact the ECI Voter Helpline at 1950 for immediate assistance.</p>
                </div>
                <a href="tel:1950" className="btn-primary" style={{ padding: "12px 24px", fontSize: "0.875rem" }}>
                   Call 1950
                </a>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
