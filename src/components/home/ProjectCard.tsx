export type Project = {
  image: string;
  imageAlt: string;
  kicker: string;
  title: string;
  caseHref: string;
  summary: string;
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="led-card group relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface">
      <div className="aspect-[16/10] overflow-hidden bg-surface-2">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover transition-transform duration-slow ease-out motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font -mono text-eyebrow text-sm text-fg-muted">
          {project.kicker}
        </p>
        <h3 className="mt-2 text-h3">
          <a
            href={project.caseHref}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.title}
          </a>
        </h3>
        <p className="mt-2 text-body text-muted">{project.summary}</p>
        {/* tags + links; give outside links relative z-10 so they sit above the streched link */}
      </div>
    </article>
  );
}
