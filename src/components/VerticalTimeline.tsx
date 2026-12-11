"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { timelineData } from "@/data/portfolioData";

export default function VerticalTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.section
      id="timeline"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
      className="w-full border-b border-line/70 py-20 md:py-28"
    >
      <div className="w-full px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
          className="mb-14 max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sage">
            Experience &amp; Education
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            Engineering Journey
          </h2>
          <p className="mt-2 text-sm text-muted sm:text-base">
            From foundational computer science coursework to shipping production
            Java &amp; Spring Boot backends.
          </p>
        </motion.div>

        {/* Timeline Track */}
        <div ref={containerRef} className="relative pl-9 sm:pl-12 md:pl-0">
          {/* Static Background Track Line */}
          <div
            aria-hidden="true"
            className="absolute left-3 top-2 bottom-2 w-[2px] rounded-full bg-line sm:left-5 md:left-1/2 md:-translate-x-1/2"
          />

          {/* Scroll-Linked Animated Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute left-3 top-2 bottom-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-sage via-emerald-soft to-sage sm:left-5 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {timelineData.map((item, idx) => {
              const isExperience = item.type === "Experience";
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 24,
                    delay: idx * 0.06,
                  }}
                  className="relative md:flex md:items-start"
                >
                  {/* Glowing Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-9 top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-sage bg-surface shadow-[0_0_0_5px_rgba(238,244,234,0.9)] sm:-left-10 sm:h-7 sm:w-7 md:left-1/2 md:-translate-x-1/2"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-soft" />
                  </div>

                  {/* Milestone Card (alternating left/right on md+) */}
                  <div
                    className={`rounded-3xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:border-sage-border hover:shadow-card-hover sm:p-8 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sage-border bg-sage-soft px-3 py-1 font-mono text-[11px] font-semibold text-sage">
                          {isExperience ? (
                            <Briefcase className="h-3 w-3" />
                          ) : (
                            <GraduationCap className="h-3 w-3" />
                          )}
                          {item.type}
                        </span>
                        <span className="rounded-full border border-line bg-alabaster px-3 py-1 font-mono text-[11px] font-medium text-charcoal">
                          {item.badge}
                        </span>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="font-mono text-xs font-semibold text-charcoal">
                          {item.period}
                        </p>
                        <p className="mt-0.5 inline-flex items-center justify-end gap-1 font-mono text-[11px] text-muted">
                          <MapPin className="h-3 w-3 shrink-0 text-sage" />
                          {item.location}
                        </p>
                      </div>
                    </div>

                    <h3 className="mt-3.5 text-xl font-bold tracking-tight text-charcoal sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-sage">
                      {item.organization}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-line/70 pt-4">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal/90"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-line bg-alabaster px-2.5 py-1 font-mono text-[11px] font-medium text-charcoal"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
