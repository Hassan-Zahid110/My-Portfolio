import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  Lightbulb,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Highlighter } from './ui/highlighter';
import { CASE_STUDY } from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnails';

export default function CaseStudySection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedStageId, setSelectedStageId] = useState<string>('all');

  useEffect(() => {
    const handleExpandEvent = () => setIsExpanded(true);
    window.addEventListener('expand-case-study', handleExpandEvent);
    return () => window.removeEventListener('expand-case-study', handleExpandEvent);
  }, []);

  const visibleStages =
    selectedStageId === 'all'
      ? CASE_STUDY.stages
      : CASE_STUDY.stages.filter((stage) => stage.id === selectedStageId);

  return (
    <section
      id="case-study"
      className="w-full bg-white text-black py-16 sm:py-20 px-4 border-t border-gray-100"
    >
      <div className="max-w-screen-lg mx-auto">
        {/* Section Heading matching portfolio style */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-5xl font-bold font-pixel inline-block">
            <Highlighter action="underline" color="#FFD700">
              Case Study
            </Highlighter>
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-gray-600">
            Featured deep dive into{' '}
            <span className="font-semibold text-gray-900">{CASE_STUDY.projectName}</span> —
            deterministic verdicts, hardened containers, Hybrid RAG, and benchmarked QLoRA scoring.
          </p>
        </div>

        {/* Always-Visible Compact Summary Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center rounded-2xl border border-gray-200 bg-gray-50/70 p-4 sm:p-6 shadow-sm">
          <div className="lg:col-span-7">
            <ProjectThumbnail projectId="idea-generator" />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div>
              <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-gray-700 bg-yellow-200/80 border border-yellow-300 px-2.5 py-0.5 rounded-md">
                14-Module Architecture (M1–M14)
              </span>
              <h3 className="mt-2.5 text-xl sm:text-2xl font-bold text-gray-900">
                {CASE_STUDY.projectName}
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Turns raw student &amp; startup ideas into auditable{' '}
                <span className="font-mono text-xs font-semibold text-gray-900">
                  GO / PIVOT / NO-GO
                </span>{' '}
                verdicts backed by a 1,727-card YC, HN, and GitHub knowledge base.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white border border-gray-200 p-3">
                <div className="font-mono text-base font-bold text-gray-900 tabular-nums">
                  0.62 → 0.81
                </div>
                <div className="text-[11px] text-gray-500">Hybrid RAG Recall@5</div>
              </div>
              <div className="rounded-xl bg-white border border-gray-200 p-3">
                <div className="font-mono text-base font-bold text-gray-900 tabular-nums">
                  33.59 → 1.01
                </div>
                <div className="text-[11px] text-gray-500">QLoRA Scoring MAE</div>
              </div>
              <div className="rounded-xl bg-white border border-gray-200 p-3">
                <div className="font-mono text-base font-bold text-gray-900 tabular-nums">
                  100% / 100%
                </div>
                <div className="text-[11px] text-gray-500">Valid JSON &amp; Real IDs</div>
              </div>
              <div className="rounded-xl bg-white border border-gray-200 p-3">
                <div className="font-mono text-base font-bold text-gray-900 tabular-nums">
                  0 Critical CVEs
                </div>
                <div className="text-[11px] text-gray-500">5 Trivy CVEs Eliminated</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                aria-expanded={isExpanded}
                aria-controls="case-study-full-details"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <span>{isExpanded ? 'Hide Details' : 'More Details'}</span>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              <a
                href={CASE_STUDY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-yellow-300 border border-yellow-400 px-4 py-2.5 text-sm font-semibold text-gray-900 hover:bg-yellow-400 transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Expandable Full Case Study Details (Hidden until user clicks "More Details") */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id="case-study-full-details"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-10 space-y-10">
                {/* Context, Challenge, and Strategy (3 Columns) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2.5">
                      <Target className="h-4 w-4 text-gray-800" />
                      <h3>Context &amp; Background</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{CASE_STUDY.context}</p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2.5">
                      <ShieldCheck className="h-4 w-4 text-gray-800" />
                      <h3>The Challenge</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{CASE_STUDY.challenge}</p>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-900 mb-2.5">
                      <Cpu className="h-4 w-4 text-gray-800" />
                      <h3>Engineering Strategy</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{CASE_STUDY.strategy}</p>
                  </div>
                </div>

                {/* Steps Taken (Interactive Module Filter + Full Detailed Cards) */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
                    <div>
                      <h3 className="font-pixel text-2xl font-bold text-gray-900">
                        Steps Taken
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Every engineering layer built across orchestration, security, retrieval, CI/CD, and fine-tuning.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedStageId('all')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          selectedStageId === 'all'
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        All 5 Steps
                      </button>
                      {CASE_STUDY.stages.map((stage) => (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => setSelectedStageId(stage.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors ${
                            selectedStageId === stage.id
                              ? 'bg-yellow-300 text-gray-900 border border-yellow-400'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {stage.code.replace('Module ', '').replace('Modules ', '')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {visibleStages.map((stage, idx) => (
                      <div
                        key={stage.id}
                        className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-bold bg-yellow-200/90 border border-yellow-300 text-gray-900 px-2.5 py-0.5 rounded-md">
                              {stage.code}
                            </span>
                            <h4 className="text-base sm:text-lg font-bold text-gray-900">
                              {selectedStageId === 'all' ? `${idx + 1}. ` : ''}
                              {stage.title}
                            </h4>
                          </div>
                          <span className="font-mono text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 px-2.5 py-1 rounded-md">
                            {stage.verification}
                          </span>
                        </div>

                        <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                          {stage.summary}
                        </p>

                        <ul className="space-y-2">
                          {stage.details.map((detail, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-gray-800 leading-relaxed"
                            >
                              <CheckCircle2 className="h-4 w-4 text-gray-900 shrink-0 mt-0.5" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Full Verified Results & Benchmarks Table */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-pixel text-2xl font-bold text-gray-900">
                        Verified Results
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        Measured on a 20-query retrieval benchmark, 60 hand-checked scorer test examples, and Trivy container scans.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-gray-600 bg-gray-100 border border-gray-200 px-3 py-1 rounded-md w-fit">
                      QLoRA: 366 examples · 3 epochs / 69 steps · loss 2.94 → 0.9373 · 81.2% token acc
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-xs">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
                        <tr>
                          <th className="py-3.5 px-4 font-bold">Metric</th>
                          <th className="py-3.5 px-4 font-bold">Before</th>
                          <th className="py-3.5 px-4 font-bold">After</th>
                          <th className="py-3.5 px-4 font-bold">Verification Context</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {CASE_STUDY.benchmarks.map((row) => (
                          <tr key={row.metric} className="hover:bg-gray-50/70 transition-colors">
                            <td className="py-3.5 px-4 font-semibold text-gray-900">{row.metric}</td>
                            <td className="py-3.5 px-4 font-mono text-gray-500 tabular-nums">
                              {row.before}
                            </td>
                            <td className="py-3.5 px-4 font-mono font-bold text-gray-900 tabular-nums">
                              <span className="inline-block rounded bg-yellow-200/80 px-2 py-0.5">
                                {row.after}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-gray-600">{row.context}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Lessons Learned Callout */}
                <div className="rounded-2xl border-2 border-gray-900 bg-yellow-50/80 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-300 border border-gray-900 text-gray-900">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-pixel text-lg font-bold text-gray-900">
                      Lessons Learned
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-gray-800 leading-relaxed">
                      {CASE_STUDY.lessonLearned}
                    </p>
                  </div>
                </div>

                {/* Bottom Collapse Button */}
                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsExpanded(false);
                      const el = document.getElementById('case-study');
                      if (el) {
                        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <ChevronUp className="h-4 w-4" />
                    <span>Show Less</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
