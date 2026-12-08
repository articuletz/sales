import React from "react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { getWhatsAppUrl } from "../config/siteConfig";
import ActionLink from "../components/ActionLink";

const links = [
  ["Services", "#services"],
  ["AI Creations", "#ai-creations"],
  ["Software & Apps", "#software"],
  ["Portfolio", "#portfolio"],
  ["About", "#about"],
  ["Contact", "#contact"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const wa = getWhatsAppUrl();
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" aria-label="Articuletz home">
          <img src="/assets/articuletz-logo.webp" alt="Articuletz — Software, Mobile Apps and AI Video Creations" />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="nav-cta">
          <ActionLink href={wa} disabled={!wa}>Let's Talk</ActionLink>
        </div>
        <button className="menu-toggle" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(v => !v)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
            {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={15} /></a>)}
            <ActionLink href={wa} disabled={!wa}>Let's Talk</ActionLink>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}