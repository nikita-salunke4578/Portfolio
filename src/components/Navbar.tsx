"use client";

import { useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { Check, Copy, Mail, Menu, X, FileText } from "lucide-react";
import { navLinks, profileData } from "@/data/portfolioData";

export default function Navbar() {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 26, duration: 0.45 }}
        className="fixed top-0 left-0 right-0 z-50 w-full border-b border-line/80 bg-alabaster/80 backdrop-blur-md"
      >
        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2.5px] origin-left bg-gradient-to-r from-sage via-emerald-soft to-sage"
        />

        <div className="flex h-16 w-full items-center justify-between px-6 md:px-12 lg:px-20">
          {/* Brand */}
          <a
            href="#hero"
            className="group flex items-center gap-2.5 text-charcoal transition-opacity hover:opacity-85"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sage-border bg-sage-soft font-mono text-sm font-semibold text-sage transition-transform duration-200 group-hover:scale-105">
              NS
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-charcoal">
                {profileData.name}
              </span>
              <span className="hidden font-mono text-[11px] text-muted sm:inline-block">
                Software Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-sage-soft/60 hover:text-charcoal"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-charcoal shadow-sm transition-all hover:-translate-y-0.5 hover:border-sage-border hover:text-sage sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-sage" />
              Resume
            </a>

            <div className="relative">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-2 rounded-xl bg-sage px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sage-dark active:translate-y-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Copy Email</span>
                    <span className="sm:hidden">Email</span>
                    <Copy className="h-3 w-3 opacity-80" />
                  </>
                )}
              </button>

              {/* Floating Toast */}
              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 top-12 z-50 whitespace-nowrap rounded-xl border border-sage-border bg-surface px-3.5 py-2 text-xs font-medium text-charcoal shadow-card-hover"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-soft" />
                      Copied{" "}
                      <span className="font-mono text-sage">
                        {profileData.email}
                      </span>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface text-charcoal md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="border-t border-line bg-alabaster/95 px-6 py-4 backdrop-blur-md md:hidden"
            >
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-sage-soft hover:text-sage"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 text-sm font-semibold text-charcoal"
                >
                  <FileText className="h-4 w-4 text-sage" />
                  View Resume (PDF)
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
