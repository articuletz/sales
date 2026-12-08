import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, Sparkles, Monitor, Smartphone, PanelsTopLeft } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const videoTypes = [
  ["01 / 2D ANIMATION", "Stories made simple", "A visual language for ideas worth sharing.", "showcase-2d"],
  ["02 / 3D PRODUCT FILM", "Make products stand out", "Give products a cinematic stage.", "showcase-3d"],
  ["03 / AI CAMPAIGN", "Create a little wonder", "Explore fresh directions for brand storytelling.", "showcase-ai"]
];

export function AIShowcase() {
  return (
    <section className="section section-showcase" id="ai-creations">
      <div className="container">
        <SectionHeading eyebrow="AI CREATIONS" title="Ideas that come to life." description="Explore the possibilities of AI-assisted storytelling, animation and visual advertising." />
        <div className="showcase-grid">
          {videoTypes.map(([label, title, desc, cls], i) => <motion.article className={`showcase-card ${cls}`} key={label} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}>
            <div className="showcase-art"><div className="showcase-orb" /><div className="showcase-ribbon" /><div className="showcase-play"><Play size={17} fill="currentColor" /></div><span className="showcase-index">0{i + 1}</span></div>
            <div className="showcase-info"><span className="eyebrow">{label}</span><h3>{title}</h3><p>{desc}</p></div>
          </motion.article>)}
        </div>
        <p className="demo-note"><Sparkles size={14} /> Visuals shown are illustrative concepts. Replace with approved Articuletz work as your portfolio grows.</p>
      </div>
    </section>
  );
}

export function SoftwareShowcase() {
  return (
    <section className="section section-software" id="software">
      <div className="container software-layout">
        <div className="software-copy">
          <span className="eyebrow">SOFTWARE & APPS</span>
          <h2>Technology built around <span>your ideas.</span></h2>
          <p>From a business website to a complete mobile application, we help transform concepts into reliable digital solutions.</p>
          <div className="software-points"><span><Monitor size={17} /> Websites & web apps</span><span><Smartphone size={17} /> Mobile experiences</span><span><PanelsTopLeft size={17} /> Business software</span></div>
          <a className="text-link" href="#contact">Let's discuss your idea <ArrowUpRight size={17} /></a>
        </div>
        <motion.div className="product-mockup" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
          <div className="mockup-window"><div className="mockup-top"><span /><span /><span /><b>YOUR NEXT BIG IDEA</b></div><div className="mockup-content"><div className="mockup-side"><i /><i /><i /><i /></div><div className="mockup-main"><div className="mockup-welcome" /><div className="mockup-metrics"><i /><i /><i /></div><div className="mockup-graph"><span /><span /><span /><span /><span /><span /><span /></div><div className="mockup-bottom"><i /><i /></div></div></div></div>
          <div className="mockup-phone"><div className="phone-speaker" /><div className="phone-app-mark">A</div><b>Ideas, meet action.</b><span>Digital experiences made for people.</span><div className="phone-cta" /></div>
          <div className="mockup-glow" />
        </motion.div>
      </div>
    </section>
  );
}