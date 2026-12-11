import Section from "@/components/ui/Section";
import Tag from "@/components/ui/Tag";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Tools & Capabilities"
      subtitle="The languages and tools I use to design, build and ship."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="rounded-2xl border border-pine/15 bg-white p-6">
            <h3 className="font-display text-lg font-bold">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
