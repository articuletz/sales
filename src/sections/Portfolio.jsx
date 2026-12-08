import React from "react";
import { ArrowUpRight, Clapperboard, Code2, Palette } from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const categories = [
  { icon: Clapperboard, type: "AI VIDEO CONCEPT", title: "Cinematic product story", detail: "3D / Product advertising", cls: "portfolio-art--one" },
  { icon: Code2, type: "DIGITAL PRODUCT CONCEPT", title: "A smarter business dashboard", detail: "Web app / UI concept", cls: "portfolio-art--two" },
  { icon: Palette, type: "CREATIVE DESIGN CONCEPT", title: "A bold visual identity", detail: "Branding / Graphic design", cls: "portfolio-art--three" }
];

export default function Portfolio() {
  return (
    <section className="section section-portfolio" id="portfolio">
      <div className="container">
        <div className="portfolio-heading"><SectionHeading eyebrow="SELECTED DIRECTIONS" title="A glimpse of what we create." description="A starting point for the possibilities. Explore illustrative concepts across our creative and technology services." /></div>
        <div className="portfolio-grid">
          {categories.map(({ icon: Icon, type, title, detail, cls }) => <article className="portfolio-card" key={title}><div className={`portfolio-art ${cls}`}><div className="portfolio-art-shape" /><span className="portfolio-art-label">ARTICULETZ / CONCEPT</span></div><div className="portfolio-meta"><span className="eyebrow"><Icon size={13} /> {type}</span><h3>{title}</h3><p>{detail}</p></div></article>)}
        </div>
        <p className="demo-note">These are illustrative design concepts, not representations of completed client projects.</p>
      </div>
    </section>
  );
}