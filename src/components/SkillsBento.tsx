"use client";

import { motion } from "framer-motion";
import { Database, Layout, Server, Wrench } from "lucide-react";
import { skillsBentoData } from "@/data/portfolioData";

const categoryIcons = {
  server: Server,
  layout: Layout,
  database: Database,
  wrench: Wrench,
};

export default function SkillsBento() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", stiffness: 220, damping: 26 }}
      className="w-full py-20 md:py-28"
    >
      <div className="w-full px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 240, damping: 24 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sage">
            Technical Arsenal
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
            Categorized Tech Stack
          </h2>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Core languages, frameworks, relational databases, and cloud tooling
            used across my production and research builds.
          </p>
        </motion.div>

        {/* 12-Column Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {skillsBentoData.map((group, idx) => {
            const Icon = categoryIcons[group.iconName];

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  delay: idx * 0.05,
                }}
                className={`${group.span} group rounded-3xl border border-line bg-surface p-6 shadow-card transition-colors duration-300 hover:border-sage-border hover:shadow-card-hover sm:p-8`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-charcoal">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{group.subtitle}</p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sage-border bg-sage-soft text-sage transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.04, y: -2 }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 20,
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-line bg-alabaster px-3.5 py-2 transition-colors hover:border-sage-border hover:bg-sage-soft/70"
                    >
                      <span className="h-2 w-2 rounded-full bg-sage" />
                      <span className="font-mono text-xs font-semibold text-charcoal">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
