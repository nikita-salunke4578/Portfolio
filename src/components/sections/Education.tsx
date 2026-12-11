import Section from "@/components/ui/Section";
import { education } from "@/data/education";

export default function Education() {
  return (
    <Section
      id="education"
      title="Academic Journey"
      subtitle="The foundation behind how I learn and think."
    >
      <ol className="space-y-4">
        {education.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-pine/15 bg-white p-6"
          >
            <div>
              <h3 className="font-display text-lg font-bold">{item.degree}</h3>
              <p className="text-pine/75">{item.school}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-cobalt">{item.score}</p>
              <p className="text-sm text-pine/70">{item.years}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
