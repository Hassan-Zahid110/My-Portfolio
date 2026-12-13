import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Layers, ShieldCheck, Users, Wrench, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CASE_STUDY, type ProjectItem } from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnails';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const scrollToCaseStudy = () => {
    onClose();
    window.dispatchEvent(new CustomEvent('expand-case-study'));
    window.setTimeout(() => {
      const el = document.getElementById('case-study');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 180);
  };

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white text-gray-900 border border-gray-200 p-5 sm:p-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-200">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {project.featuredInCaseStudy
                    ? 'Featured Case Study · Project 01'
                    : `Project ${project.index}`}{' '}
                  · {project.category}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1 text-2xl sm:text-3xl font-bold text-gray-900"
                >
                  {project.name}
                </h2>
                <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-7">
              {/* Featured Picture / Architecture Showcase */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-3 sm:p-4">
                <div className="overflow-hidden rounded-lg shadow-sm">
                  <ProjectThumbnail projectId={project.id} />
                </div>
                <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-1">
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {project.visualCaption}
                  </p>
                  <div className="flex flex-wrap gap-1.5 shrink-0">
                    {project.categoryTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white border border-gray-200 px-2 py-0.5 text-[11px] font-semibold text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Key Verified Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-gray-200 bg-gray-50/70 p-3.5"
                  >
                    <div className="font-mono text-base sm:text-lg font-bold text-gray-900 tabular-nums">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-xs text-gray-500">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Problem & Role */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 p-4 bg-white">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2">
                    <ShieldCheck className="h-4 w-4 text-gray-700" />
                    <h3>Problem Statement</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{project.problem}</p>
                </div>
                <div className="rounded-xl border border-gray-200 p-4 bg-white">
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2">
                    <Users className="h-4 w-4 text-gray-700" />
                    <h3>My Role &amp; Contribution</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{project.role}</p>
                </div>
              </div>

              {/* Step-by-Step Process & Technical Architecture */}
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-3">
                  <Layers className="h-4 w-4 text-gray-700" />
                  <h3>Process &amp; Technical Architecture</h3>
                </div>
                <div className="space-y-2.5">
                  {project.approach.map((step, i) => (
                    <div
                      key={i}
                      className="flex gap-3 rounded-xl border border-gray-200 bg-gray-50/60 p-3.5 text-sm text-gray-700 leading-relaxed"
                    >
                      <span className="font-mono text-xs font-bold text-gray-900 bg-yellow-200/80 border border-yellow-300 rounded-md px-2 py-0.5 h-fit shrink-0">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Outcomes & Impact */}
              <div className="rounded-xl border border-yellow-300/80 bg-yellow-50/60 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-3">
                  <CheckCircle2 className="h-4 w-4 text-gray-900" />
                  <h3>Verified Outcomes &amp; Impact</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-800">
                  {project.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-900" />
                      <span className="leading-relaxed">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Case Study Breakdown inside Modal for Featured Project */}
              {project.featuredInCaseStudy && (
                <div className="space-y-4 pt-2 border-t border-gray-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-pixel text-lg font-bold text-gray-900">
                      Full Case Study Breakdown
                    </h3>
                    <button
                      type="button"
                      onClick={scrollToCaseStudy}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-800 underline underline-offset-2"
                    >
                      Open Full-Page Case Study Section →
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 text-xs">
                    <div className="rounded-lg border border-gray-200 p-3 bg-gray-50/60">
                      <p className="font-bold text-gray-900 mb-1">Context</p>
                      <p className="text-gray-600 leading-relaxed">{CASE_STUDY.context}</p>
                    </div>
                    <div className="rounded-lg border border-gray-200 p-3 bg-gray-50/60">
                      <p className="font-bold text-gray-900 mb-1">Challenge</p>
                      <p className="text-gray-600 leading-relaxed">{CASE_STUDY.challenge}</p>
                    </div>
                    <div className="rounded-lg border border-gray-200 p-3 bg-gray-50/60">
                      <p className="font-bold text-gray-900 mb-1">Strategy</p>
                      <p className="text-gray-600 leading-relaxed">{CASE_STUDY.strategy}</p>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Benchmark Metric</th>
                          <th className="py-2.5 px-3 font-semibold">Before</th>
                          <th className="py-2.5 px-3 font-semibold">After</th>
                          <th className="py-2.5 px-3 font-semibold hidden sm:table-cell">
                            Verification Context
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {CASE_STUDY.benchmarks.map((row) => (
                          <tr key={row.metric}>
                            <td className="py-2.5 px-3 font-semibold text-gray-900">
                              {row.metric}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-gray-500 tabular-nums">
                              {row.before}
                            </td>
                            <td className="py-2.5 px-3 font-mono font-bold text-gray-900 tabular-nums">
                              {row.after}
                            </td>
                            <td className="py-2.5 px-3 text-gray-600 hidden sm:table-cell">
                              {row.context}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="rounded-lg border-l-4 border-yellow-400 bg-gray-50 px-4 py-3 text-xs text-gray-700 leading-relaxed">
                    <span className="font-bold text-gray-900">Lessons Learned: </span>
                    {CASE_STUDY.lessonLearned}
                  </div>
                </div>
              )}

              {/* Full Technologies & Tools */}
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2.5">
                  <Wrench className="h-4 w-4 text-gray-700" />
                  <h3>Tools &amp; Technologies Used</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="bg-gray-100 border border-gray-200 text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-7 pt-4 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-gray-900 bg-yellow-300 rounded-lg hover:bg-yellow-400 transition-colors shadow-sm"
              >
                <span>View Repository on GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
