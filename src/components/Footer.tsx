"use client";

import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { 
  Globe, 
  ExternalLink, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  ChevronRight,
  Github,
  Linkedin
} from "lucide-react";

const STATIC_LINKS = ["home", "education", "journey", "evm", "eligibility", "registration", "resources"];

export default function Footer() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer style={{ backgroundColor: "#0F2347", color: "#FFFFFF", paddingTop: 60, paddingBottom: 32 }}>
      <div className="container-main">
        {/* 4-column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-10">
          {/* Brand Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <span style={{ fontSize: "1.125rem", fontWeight: 700, color: "#FFFFFF", letterSpacing: "-0.01em" }}>VOTE INDIA</span>
            <p suppressHydrationWarning style={{ color: "#CCCCCC", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: 280 }}>
              {mounted ? t("footer.tagline") : "Empowering the citizens of India with correct information to participate in the world's largest democratic process."}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.4)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}>
                  <Icon style={{ width: 16, height: 16 }} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
             <h4 style={{ color: "#FFFFFF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.75rem", marginBottom: 24 }}>Quick Links</h4>
             <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {STATIC_LINKS.map((link) => (
                  <li key={link} style={{ lineHeight: 2 }}>
                    <a href={`#${link}`} style={{ color: "#CCCCCC", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: 8, textDecoration: "none", transition: "color 0.2s ease" }}>
                       <ChevronRight style={{ width: 14, height: 14 }} />
                       <span suppressHydrationWarning>{mounted ? t(`nav.${link}`) : link.charAt(0).toUpperCase() + link.slice(1)}</span>
                    </a>
                  </li>
                ))}
             </ul>
          </div>

          {/* Official Resources */}
          <div>
             <h4 style={{ color: "#FFFFFF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.75rem", marginBottom: 24 }}>Official Resources</h4>
             <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {[
                  { name: "ECI Main Website", href: "https://eci.gov.in" },
                  { name: "Voter Service Portal", href: "https://voters.eci.gov.in" },
                  { name: "NVSP Service Portal", href: "https://www.nvsp.in" },
                ].map((item, idx) => (
                  <li key={idx} style={{ lineHeight: 2 }}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ color: "#CCCCCC", fontSize: "0.9rem", display: "flex", alignItems: "center", gap: 8, textDecoration: "none", transition: "color 0.2s ease" }}>
                       <ExternalLink style={{ width: 14, height: 14 }} />
                       {item.name}
                    </a>
                  </li>
                ))}
             </ul>
          </div>

          {/* Helpline */}
          <div>
             <h4 style={{ color: "#FFFFFF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: "0.75rem", marginBottom: 24 }}>Voter Helpline</h4>
             <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ padding: 16, borderRadius: 8, backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                   <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <Phone style={{ color: "#FF6B00", width: 16, height: 16 }} />
                      <span style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: "rgba(255,255,255,0.4)" }}>Helpline</span>
                   </div>
                   <p style={{ fontSize: "1.5rem", fontWeight: 700, color: "#FFFFFF" }}>1950</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#CCCCCC", fontSize: "0.875rem" }}>
                   <Mail style={{ width: 16, height: 16 }} />
                   <span>complaints@eci.gov.in</span>
                </div>
             </div>
          </div>
        </div>

        {/* Developer Bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 20, marginTop: 32 }}>
           <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", gap: 16, textAlign: "center" }} className="sm:flex-row sm:text-left">
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }} className="sm:flex-row">
                 <span style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>Designed & Developed by</span>
                 <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#FFFFFF" }}>Dhruv Ribadiya</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                 <a href="https://github.com/dhruv144-dj" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.75rem", fontWeight: 600, color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.2s ease" }}>
                    <Github style={{ width: 16, height: 16 }} /> GitHub
                 </a>
                 <a href="https://www.linkedin.com/in/dhruv-ribadiya-0bb098285/" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.75rem", fontWeight: 600, color: "rgba(255,255,255,0.4)", textDecoration: "none", transition: "color 0.2s ease" }}>
                    <Linkedin style={{ width: 16, height: 16 }} /> LinkedIn
                 </a>
              </div>
           </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", marginTop: 20, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.05)", gap: 12 }} className="sm:flex-row">
          <p style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.2)", fontWeight: 500 }}>
            © {new Date().getFullYear()} Vote Aware India. Official Awareness Initiative.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {["Privacy Policy", "Terms of Use", "Cookie Settings"].map((link, i) => (
              <a key={i} href="#" style={{ fontSize: "0.6875rem", color: "rgba(255,255,255,0.2)", textDecoration: "none", fontWeight: 500, transition: "color 0.2s ease" }}>
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center">
           <p style={{ fontSize: "0.5625rem", color: "rgba(255,255,255,0.1)", letterSpacing: "0.05em" }}>Disclaimer: This is an independent educational platform for voter awareness and not an official government entity.</p>
        </div>
      </div>
    </footer>
  );
}
