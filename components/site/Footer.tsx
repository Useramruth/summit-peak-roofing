'use client';

import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  ArrowRight,
} from 'lucide-react';

const footerSections = [
  {
    title: 'Services',
    links: [
      { label: 'Roof Replacement', href: '#services' },
      { label: 'Roof Repair', href: '#services' },
      { label: 'Storm Damage', href: '#services' },
      { label: 'Commercial Roofing', href: '#services' },
      { label: 'Metal Roofing', href: '#services' },
      { label: 'Roof Inspection', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#why' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Financing', href: '#financing' },
      { label: 'Free Estimate', href: '#estimate' },
      { label: 'Contact', href: '#estimate' },
    ],
  },
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy">
      {/* Decorative grid */}
      <div className="absolute inset-0 bg-grid opacity-10" />

      {/* Top CTA bar */}
      <div className="relative z-10 border-b border-white/10">
        <div className="container-narrow mx-auto px-5 py-10 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Ready to protect your home?
              </h3>
              <p className="mt-2 text-white/60">
                Get a free, no-obligation roofing estimate in under 24 hours.
              </p>
            </div>
            <a
              href="#estimate"
              className="group inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-base font-semibold text-white shadow-glow transition-all hover:scale-105"
            >
              Get Free Estimate
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative z-10">
        <div className="container-narrow mx-auto px-5 py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="lg:col-span-1">
              <a href="#home" className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 text-orange"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 11l9-7 9 7" />
                    <path d="M5 10v10h14V10" />
                  </svg>
                </div>
                <div className="flex flex-col leading-none">
                  <span className="font-display text-lg font-extrabold text-white">
                    Summit Peak
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-orange">
                    Roofing
                  </span>
                </div>
              </a>
              <p className="mt-5 text-sm leading-relaxed text-white/50">
                Dallas&apos; premier roofing company. Premium residential and commercial
                roofing built to last, backed by a lifetime workmanship guarantee.
              </p>

              {/* Social */}
              <div className="mt-6 flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/60 transition-all hover:bg-orange hover:text-white"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link sections */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">
                  {section.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-white/50 transition-colors hover:text-orange"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact */}
            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">
                Get In Touch
              </h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href="tel:+12145550199"
                    className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-orange"
                  >
                    <Phone className="h-4 w-4 text-orange" />
                    (214) 555-0199
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@summitpeakroofing.com"
                    className="flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-orange"
                  >
                    <Mail className="h-4 w-4 text-orange" />
                    info@summitpeakroofing.com
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm text-white/50">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange" />
                  1234 Industrial Blvd,
                  <br /> Dallas, TX 75207
                </li>
              </ul>

              {/* Emergency badge */}
              <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange/15 px-3 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-orange opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-orange" />
                </span>
                <span className="text-xs font-semibold text-orange">
                  24/7 Emergency Service
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="container-narrow mx-auto px-5 py-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-white/40">
              &copy; {new Date().getFullYear()} Summit Peak Roofing. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-white/40 transition-colors hover:text-orange">
                Privacy Policy
              </a>
              <a href="#" className="text-xs text-white/40 transition-colors hover:text-orange">
                Terms of Service
              </a>
              <a href="#" className="text-xs text-white/40 transition-colors hover:text-orange">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
