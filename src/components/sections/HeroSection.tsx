import { ArrowRight, Bot, BrainCircuit, Cpu, Sparkles, Zap } from 'lucide-react';
import { Badge } from '../common/Badge';
import { ButtonLink } from '../common/ButtonLink';
import { Reveal } from '../common/Reveal';
import { InteractiveParticles } from '../common/InteractiveParticles';

interface HeroSectionProps {
  theme: string;
}

export function HeroSection({ theme }: HeroSectionProps) {
  return (
    <section className="relative isolate overflow-hidden pt-28 sm:pt-32 min-h-[90vh] flex items-center transition-all duration-300">
      {/* Dynamic background gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(32,198,183,0.15)_0,rgba(255,180,59,0.05)_42%,transparent_78%)] pointer-events-none" />
      <div className="absolute left-[-7rem] top-28 h-64 w-64 rounded-full bg-aqua/10 blur-3xl" aria-hidden="true" />
      <div className="absolute right-[-8rem] top-10 h-72 w-72 rounded-full bg-saffron/15 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-1/2 h-40 w-[44rem] -translate-x-1/2 rounded-full bg-violet/5 blur-3xl" aria-hidden="true" />

      {/* Floating Canvas Particles */}
      <InteractiveParticles theme={theme} />

      <div className="container-page relative z-10 grid min-h-[700px] items-center gap-12 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-24 w-full">
        <Reveal className="max-w-3xl">
          <Badge>
            <Sparkles className="mr-2 h-4 w-4 text-coral animate-pulse" aria-hidden="true" />
            Summer cohort starts 15 July 2026
          </Badge>

          <h1 className="mt-7 text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl leading-[1.05] bg-gradient-to-r from-ink via-aqua to-violet bg-clip-text text-transparent">
            AI & Robotics Summer Workshop
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            A 4-week online learning experience where kids aged 8-14 build smart projects, understand robotics logic, and
            discover how automation works through live, mentor-led builds.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#register">
              Enroll Now
              <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#curriculum" variant="secondary">
              Explore Syllabus
            </ButtonLink>
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ['8-14', 'Age group'],
              ['4 weeks', 'Duration'],
              ['₹2,999', 'Fee']
            ].map(([value, label]) => (
              <div key={label} className="glass-card rounded-2xl p-4 flex flex-col justify-center">
                <dt className="text-[10px] font-black uppercase tracking-[0.14em] text-muted">{label}</dt>
                <dd className="mt-1.5 text-xl font-black text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay="md" className="relative mx-auto w-full max-w-xl">
          {/* Orbiting dashed line ring */}
          <div className="absolute inset-4 animate-orbit rounded-full border border-dashed border-aqua/30 pointer-events-none" aria-hidden="true" />
          
          <div className="relative rounded-[2.5rem] border border-[var(--color-border-glass)] bg-[var(--color-bg-glass)] p-5 shadow-soft backdrop-blur-xl transition duration-500 hover:scale-[1.02] hover:-rotate-1">
            <div className="rounded-[1.8rem] bg-[#0b0f1a] text-white p-5 border border-white/5 shadow-inner">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-aqua">Project Lab Preview</p>
                  <h2 className="mt-1 text-2xl font-black tracking-tight">Smart Rover Mission</h2>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-saffron animate-bounce">
                  <Bot className="h-6 w-6" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/5 p-4 border border-white/5 hover:border-aqua/20 transition">
                  <BrainCircuit className="h-6 w-6 text-aqua" aria-hidden="true" />
                  <p className="mt-3 text-xs font-bold text-white/90">AI decision logic</p>
                  <div className="mt-3.5 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-2 w-4/5 rounded-full bg-aqua animate-[shimmer_2s_infinite]" />
                  </div>
                </div>
                <div className="rounded-2xl bg-white/5 p-4 border border-white/5 hover:border-saffron/20 transition">
                  <Cpu className="h-6 w-6 text-saffron" aria-hidden="true" />
                  <p className="mt-3 text-xs font-bold text-white/90">Sensor response</p>
                  <div className="mt-3.5 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-2 w-2/3 rounded-full bg-saffron animate-[shimmer_2s_infinite]" />
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-white/40">Live build class</p>
                    <p className="mt-1 text-sm font-black text-white">Interactive mentor session</p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-coral/20 px-3 py-1 text-xs font-black text-coral">
                    <Zap className="mr-1 h-3.5 w-3.5 fill-current animate-pulse" aria-hidden="true" />
                    Live
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-2xl bg-saffron px-5 py-3 text-xs font-black text-ink shadow-card transition hover:-translate-y-1">
            ⚡ 5 coding builds included
          </div>
        </Reveal>
      </div>
    </section>
  );
}
