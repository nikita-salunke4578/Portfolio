import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

/** Shared wrapper: every section gets the same spacing, heading and anchor id. */
export default function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8">
      <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
      <p className="mt-2 max-w-xl text-pine/70">{subtitle}</p>
      <div className="mt-10">{children}</div>
    </section>
  );
}
