import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function ActionLink({ href, children, variant = "primary", onClick, disabled = false }) {
  if (disabled || !href) {
    return (
      <span className={`button button--${variant} button--disabled`} aria-disabled="true" title="Add your contact details in src/config/siteConfig.js">
        {children}
      </span>
    );
  }
  const external = href.startsWith("https://");
  return (
    <a
      className={`button button--${variant}`}
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}<ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}