import React from "react";
import { Mail, MessageCircle, MapPin, ArrowUpRight, Instagram, Linkedin, Youtube, Facebook } from "lucide-react";
import { siteConfig, isConfigured, getEmailUrl, getWhatsAppUrl } from "../config/siteConfig";
import ActionLink from "../components/ActionLink";

export default function Contact() {
  const emailUrl = getEmailUrl();
  const waUrl = getWhatsAppUrl("Hi Articuletz, I'd like to discuss a project.");
  const socials = [
    [Instagram, "Instagram", siteConfig.socialLinks.instagram],
    [Linkedin, "LinkedIn", siteConfig.socialLinks.linkedin],
    [Youtube, "YouTube", siteConfig.socialLinks.youtube],
    [Facebook, "Facebook", siteConfig.socialLinks.facebook]
  ];
  return (
    <section className="section section-contact" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-glow" />
          <span className="eyebrow">LET'S CREATE SOMETHING</span>
          <h2>Have an idea?<br /><span>Let's make it real.</span></h2>
          <p>Tell us what you're planning. Whether it's an AI video, a new website, custom software or a mobile app, let's start a conversation.</p>
          <div className="contact-actions">
            <ActionLink href={waUrl} disabled={!waUrl}> <MessageCircle size={17} /> Chat on WhatsApp</ActionLink>
            <ActionLink href={emailUrl} variant="secondary" disabled={!emailUrl}><Mail size={17} /> Email us</ActionLink>
          </div>
          <div className="contact-details">
            <div><Mail size={16} /><span>{isConfigured(siteConfig.email) ? siteConfig.email : "Email: replaceOrignalHere"}</span></div>
            <div><MapPin size={16} /><span>{isConfigured(siteConfig.location) ? siteConfig.location : "Location: replaceOrignalHere"}</span></div>
          </div>
          <div className="social-links">{socials.map(([Icon, label, url]) => <a key={label} href={isConfigured(url) && /^https:\/\//.test(url) ? url : undefined} aria-label={label} aria-disabled={!isConfigured(url)} onClick={e => { if (!isConfigured(url) || !/^https:\/\//.test(url)) e.preventDefault(); }} target="_blank" rel="noopener noreferrer"><Icon size={18} /></a>)}</div>
          <span className="contact-arrow" aria-hidden="true"><ArrowUpRight size={34} /></span>
        </div>
      </div>
    </section>
  );
}