import reactLogo from '../assets/logos/react.png';
import javascriptLogo from '../assets/logos/JS.png';
import typescriptLogo from '../assets/logos/TS.png';
import nodeLogo from '../assets/logos/node.png';
import gitLogo from '../assets/logos/Git.png';
import mysqlLogo from '../assets/logos/MySQL.png';
import dockerLogo from '../assets/logos/docker.png';
import cssLogo from '../assets/logos/css.png';
import htmlLogo from '../assets/logos/html.png';
import postgreLogo from '../assets/logos/postgreSQL.png';

const Logo = ({ src, alt }: { src: string; alt: string }) => (
  <div className="flex flex-col items-center justify-center gap-1.5 w-full h-full">
    <img src={src} alt={alt} className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
    <span className="text-[11px] font-medium text-gray-600">{alt}</span>
  </div>
);

const BadgeLogo = ({
  label,
  short,
  bg,
  fg,
}: {
  label: string;
  short: string;
  bg: string;
  fg: string;
}) => (
  <div className="flex flex-col items-center justify-center gap-1.5 w-full h-full">
    <div
      style={{ backgroundColor: bg, color: fg }}
      className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-mono text-sm font-bold shadow-sm border border-black/5"
    >
      {short}
    </div>
    <span className="text-[11px] font-medium text-gray-600">{label}</span>
  </div>
);

export const ReactLogo = () => <Logo src={reactLogo} alt="React" />;
export const JavascriptLogo = () => <Logo src={javascriptLogo} alt="JavaScript" />;
export const TypescriptLogo = () => <Logo src={typescriptLogo} alt="TypeScript" />;
export const DockerLogo = () => <Logo src={dockerLogo} alt="Docker" />;
export const GitLogo = () => <Logo src={gitLogo} alt="GitHub" />;
export const MysqlLogo = () => <Logo src={mysqlLogo} alt="MySQL" />;
export const PostgreSQLLogo = () => <Logo src={postgreLogo} alt="PostgreSQL" />;
export const CssLogo = () => <Logo src={cssLogo} alt="CSS" />;
export const HtmlLogo = () => <Logo src={htmlLogo} alt="HTML" />;
export const NodeLogo = () => <Logo src={nodeLogo} alt="Node.js" />;

// Hassan Zahid's specialized AI, DevOps, and Systems tools
export const PythonLogo = () => (
  <BadgeLogo label="Python" short="Py" bg="#3776AB" fg="#FFD43B" />
);
export const KubernetesLogo = () => (
  <BadgeLogo label="Kubernetes" short="K8s" bg="#326CE5" fg="#FFFFFF" />
);
export const CppLogo = () => (
  <BadgeLogo label="C++" short="C++" bg="#00599C" fg="#FFFFFF" />
);
export const RedisLogo = () => (
  <BadgeLogo label="Redis" short="RDS" bg="#DC382D" fg="#FFFFFF" />
);
export const N8nLogo = () => (
  <BadgeLogo label="n8n" short="n8n" bg="#EA4B71" fg="#FFFFFF" />
);
export const RAGLogo = () => (
  <BadgeLogo label="RAG & LLMs" short="RAG" bg="#111827" fg="#FFD700" />
);
export const ActionsLogo = () => (
  <BadgeLogo label="CI/CD" short="CI" bg="#2088FF" fg="#FFFFFF" />
);
export const ColabLogo = () => (
  <BadgeLogo label="Colab / QLoRA" short="ML" bg="#F9AB00" fg="#111827" />
);
