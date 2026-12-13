import { VelocityText } from './ScrollVelocity';
import {
  ActionsLogo,
  ColabLogo,
  CppLogo,
  CssLogo,
  DockerLogo,
  GitLogo,
  HtmlLogo,
  JavascriptLogo,
  KubernetesLogo,
  MysqlLogo,
  N8nLogo,
  PostgreSQLLogo,
  PythonLogo,
  RAGLogo,
  ReactLogo,
  RedisLogo,
  TypescriptLogo,
} from './SkillLogos';
import { Highlighter } from './ui/highlighter';

const skillsRow1 = [
  <PythonLogo key="python" />,
  <KubernetesLogo key="k8s" />,
  <DockerLogo key="docker" />,
  <RAGLogo key="rag" />,
  <ColabLogo key="colab" />,
  <ActionsLogo key="cicd" />,
  <N8nLogo key="n8n" />,
  <RedisLogo key="redis" />,
];

const skillsRow2 = [
  <TypescriptLogo key="ts" />,
  <ReactLogo key="react" />,
  <CppLogo key="cpp" />,
  <PostgreSQLLogo key="postgresql" />,
  <MysqlLogo key="mysql" />,
  <GitLogo key="git" />,
  <JavascriptLogo key="js" />,
  <HtmlLogo key="html" />,
  <CssLogo key="css" />,
];

export default function Skills() {
  return (
    <section id="skills" className="w-full bg-white text-black py-24">
      <div className="container mx-auto text-center px-4">
        <div className="inline-block mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold font-pixel inline-block">
            <Highlighter action="underline" color="#FFD700">
              Tech Stack
            </Highlighter>
          </h2>
        </div>
      </div>

      <div className="relative max-w-screen-lg mx-auto flex flex-col gap-6">
        {/* Left White Fade */}
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-16 z-10"
          style={{
            background:
              'linear-gradient(to right, rgba(255,255,255,0.95) 60%, rgba(255,255,255,0))',
            filter: 'blur(4px)',
          }}
        />
        {/* Right White Fade */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-16 z-10"
          style={{
            background:
              'linear-gradient(to left, rgba(255,255,255,0.95) 60%, rgba(255,255,255,0))',
            filter: 'blur(4px)',
          }}
        />

        <VelocityText baseVelocity={-45} numCopies={4}>
          {skillsRow1.map((logo, index) => (
            <div key={index} className="w-24 h-24 text-gray-700 mx-3 flex items-center justify-center">
              {logo}
            </div>
          ))}
        </VelocityText>

        <VelocityText baseVelocity={45} numCopies={4}>
          {skillsRow2.map((logo, index) => (
            <div key={index} className="w-24 h-24 text-gray-700 mx-3 flex items-center justify-center">
              {logo}
            </div>
          ))}
        </VelocityText>
      </div>
    </section>
  );
}
