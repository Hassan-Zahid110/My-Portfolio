import { Highlighter } from './ui/highlighter';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnails';

interface ProjectsMobileProps {
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectsMobile({ onSelectProject }: ProjectsMobileProps) {
  return (
    <section id="projects" className="w-full bg-white text-black py-14 px-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-pixel inline-block">
          <Highlighter action="underline" color="#FFD700">
            Projects 🚀
          </Highlighter>
        </h2>
      </div>

      <div className="flex flex-col gap-6 max-w-md mx-auto">
        {PROJECTS.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex flex-col"
          >
            <div
              onClick={() => onSelectProject(project)}
              className="w-full rounded-lg overflow-hidden mb-3"
            >
              <ProjectThumbnail projectId={project.id} />
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-1">{project.name}</h3>
            <p className="text-xs text-gray-600 mb-2 leading-relaxed">{project.tagline}</p>
            <p className="text-[11px] font-semibold text-gray-900 bg-yellow-100/80 border border-yellow-200 rounded-md px-2 py-1 mb-3">
              {project.impactHeadline}
            </p>

            <div className="flex flex-wrap gap-1 mb-4">
              {project.tools.slice(0, 6).map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-200 text-gray-800 text-[10px] font-semibold px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-3 mt-auto">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="btn !w-auto !h-auto !px-4 !py-2 !text-xs !rounded-lg"
              >
                More Details
              </button>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn !w-auto !h-auto !px-4 !py-2 !text-xs !rounded-lg !bg-gray-200 !text-gray-800 hover:!bg-gray-300"
              >
                View Code
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <a
          href="https://github.com/Hassan-Zahid110"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          More on GitHub
        </a>
      </div>
    </section>
  );
}
