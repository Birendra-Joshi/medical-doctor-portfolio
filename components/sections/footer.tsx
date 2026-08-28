"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from "lucide-react";
import { doctorProfile } from "@/data/doctor";

const Footer = () => {
  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Clinical Interests", href: "#clinical-interests" },
    { label: "Research", href: "#research" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: Linkedin, url: doctorProfile.social.linkedin, label: "LinkedIn" },
    { icon: Twitter, url: doctorProfile.social.twitter, label: "Twitter" },
    { icon: Instagram, url: doctorProfile.social.instagram, label: "Instagram" },
  ];

  const activeSocialLinks = socialLinks.filter(
    (link) => link.url && !link.url.startsWith("[")
  );

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-medical-900 text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg md:text-xl font-bold font-display">
              Dr. {doctorProfile.name.split("[")[1]?.split("]")[0] || "Name"}
            </h3>
            <p className="text-medical-200 text-sm">{doctorProfile.title}</p>
            <p className="text-medical-300 text-xs leading-relaxed">
              Compassionate care, grounded in medical knowledge.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-medical-300 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              {doctorProfile.contact.email && !doctorProfile.contact.email.startsWith("[") && (
                <a
                  href={`mailto:${doctorProfile.contact.email}`}
                  className="flex items-center gap-2 text-medical-300 hover:text-white transition-colors duration-200"
                >
                  <Mail size={16} />
                  <span className="break-all">{doctorProfile.contact.email}</span>
                </a>
              )}
              {doctorProfile.contact.phone && !doctorProfile.contact.phone.startsWith("[") && (
                <a
                  href={`tel:${doctorProfile.contact.phone}`}
                  className="flex items-center gap-2 text-medical-300 hover:text-white transition-colors duration-200"
                >
                  <Phone size={16} />
                  {doctorProfile.contact.phone}
                </a>
              )}
              {doctorProfile.contact.location && !doctorProfile.contact.location.startsWith("[") && (
                <div className="flex items-center gap-2 text-medical-300">
                  <MapPin size={16} />
                  {doctorProfile.contact.location}
                </div>
              )}
            </div>
          </div>

          {/* Social Links */}
          {activeSocialLinks.length > 0 && (
            <div>
              <h4 className="font-semibold text-white mb-4">Follow</h4>
              <div className="flex gap-4">
                {activeSocialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-medical-800 hover:bg-teal-600 transition-colors duration-200"
                      aria-label={link.label}
                    >
                      <Icon size={20} />
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Bottom */}
        <div className="border-t border-medical-800 pt-8 space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-medical-300">
            <p>
              © {new Date().getFullYear()} Dr.{" "}
              {doctorProfile.name.split("[")[1]?.split("]")[0] || "Name"}. All rights
              reserved.
            </p>
          </div>

          {/* Medical Disclaimer Footer */}
          <div className="bg-medical-800 rounded-lg p-4 text-xs text-medical-200 text-center">
            <p>
              This website is for informational and professional purposes and is
              not a substitute for emergency medical care. If you are experiencing
              a medical emergency, please call emergency services immediately.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
