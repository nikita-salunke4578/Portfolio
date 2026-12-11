"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  GraduationCap,
  ScanFace,
  ShoppingBag,
} from "lucide-react";
import { projectsData, type ProjectItem } from "@/data/portfolioData";
import { GitHubIcon } from "./BrandIcons";

const iconMap = {
  brain: Globe,
  scan: ScanFace,
  graduation: GraduationCap,
  shopping: ShoppingBag,
  globe: Globe,
};

function ProjectCard({ project }: { project: ProjectItem }) {
  const Icon = iconMap[project.iconName];

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group flex h-full w-[85vw] shrink-0 flex-col justify-between overflow-hidden rounded-3xl border border-line bg-surface shadow-card transition-colors duration-300 hover:border-sage-border hover:shadow-card-hover sm:w-[27.5rem] lg:w-[30rem]"
    >
      <div>
        {/* Visual Preview Header */}
        <div
          className={`relative h-44 w-full overflow-hidden border-b border-line/70 bg-gradient-to-br ${project.accentGradient} p-6`}
        >
          <div className="flex h-full flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sage-border/80 bg-surface/90 px-3 py-1 font-mono text-[11px] font-semibold text-sage backdrop-blur-sm">
                {project.category}
              </span>
              <span className="rounded-full border border-line bg-surface/90 px-3 py-1 font-mono text-[11px] font-medium text-charcoal backdrop-blur-sm">
                {project.metric}
              </span>
            </div>

            <div className="flex items-end justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sage-border/70 bg-surface/95 text-sage shadow-sm">
                <Icon className="h-6 w-6" />
              </div>
              <span className="font-mono text-xs font-medium text-muted">
                {project.subtitle}
              </span>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-7">
          <h3 className="text-xl font-bold tracking-tight text-charcoal transition-colors group-hover:text-sage">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {project.description}
          </p>

          <ul className="mt-4 space-y-2 border-t border-line/70 pt-4">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal/90"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-soft" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer: Tech Stack & Links */}
      <div className="px-6 pb-6 sm:px-7 sm:pb-7">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <motion.span
              key={tech}
              whileHover={{ scale: 1.05, y: -1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="cursor-default rounded-lg border border-line bg-alabaster px-2.5 py-1 font-mono text-[11px] font-medium text-charcoal transition-colors hover:border-sage-border hover:bg-sage-soft hover:text-sage"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-line/70 pt-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal transition-colors hover:text-sage"
          >
            <GitHubIcon className="h-4 w-4" />
            Source Code
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-sage-soft px-2.5 py-1 text-xs font-semibold text-sage transition-colors hover:bg-sage hover:text-white"
            >
              Live Platform
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragLimit, setDragLimit] = useState(0);
  const [stepWidth, setStepWidth] = useState(524);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  useEffect(() => {
    const updateMeasurements = () => {
      if (!viewportRef.current || !trackRef.current) return;
      const viewportW = viewportRef.current.clientWidth;
      const trackW = trackRef.current.scrollWidth;
      const maxDrag = Math.max(0, trackW - viewportW);
      setDragLimit(maxDrag);

      const firstCard = trackRef.current.firstElementChild as HTMLElement | null;
      if (firstCard) {
        const gap = parseFloat(getComputedStyle(trackRef.current).columnGap) || 24;
        setStepWidth(firstCard.offsetWidth + gap);
      }
    };

    updateMeasurements();
    window.addEventListener("resize", updateMeasurements);
    return () => window.removeEventListener("resize", updateMeasurements);
  }, []);

  const goToSlide = (index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, projectsData.length - 1));
    setActiveIndex(clampedIndex);
    const targetX = Math.max(-dragLimit, -(clampedIndex * stepWidth));
    animate(x, targetX, { type: "spring", stiffness: 260, damping: 28 });
  };

  const handleDragEnd = () => {
    const currentX = x.get();
    const estimatedIndex = Math.round(Math.abs(currentX) / stepWidth);
    goToSlide(estimatedIndex);
  };

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
      className="w-full overflow-hidden border-b border-line/70 py-20 md:py-28"
    >
      {/* Section Header + Prominent Top Controls */}
      <div className="mb-10 flex flex-col justify-between gap-6 px-6 md:flex-row md:items-end md:px-12 lg:px-20">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sage">
            Selected Engineering Work
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            Featured Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Drag, swipe, or use the navigation controls to explore production
            platforms and computer-vision systems.
          </p>
        </div>

        {/* Top Control Bar: Slide Counter + Segmented Progress + Arrows */}
        <div className="flex flex-wrap items-center gap-4 self-start rounded-2xl border border-line bg-surface px-4 py-2.5 shadow-sm md:self-auto">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-charcoal">
              0{activeIndex + 1}{" "}
              <span className="font-normal text-muted">
                / 0{projectsData.length}
              </span>
            </span>

            {/* Prominent Segmented Progress Bar */}
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Project slides"
            >
              {projectsData.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to ${project.title}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-sage"
                        : "w-2.5 bg-line hover:bg-sage-border"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="h-5 w-px bg-line" aria-hidden="true" />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-alabaster text-charcoal transition-all hover:border-sage-border hover:bg-sage-soft hover:text-sage disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              disabled={activeIndex === projectsData.length - 1}
              aria-label="Next project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-alabaster text-charcoal transition-all hover:border-sage-border hover:bg-sage-soft hover:text-sage disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Viewport with Side Floating Arrows */}
      <div className="relative w-full">
        {/* Side Floating Left Arrow */}
        <button
          type="button"
          onClick={() => goToSlide(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous project"
          className="absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-line bg-surface/95 text-charcoal shadow-card-hover backdrop-blur-md transition-all hover:scale-105 hover:border-sage-border hover:text-sage disabled:pointer-events-none disabled:opacity-0 md:inline-flex lg:left-5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Side Floating Right Arrow */}
        <button
          type="button"
          onClick={() => goToSlide(activeIndex + 1)}
          disabled={activeIndex === projectsData.length - 1}
          aria-label="Next project"
          className="absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-2xl border border-line bg-surface/95 text-charcoal shadow-card-hover backdrop-blur-md transition-all hover:scale-105 hover:border-sage-border hover:text-sage disabled:pointer-events-none disabled:opacity-0 md:inline-flex lg:right-5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          ref={viewportRef}
          className="w-full cursor-grab overflow-hidden active:cursor-grabbing"
        >
          <motion.div
            ref={trackRef}
            style={{ x }}
            drag="x"
            dragConstraints={{ left: -dragLimit, right: 0 }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
            className="flex w-max gap-6 px-6 py-2 md:px-12 lg:px-20"
          >
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
