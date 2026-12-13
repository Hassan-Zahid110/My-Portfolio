import ScrollReveal from './ScrollReveal';
import { Highlighter } from './ui/highlighter';

export default function About() {
  return (
    <section
      id="about"
      className="w-full min-h-screen bg-white text-black p-8 sm:p-16 md:p-24 flex items-center justify-center"
    >
      <div className="max-w-4xl text-center">
        <div className="mb-12 flex justify-center">
          <h2 className="text-4xl sm:text-5xl font-bold font-pixel inline-block">
            <Highlighter action="underline" color="#FFD700">
              About Me 
            </Highlighter>
          </h2>
        </div>

        <ScrollReveal
          baseOpacity={0.1}
          enableBlur={true}
          baseRotation={1.2}
          blurStrength={8}
          containerClassName="my-12"
          textClassName="font-sans text-base sm:text-lg md:text-xl text-gray-900"
        >
          I&apos;m Hassan Zahid, a 5th-semester Software Engineering student at FAST-NUCES Islamabad passionate about AI engineering, DevOps, RAG, fine-tuning, and machine learning. I help teams ship and operate dependable software and AI applications through automated pipelines, clean data workflows, and practical DevOps engineering. From interning at Qonkar Technologies to architecting grounded Kubernetes RAGOps platforms and deterministic multi-agent AI systems, I&apos;m known for troubleshooting complex production issues, turning messy data into clear insights, and automating repetitive workflows.
        </ScrollReveal>
      </div>
    </section>
  );
}
