import GlareHover from './GlareHover';
import { InteractiveGridPattern } from './ui/interactive-grid-pattern';
import { Highlighter } from './ui/highlighter';
import { cn } from '../lib/utils';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnails';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  onSelectProject,
}: {
  project: ProjectItem;
  onSelectProject: (project: ProjectItem) => void;
}) {
  return (
    <GlareHover
      glareColor="#ffffff"
      glareOpacity={0.35}
      glareAngle={-30}
      glareSize={300}
      transitionDuration={1350}
      playOnce={true}
      width="100%"
      height="100%"
      background="#fff"
      borderRadius="16px"
      className="h-full shadow-sm hover:shadow-md transition-shadow duration-300"
      style={{ border: '1px solid #e5e7eb' }}
    >
      <div className="flex flex-col h-full w-full bg-white rounded-[16px] overflow-hidden text-left">
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          aria-label={`View more details for ${project.name}`}
          className="group/thumb relative w-full p-2.5 bg-gray-50 border-b border-gray-100 text-left cursor-pointer focus:outline-none"
        >
          <ProjectThumbnail projectId={project.id} />
          <span className="pointer-events-none absolute right-4 bottom-4 rounded-md bg-black/80 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover/thumb:opacity-100">
            Click for More Details
          </span>
        </button>

        <div className="p-4 flex-grow flex flex-col">
          <h3 className="text-base font-bold text-gray-900 mb-1 leading-snug">
            {project.name}
          </h3>
          <p className="text-gray-600 text-xs mb-2 leading-relaxed">
            {project.tagline}
          </p>
          <p className="text-[11px] font-semibold text-gray-900 bg-yellow-100/80 border border-yellow-200 rounded-md px-2 py-1 mb-2.5">
            {project.impactHeadline}
          </p>

          <div className="flex flex-wrap gap-1 mb-3">
            {project.tools.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="bg-gray-200 text-gray-800 text-[10px] font-semibold px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 mt-auto pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="inline-flex items-center gap-1 rounded-md bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-700 transition-colors duration-200"
            >
              More Details
            </button>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-gray-900 font-semibold text-xs transition-colors duration-200"
            >
              View Code →
            </a>
          </div>
        </div>
      </div>
    </GlareHover>
  );
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="relative w-full text-black py-20 overflow-hidden bg-white"
    >
      <InteractiveGridPattern
        className={cn(
          'absolute inset-0 h-full w-full',
          '[mask-image:radial-gradient(450px_circle_at_center,white,transparent)]'
        )}
        width={24}
        height={24}
        squares={[60, 40]}
        squaresClassName="fill-gray-100"
      />

      <div className="relative z-10 px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold font-pixel inline-block">
            <Highlighter action="underline" color="#FFD700">
              Projects 🚀
            </Highlighter>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-screen-lg mx-auto">
          {PROJECTS.map((project) => (
            <div key={project.id} className="min-h-[420px]">
              <ProjectCard project={project} onSelectProject={onSelectProject} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/Hassan-Zahid110"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
