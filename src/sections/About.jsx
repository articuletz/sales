import React from "react";
import { ArrowUpRight, Lightbulb, Layers, Target } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const values = [
  [Lightbulb, "Creative thinking", "Fresh visual ideas shaped around your message."],
  [Layers, "Connected capabilities", "Creative production and digital development together."],
  [Target, "Purposeful outcomes", "Work designed to serve a real business or audience goal."]
];

export default function About() {
  return (
    <section className="section section-about" id="about">
      <div className="container about-layout">
        <div><SectionHeading eyebrow="ABOUT ARTICULETZ" title="Where creativity meets technology." description="Articuletz brings creative thinking and modern technology together. We help startups, creators and businesses communicate their ideas through compelling visual content and bring digital ambitions to life with software and mobile applications." /><a className="text-link" href="#contact">Get to know us through a conversation <ArrowUpRight size={17} /></a></div>
        <div className="values-list">{values.map(([Icon, title, desc], i) => <div className="value-row" key={title}><span className="value-icon"><Icon size={20} /></span><div><h3>{title}</h3><p>{desc}</p></div><span className="value-no">0{i + 1}</span></div>)}</div>
      </div>
    </section>
  );
}