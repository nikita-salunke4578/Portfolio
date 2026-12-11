"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import Tag from "@/components/ui/Tag";
import FilterTabs from "@/components/ui/FilterTabs";
import { experiences, experienceFilters, type ExperienceCategory } from "@/data/experience";

export default function Experience() {
  const [filter, setFilter] = useState<"All" | ExperienceCategory>("All");
  const visible = experiences.filter((e) => filter === "All" || e.category === filter);

  return (
    <Section
      id="experience"
      title="Career Experience"
      subtitle="Where I've worked and what I've built."
    >
      <FilterTabs options={experienceFilters} active={filter} onChange={setFilter} />

      <div className="mt-8 space-y-6">
        {visible.map((item) => (
          <article key={item.id} className="rounded-2xl border border-pine/15 bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold md:text-2xl">{item.title}</h3>
              <span className="text-sm text-pine/70">{item.period}</span>
            </div>
            <p className="mt-1 text-pine/80">
              {item.company}, {item.location}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-pine/85">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
