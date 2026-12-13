import { Component, Suspense, lazy, useCallback, useState, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import RotatingText from './RotatingText';
import { WordRotate } from './ui/word-rotate';
import { PROFILE } from '../data/portfolioData';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineObjectLike {
  name?: string;
  uuid?: string;
  visible: boolean;
}

interface SplineAppLike {
  findObjectByName?: (name: string) => SplineObjectLike | undefined;
  findObjectById?: (id: string) => SplineObjectLike | undefined;
  getAllObjects?: () => SplineObjectLike[];
  removeObject?: (target: string | SplineObjectLike) => boolean;
  setBackgroundColor?: (color: string) => void;
}

class SplineErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          aria-hidden="true"
          className="h-full w-full bg-transparent"
        />
      );
    }
    return this.props.children;
  }
}

export default function Hero() {
  const [splineReady, setSplineReady] = useState(false);

  const roles = [
    'Hassan Zahid',
    'AI & RAGOps Engineer',
    'DevOps Engineer',
    'Software Engineer',
  ];
  const greetings = ['Hello', 'Hola', 'Ciao', 'سلام'];

  const handleSplineLoad = useCallback((splineApp: unknown) => {
    const app = splineApp as SplineAppLike;

    try {
      // Hide the original extruded background word ("logo" group and Shape 0..6)
      const logoByName = app.findObjectByName?.('logo');
      if (logoByName) {
        logoByName.visible = false;
      }

      const logoById = app.findObjectById?.('7ffe1ee3-96a9-41c8-8f7c-914ccebe69e3');
      if (logoById) {
        logoById.visible = false;
      }

      for (let i = 0; i <= 6; i += 1) {
        const shape = app.findObjectByName?.(`Shape ${i}`);
        if (shape) {
          shape.visible = false;
        }
      }

      const allObjects = app.getAllObjects?.() ?? [];
      for (const obj of allObjects) {
        const objName = obj.name ?? '';
        if (objName.toLowerCase() === 'logo' || /^Shape\s*\d+$/i.test(objName)) {
          obj.visible = false;
        }
      }

      try {
        app.removeObject?.('logo');
      } catch {
        // Visibility toggle above already guarantees the original letters are hidden
      }

      // Make Spline canvas background transparent so the "HASSAN" backdrop renders directly behind the 3D robot
      app.setBackgroundColor?.('rgba(0, 0, 0, 0)');
    } catch {
      // Fail safely while keeping robot interactive
    }

    requestAnimationFrame(() => {
      setSplineReady(true);
    });
  }, []);

  return (
    <section
      id="top"
      className="relative w-full h-screen overflow-hidden bg-[radial-gradient(ellipse_at_50%_42%,#24262e_0%,#14161c_55%,#090a0f_100%)]"
    >
      {/* 0. Studio Backdrop Layer behind the 3D Robot featuring "HASSAN" */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        {/* Subtle studio spotlight behind the robot */}
        <div className="absolute h-[520px] w-[520px] rounded-full bg-white/[0.06] blur-[110px]" />

        {/* Large dimensional "HASSAN" wordmark positioned directly behind the robot */}
        <span
          className="font-sans font-extrabold uppercase tracking-[0.14em] leading-none text-[clamp(4.75rem,18vw,17.5rem)] text-transparent bg-clip-text bg-gradient-to-b from-white/35 via-white/18 to-white/5 drop-shadow-[0_12px_36px_rgba(0,0,0,0.65)] -translate-y-[6%]"
        >
          HASSAN
        </span>
      </div>

      {/* 1. Interactive 3D Spline Robot (transparent background so it sits in front of HASSAN) */}
      <div
        className={`absolute inset-0 z-10 w-full h-full transition-opacity duration-500 ${
          splineReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <SplineErrorBoundary>
          <Suspense
            fallback={<div className="h-full w-full bg-transparent" />}
          >
            <Spline
              scene="/scene.splinecode"
              onLoad={handleSplineLoad}
              aria-label="Interactive 3D Robot"
            />
          </Suspense>
        </SplineErrorBoundary>
      </div>

      {/* 2. Centered Overlay Content */}
      <div className="relative z-20 flex items-center justify-center w-full h-full p-8 text-center bg-black/15 pointer-events-none sm:p-16 md:p-24">
        <div className="max-w-xl pointer-events-auto">
          <div className="font-pixel flex flex-wrap items-center justify-center gap-x-3 text-4xl font-bold tracking-wide text-white sm:text-5xl md:text-7xl lg:text-8xl [text-shadow:_0_4px_12px_rgb(0_0_0_/_55%)]">
            <WordRotate words={greetings} className="font-pixel" />
            <span>{", I'm"}</span>
          </div>

          {/* Rotating Text for Hassan's Identity & Roles */}
          <div className="flex justify-center mt-4">
            <RotatingText
              texts={roles}
              mainClassName="text-lg font-medium text-white/95 md:text-xl lg:text-2xl [text-shadow:_0_2px_6px_rgb(0_0_0_/_55%)]"
              splitLevelClassName="overflow-hidden"
              staggerDuration={0.05}
              staggerFrom="last"
            />
          </div>

          <p className="mt-4 mx-auto max-w-lg text-sm sm:text-base text-white/85 [text-shadow:_0_2px_6px_rgb(0_0_0_/_60%)]">
            {PROFILE.positioning}
          </p>

          {/* Call-to-action buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                window.setTimeout(() => {
                  const el = document.getElementById('projects');
                  if (el) {
                    el.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                      inline: 'nearest',
                    });
                  }
                }, 80);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-black transition-all duration-300 bg-white rounded-lg shadow-lg pointer-events-auto hover:bg-gray-200 hover:scale-105"
            >
              View My Work
              <ArrowRight size={20} />
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white transition-all duration-300 bg-black/30 border border-white rounded-lg shadow-lg pointer-events-auto hover:bg-white hover:text-black hover:scale-105"
            >
              View Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
