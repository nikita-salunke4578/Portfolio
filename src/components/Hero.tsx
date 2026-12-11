"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { profileData } from "@/data/portfolioData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 280,
      damping: 24,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden border-b border-line/70 pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* Subtle ambient background accents (GPU-friendly static radial gradients) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-sage-soft/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-[280px] w-[280px] rounded-full bg-emerald-soft/10 blur-3xl"
      />

      <div className="relative w-full px-6 md:px-12 lg:px-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Left Editorial Content */}
          <div className="lg:col-span-7">
            <motion.div
              variants={itemVariants}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sage-border bg-surface px-4 py-1.5 shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-soft opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-soft" />
              </span>
              <span className="font-mono text-xs font-medium text-charcoal">
                {profileData.availability}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              Hi, I&apos;m{" "}
              <span className="text-sage">{profileData.name}</span>.
              <span className="mt-2 block text-2xl font-bold text-charcoal sm:text-3xl lg:text-4xl">
                {profileData.headline}
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {profileData.bio}
            </motion.p>

            {/* CTA Row */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-sage px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sage-dark hover:shadow-card-hover"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3.5 text-sm font-semibold text-charcoal shadow-sm transition-all hover:-translate-y-0.5 hover:border-sage-border hover:text-sage"
              >
                <Download className="h-4 w-4 text-sage" />
                Resume
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-muted shadow-sm transition-all hover:-translate-y-0.5 hover:border-sage-border hover:text-charcoal"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-muted shadow-sm transition-all hover:-translate-y-0.5 hover:border-sage-border hover:text-charcoal"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Organic Animatic Portrait */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative flex h-[270px] w-[260px] items-center justify-center sm:h-[310px] sm:w-[295px]">
              {/* Soft breathing ambient sage aura absorbed into alabaster */}
              <motion.div
                aria-hidden="true"
                animate={{
                  scale: [1, 1.07, 1],
                  opacity: [0.55, 0.8, 0.55],
                  borderRadius: [
                    "62% 38% 46% 54% / 60% 63% 37% 40%",
                    "42% 58% 64% 36% / 45% 38% 62% 55%",
                    "62% 38% 46% 54% / 60% 63% 37% 40%",
                  ],
                }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-sage-soft via-emerald-soft/20 to-sage-border/50 blur-xl"
              />

              {/* Offset funky organic wireframe ring */}
              <motion.div
                aria-hidden="true"
                animate={{
                  rotate: [0, 6, -4, 0],
                  borderRadius: [
                    "48% 52% 66% 34% / 38% 58% 42% 62%",
                    "60% 40% 42% 58% / 55% 35% 65% 45%",
                    "48% 52% 66% 34% / 38% 58% 42% 62%",
                  ],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -inset-2 border border-sage/25 bg-sage-soft/20"
              />

              {/* Morphing organic blob portrait */}
              <motion.div
                animate={{
                  y: [0, -6, 0],
                  borderRadius: [
                    "60% 40% 46% 54% / 56% 62% 38% 44%",
                    "42% 58% 54% 46% / 44% 38% 62% 56%",
                    "54% 46% 38% 62% / 58% 46% 54% 42%",
                    "60% 40% 46% 54% / 56% 62% 38% 44%",
                  ],
                }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.03 }}
                className="group relative h-full w-full overflow-hidden shadow-[0_16px_40px_-14px_rgba(79,119,45,0.22)]"
              >
                <Image
                  src={profileData.photo}
                  alt={profileData.name}
                  fill
                  sizes="(max-width: 640px) 260px, 295px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                {/* Soft feathered edge so the portrait melts into the alabaster background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 42%, transparent 56%, rgba(250, 249, 246, 0.55) 84%, rgba(250, 249, 246, 0.96) 100%)",
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
