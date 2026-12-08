/**
 * Replace each "replaceOrignalHere" value with your real business details.
 * Keep WhatsApp as digits only, including country code (example: 919876543210).
 */
export const siteConfig = {
  brandName: "Articuletz",
  tagline: "Turning Imagination Into Innovation.",
  email: "articuletz@gmail.com",
  whatsappNumber: "8082002289",
  displayPhone: "8082002289",
  location: "Mumbai, India",
  socialLinks: {
    instagram: "https://www.instagram.com/articuletz/",
    linkedin: "https://www.linkedin.com/articuletz/",
    youtube: "https://www.youtube.com/@articuletz",
    facebook: "https://www.facebook.com/articuletz/"
  }
};

export const isConfigured = (value) =>
  typeof value === "string" &&
  value.trim().length > 0 &&
  value !== "replaceOrignalHere";

export const getWhatsAppUrl = (message = "Hi Articuletz, I'd like to discuss a project.") => {
  const number = siteConfig.whatsappNumber;
  if (!isConfigured(number) || !/^[1-9][0-9]{7,14}$/.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

export const getEmailUrl = () => {
  if (!isConfigured(siteConfig.email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(siteConfig.email)) return null;
  return `mailto:${siteConfig.email}`;
};