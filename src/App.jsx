import React from "react";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import { AIShowcase, SoftwareShowcase } from "./sections/Showcase";
import Portfolio from "./sections/Portfolio";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <AIShowcase />
        <SoftwareShowcase />
        <Portfolio />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}