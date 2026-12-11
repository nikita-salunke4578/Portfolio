import Section from "@/components/ui/Section";
import { achievements } from "@/data/skills";

export default function Achievements() {
  return (
    <Section id="achievements" title="Beyond the Code" subtitle="Numbers I'm proud of.">
      <dl className="grid gap-6 md:grid-cols-3">
        {achievements.map((item) => (
          <div key={item.value} className="rounded-2xl bg-butter p-6">
            <dt className="font-display text-4xl font-extrabold">{item.value}</dt>
            <dd className="mt-2 text-pine/85">{item.label}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
