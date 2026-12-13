import type { ProjectItem } from '../data/portfolioData';

interface ThumbnailProps {
  projectId: ProjectItem['id'];
}

export function ProjectThumbnail({ projectId }: ThumbnailProps) {
  if (projectId === 'idea-generator') {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#050C09] border border-[rgba(244,243,238,0.08)] p-4 sm:p-5 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#A6A49C]">
          <span>M1–M14 Pipeline</span>
          <span className="text-[#00E5A0] tabular-nums">Recall@5: 0.81</span>
        </div>

        {/* Pipeline Architecture SVG */}
        <svg
          viewBox="0 0 420 150"
          className="w-full h-auto my-1"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Connection lines */}
          <path
            d="M96 52 H128 M224 52 H256 M318 52 H346"
            stroke="#3A3E4A"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path d="M176 80 V106 H256" stroke="#00E5A0" strokeOpacity="0.45" strokeWidth="1.5" />

          {/* Node 1: Hybrid RAG */}
          <rect
            x="10"
            y="24"
            width="86"
            height="56"
            rx="8"
            fill="#14171E"
            stroke="rgba(244,243,238,0.14)"
          />
          <text x="20" y="45" fill="#A6A49C" fontSize="9" fontFamily="JetBrains Mono, monospace">
            M6 Hybrid RAG
          </text>
          <text x="20" y="64" fill="#F4F3EE" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            1,727 Cards
          </text>

          {/* Node 2: QLoRA Scorer */}
          <rect
            x="128"
            y="24"
            width="96"
            height="56"
            rx="8"
            fill="#14171E"
            stroke="rgba(0,229,160,0.45)"
          />
          <text x="138" y="45" fill="#00E5A0" fontSize="9" fontFamily="JetBrains Mono, monospace">
            M10t QLoRA
          </text>
          <text x="138" y="64" fill="#F4F3EE" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Qwen2.5-3B
          </text>

          {/* Node 3: Deterministic Gate */}
          <rect
            x="256"
            y="24"
            width="154"
            height="56"
            rx="8"
            fill="#171A20"
            stroke="rgba(244,243,238,0.22)"
          />
          <text x="268" y="45" fill="#A6A49C" fontSize="9" fontFamily="JetBrains Mono, monospace">
            M11 Pure-Code Gate
          </text>
          <text x="268" y="64" fill="#00E5A0" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            GO · PIVOT · NO-GO
          </text>

          {/* Bottom Governance Bar */}
          <rect
            x="256"
            y="94"
            width="154"
            height="36"
            rx="7"
            fill="#111317"
            stroke="rgba(244,243,238,0.1)"
          />
          <text x="268" y="116" fill="#A6A49C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            M5 SSRF Guard + 0 CVEs
          </text>

          {/* MAE spark indicator */}
          <rect
            x="10"
            y="96"
            width="138"
            height="34"
            rx="7"
            fill="#111317"
            stroke="rgba(244,243,238,0.08)"
          />
          <text x="20" y="116" fill="#F4F3EE" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            MAE: 33.59 → 1.01
          </text>
        </svg>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#78766E] tabular-nums">
          <span>100% Valid JSON</span>
          <span>~$0.0074 / run</span>
        </div>
      </div>
    );
  }

  if (projectId === 'rahbar') {
    return (
      <div
        aria-hidden="true"
        className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#050C09] border border-[rgba(244,243,238,0.08)] p-4 sm:p-5 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[#A6A49C]">
          <span>Kubernetes RAGOps</span>
          <span className="text-[#00E5A0] tabular-nums">166 / 166 Passed</span>
        </div>

        <svg
          viewBox="0 0 420 150"
          className="w-full h-auto my-1"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Cluster Boundary */}
          <rect
            x="8"
            y="10"
            width="404"
            height="130"
            rx="10"
            stroke="rgba(244,243,238,0.14)"
            strokeDasharray="4 4"
            fill="#101218"
          />
          <text x="20" y="28" fill="#78766E" fontSize="9" fontFamily="JetBrains Mono, monospace">
            kind cluster · default-deny NetworkPolicy
          </text>

          {/* Left: Ingestion CronJob */}
          <rect
            x="22"
            y="42"
            width="116"
            height="82"
            rx="8"
            fill="#151820"
            stroke="rgba(244,243,238,0.14)"
          />
          <text x="32" y="61" fill="#A6A49C" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Batch CronJob
          </text>
          <text x="32" y="80" fill="#F4F3EE" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            OCR + 4-Check
          </text>
          <text x="32" y="96" fill="#A6A49C" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Quarantine &amp; Index
          </text>
          <text x="32" y="114" fill="#00E5A0" fontSize="9" fontFamily="JetBrains Mono, monospace">
            ChromaDB + Redis
          </text>

          {/* Arrow */}
          <path d="M138 83 H164" stroke="#00E5A0" strokeOpacity="0.65" strokeWidth="1.5" />

          {/* Center: Read-Only API Pod */}
          <rect
            x="164"
            y="42"
            width="114"
            height="82"
            rx="8"
            fill="#151820"
            stroke="rgba(0,229,160,0.45)"
          />
          <text x="174" y="61" fill="#00E5A0" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Read-Only API
          </text>
          <text x="174" y="80" fill="#F4F3EE" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Non-Root Pod
          </text>
          <text x="174" y="96" fill="#A6A49C" fontSize="9" fontFamily="JetBrains Mono, monospace">
            readOnlyRootFS
          </text>
          <text x="174" y="112" fill="#A6A49C" fontSize="9" fontFamily="JetBrains Mono, monospace">
            drop: [ALL]
          </text>

          {/* Arrow */}
          <path d="M278 83 H300" stroke="#3A3E4A" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Right: 3-Level Eval */}
          <rect
            x="300"
            y="42"
            width="98"
            height="82"
            rx="8"
            fill="#171A20"
            stroke="rgba(244,243,238,0.18)"
          />
          <text x="310" y="61" fill="#A6A49C" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Eval Gate
          </text>
          <text x="310" y="84" fill="#00E5A0" fontSize="15" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            92.86%
          </text>
          <text x="310" y="102" fill="#F4F3EE" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
            Recall@5 ≥ 90%
          </text>
          <text x="310" y="115" fill="#A6A49C" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            100% Citations
          </text>
        </svg>

        <div className="flex items-center justify-between text-[11px] font-mono text-[#78766E] tabular-nums">
          <span>SHA-Tagged CD (ac9fe5d)</span>
          <span>100% Abstention</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#050C09] border border-[rgba(244,243,238,0.08)] p-4 sm:p-5 flex flex-col justify-between"
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-[#A6A49C]">
        <span>Error Level Analysis (ELA)</span>
        <span className="text-[#00E5A0] tabular-nums">CASIA v1 &amp; v2</span>
      </div>

      <svg
        viewBox="0 0 420 150"
        className="w-full h-auto my-1"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left panel: Input frame */}
        <rect
          x="10"
          y="16"
          width="126"
          height="116"
          rx="8"
          fill="#14171E"
          stroke="rgba(244,243,238,0.14)"
        />
        <text x="20" y="34" fill="#A6A49C" fontSize="9" fontFamily="JetBrains Mono, monospace">
          01 Input Frame
        </text>
        {/* Subtle geometric photo grid */}
        <rect x="20" y="44" width="106" height="62" rx="4" fill="#1B1F29" />
        <path d="M20 90 L52 64 L78 82 L100 66 L126 90 V106 H20 Z" fill="#272C3A" />
        <circle cx="96" cy="58" r="7" fill="#3A4052" />
        <text x="20" y="122" fill="#78766E" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          JPG / JPEG / PNG
        </text>

        {/* Center panel: ELA residual map */}
        <rect
          x="150"
          y="16"
          width="126"
          height="116"
          rx="8"
          fill="#14171E"
          stroke="rgba(0,229,160,0.45)"
        />
        <text x="160" y="34" fill="#00E5A0" fontSize="9" fontFamily="JetBrains Mono, monospace">
          02 ELA Residual
        </text>
        <rect x="160" y="44" width="106" height="62" rx="4" fill="#0C0D11" />
        {/* Residual grid lines */}
        <path
          d="M160 64 H266 M160 84 H266 M195 44 V106 M230 44 V106"
          stroke="rgba(244,243,238,0.08)"
          strokeWidth="1"
        />
        {/* Detected splice region */}
        <rect
          x="212"
          y="54"
          width="38"
          height="32"
          rx="3"
          fill="rgba(0,229,160,0.22)"
          stroke="#00E5A0"
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
        <text x="160" y="122" fill="#A6A49C" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          Compression Delta
        </text>

        {/* Right panel: Model Output */}
        <rect
          x="290"
          y="16"
          width="120"
          height="116"
          rx="8"
          fill="#171A20"
          stroke="rgba(244,243,238,0.16)"
        />
        <text x="300" y="34" fill="#A6A49C" fontSize="9" fontFamily="JetBrains Mono, monospace">
          03 Assessment
        </text>
        <text x="300" y="58" fill="#F4F3EE" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Custom CNN
        </text>
        <text x="300" y="74" fill="#A6A49C" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
          + MobileNetV2
        </text>
        {/* Confidence bar */}
        <rect x="300" y="88" width="100" height="6" rx="3" fill="#252934" />
        <rect x="300" y="88" width="84" height="6" rx="3" fill="#F2B705" />
        <text x="300" y="114" fill="#F2B705" fontSize="9" fontFamily="JetBrains Mono, monospace">
          Report Export Ready
        </text>
      </svg>

      <div className="flex items-center justify-between text-[11px] font-mono text-[#78766E]">
        <span>Authentic vs. Manipulated</span>
        <span>Visual Forensic Report</span>
      </div>
    </div>
  );
}
