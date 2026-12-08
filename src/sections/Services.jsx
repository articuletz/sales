import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clapperboard, Smartphone, Monitor, Box, WandSparkles, Film, Image, PenTool, Layers3 } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const primary = [
  {
    id: "ai-creations",
    number: "01",
    icon: Clapperboard,
    label: "AI VIDEO & CREATIVE ADVERTISING",
    title: "Make your brand impossible to ignore.",
    description: "Bring ideas to life with AI-assisted visual storytelling, animated explainers and cinematic product advertising.",
    items: ["AI-generated advertising videos", "2D animation & explainers", "3D product visuals", "Social media video creatives"],
    link: "#ai-creations",
    className: "service-card--creative"
  },
  {
    id: "software",
    number: "02",
    icon: Smartphone,
    label: "SOFTWARE & MOBILE APP DEVELOPMENT",
    title: "Build something people love to use.",
    description: "Turn your concept into a useful digital product with modern websites, business software and mobile applications.",
    items: ["Website & web app development", "Android & iOS applications", "Custom business software", "API & system integration"],
    link: "#software",
    className: "service-card--tech"
  }
];

const secondary = [
  [Image, "Graphic & picture design", "Visuals that keep your brand consistent."],
  [WandSparkles, "Image editing & enhancement", "Polished imagery for digital platforms."],
  [PenTool, "Logo & brand identity", "A distinctive visual identity for your idea."],
  [Layers3, "Social media creatives", "Campaign-ready designs for every channel."]
];

export default function Services() {
  return (
    <section className="section section-services" id="services">
      <div className="container">
        <SectionHeading eyebrow="WHAT WE DO" title="Creative ideas. Powerful technology." description="Two core capabilities, one creative technology partner." />
        <div className="primary-services">
          {primary.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article key={item.id} className={`service-card ${item.className}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12, duration: .65 }}>
                <div className="service-top"><span className="service-number">{item.number}</span><span className="service-icon"><Icon size={23} /></span></div>
                <span className="eyebrow">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul>{item.items.map(x => <li key={x}>{x}</li>)}</ul>
                <a className="card-link" href={item.link}>Explore service <ArrowUpRight size={17} /></a>
                <div className="service-visual" aria-hidden="true">
                  {item.id === "ai-creations" ? <><div className="visual-frame"><div className="visual-sun" /><div className="visual-mountain visual-mountain--one" /><div className="visual-mountain visual-mountain--two" /><div className="visual-play"><Film size={20} /></div></div><span className="visual-caption">CREATE / IMAGINE / INSPIRE</span></> : <><div className="device device--phone"><div className="device-notch" /><div className="device-line" /><div className="device-block" /><div className="device-block short" /><div className="device-button" /></div><div className="device device--window"><div className="window-dots">● ● ●</div><div className="window-chart"><i /><i /><i /><i /><i /></div><div className="window-lines" /></div></>}
                </div>
              </motion.article>
            );
          })}
        </div>
        <div className="supporting-heading"><span className="eyebrow">MORE WAYS WE CAN HELP</span><h3>Creative details that complete the picture.</h3></div>
        <div className="supporting-grid">
          {secondary.map(([Icon, title, desc], i) => <motion.div className="support-card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }}><Icon size={21} /><h4>{title}</h4><p>{desc}</p></motion.div>)}
        </div>
      </div>
    </section>
  );
}