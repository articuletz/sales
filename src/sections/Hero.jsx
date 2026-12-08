import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play, Sparkles, Code2, Clapperboard } from "lucide-react";
import ActionLink from "../components/ActionLink";
import { getWhatsAppUrl } from "../config/siteConfig";

export default function Hero() {
  const wa = getWhatsAppUrl("Hi Articuletz, I have an idea I'd like to discuss.");
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid-glow" aria-hidden="true" />
      <div className="container hero-layout">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="status-pill"><span className="status-dot" /> Creative thinking. Intelligent technology.</div>
          <h1>Turning imagination <span>into innovation.</span></h1>
          <p className="hero-lead">From scroll-stopping AI videos to powerful software and mobile apps, we turn ambitious ideas into digital experiences.</p>
          <div className="hero-actions">
            <ActionLink href={wa} disabled={!wa}>Discuss your project</ActionLink>
            <a className="text-link" href="#portfolio">Explore our work <ArrowUpRight size={17} /></a>
          </div>
          <div className="hero-proof">
            <span><Sparkles size={15} /> AI-powered creativity</span>
            <i />
            <span><Code2 size={15} /> Digital products</span>
          </div>
        </motion.div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .92, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .15, ease: "easeOut" }}>
          <div className="orbit orbit--one" /><div className="orbit orbit--two" />
          <div className="art-core">
            <div className="core-ring" />
            <div className="core-bolt">ϟ</div>
            <span className="core-label">IDEAS IN MOTION</span>
          </div>
          <div className="float-card float-card--video"><span className="float-icon"><Clapperboard size={18} /></span><span><b>AI video</b><small>Stories that move</small></span><Play size={14} /></div>
          <div className="float-card float-card--code"><span className="float-icon"><Code2 size={18} /></span><span><b>Digital products</b><small>Built for what’s next</small></span><ArrowUpRight size={14} /></div>
          <div className="spark spark--a">✦</div><div className="spark spark--b">✧</div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#services"><span>Scroll to explore</span><ArrowDown size={15} /></a>
    </section>
  );
}