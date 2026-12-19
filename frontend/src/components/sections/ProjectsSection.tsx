import { Suspense, lazy, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { RESUME_DATA, type ProjectEntry } from '../../data/resume';
import { SectionHeading } from '../common/SectionHeading';

const ProjectModal = lazy(() =>
  import('../modals/ProjectModal').then((mod) => ({ default: mod.ProjectModal })),
);

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div data-reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="03 // Project Universe"
            title="Projects — My Project Universe"
            subtitle="Practical AI and full-stack software systems built to turn real-world ideas into working solutions."
          />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {RESUME_DATA.projects.map((project, index) => (
            <article
              key={project.id}
              data-reveal
              className="cosmos-panel cosmos-panel-interactive group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Visual Illustration Frame */}
              <div className="relative overflow-hidden border-b border-[#A5AEC8]/15 bg-[#050713]">
                <img
                  src={project.imageSrc}
                  srcSet={project.imageSrcSet}
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 400px"
                  alt={project.imageAlt}
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-[#A5AEC8]/25 bg-[#050713]/85 px-3 py-1 font-mono text-[11px] text-[#F5F7FF]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: project.planetAccent,
                      boxShadow: `0 0 8px ${project.planetAccent}`,
                    }}
                  />
                  <span>Planet 0{index + 1}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#F5F7FF]">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A5AEC8]">
                  {project.shortDescription}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#A5AEC8]/20 bg-[#050713]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#F5F7FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#A5AEC8]/15 pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#00E5FF]/45 bg-[#050713]/90 px-4 py-2 text-sm font-semibold text-[#00E5FF] transition-colors hover:bg-[#00E5FF] hover:text-[#050713]"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#A5AEC8]/25 bg-[#0B1024] px-4 py-2 text-sm font-medium text-[#F5F7FF] transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Suspense fallback={null}>
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Suspense>
    </section>
  );
}
