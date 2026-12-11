import Section from "@/components/ui/Section";
import Tag from "@/components/ui/Tag";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <Section id="projects" title="Recent Projects" subtitle="Ideas shaped into working products.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col rounded-2xl bg-pine p-6 text-paper md:p-8"
          >
            <h3 className="font-display text-xl font-bold">{project.name}</h3>
            <p className="mt-2 text-paper/80">{project.summary}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-paper/85">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
            <div className="mt-auto flex gap-5 pt-6 font-medium">
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="underline">
                Live site
              </a>
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="underline">
                GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
