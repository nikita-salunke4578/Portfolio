"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { profileData } from "@/data/portfolioData";

export default function Footer() {
  const [copied, setCopied] = useState(false);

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
    <motion.footer
      id="contact"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
      className="w-full border-t border-line bg-surface pt-16 pb-10"
    >
      <div className="w-full px-6 md:px-12 lg:px-20">
        {/* Main Contact Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
          className="flex flex-col justify-between gap-8 rounded-3xl border border-sage-border/80 bg-alabaster p-8 md:flex-row md:items-center md:p-12"
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-sage-soft px-3 py-1 font-mono text-xs font-semibold text-sage">
              <span className="h-2 w-2 rounded-full bg-emerald-soft" />
              Let&apos;s Connect
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
              Looking for a backend or full-stack engineer?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              I&apos;m actively open to 2027 full-time software engineering roles
              and impactful internships. Reach out directly via email or connect
              on GitHub and LinkedIn.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-sage px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sage-dark sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="h-4 w-4" />
                    <span>{profileData.email}</span>
                    <Copy className="h-3.5 w-3.5 opacity-80" />
                  </>
                )}
              </button>

              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-sage-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-sage shadow-card"
                  >
                    Copied to clipboard!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3.5 text-sm font-semibold text-charcoal transition-all hover:-translate-y-0.5 hover:border-sage-border hover:text-sage sm:flex-initial"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-3.5 text-sm font-semibold text-charcoal transition-all hover:-translate-y-0.5 hover:border-sage-border hover:text-sage sm:flex-initial"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright & Meta */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-semibold text-charcoal">
              © {new Date().getFullYear()} {profileData.name}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs">
              <MapPin className="h-3.5 w-3.5 text-sage" />
              {profileData.location}
            </span>
          </div>

          <a
            href="#hero"
            className="font-mono text-xs font-medium text-muted transition-colors hover:text-sage"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </motion.footer>
  );
}