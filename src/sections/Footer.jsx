import React from "react";
import { ArrowUp, Instagram, Linkedin, Youtube, Facebook } from "lucide-react";
import { siteConfig, isConfigured } from "../config/siteConfig";

export default function Footer() {
  const socials = [["Instagram", siteConfig.socialLinks.instagram], ["LinkedIn", siteConfig.socialLinks.linkedin], ["YouTube", siteConfig.socialLinks.youtube], ["Facebook", siteConfig.socialLinks.facebook]];
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand"><a href="#home"><img src="/assets/articuletz-logo.webp" alt="Articuletz" /></a><p>Turning Imagination Into Innovation.</p></div>
        <div className="footer-nav"><span className="eyebrow">EXPLORE</span><a href="#services">Services</a><a href="#ai-creations">AI Creations</a><a href="#software">Software & Apps</a><a href="#portfolio">Portfolio</a></div>
        <div className="footer-nav"><span className="eyebrow">CONNECT</span>{socials.map(([label, url]) => <a key={label} href={isConfigured(url) && /^https:\/\//.test(url) ? url : undefined} aria-disabled={!isConfigured(url)} onClick={e => { if (!isConfigured(url) || !/^https:\/\//.test(url)) e.preventDefault(); }} target="_blank" rel="noopener noreferrer">{label}</a>)}</div>
        <a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={18} /></a>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Articuletz. All rights reserved.</span><span>Made with imagination <b>✦</b></span></div>
    </footer>
  );
}