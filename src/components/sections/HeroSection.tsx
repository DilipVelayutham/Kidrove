import { ArrowRight, Bot, BrainCircuit, Cpu, Sparkles, Zap } from 'lucide-react';
import { Badge } from '../common/Badge';
import { ButtonLink } from '../common/ButtonLink';
import { Reveal } from '../common/Reveal';

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(circle_at_top_left,#e5fbff_0,#fff8ee_42%,#f7fbff_78%)] pt-28 sm:pt-32">
      <div className="absolute left-[-7rem] top-28 h-64 w-64 rounded-full bg-aqua/20 blur-3xl" aria-hidden="true" />
      <div className="absolute right-[-8rem] top-10 h-72 w-72 rounded-full bg-saffron/25 blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-0 left-1/2 h-40 w-[44rem] -translate-x-1/2 rounded-full bg-violet/10 blur-3xl" aria-hidden="true" />

      <div className="container-page grid min-h-[760px] items-center gap-12 pb-20 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:pb-24">
        <Reveal className="max-w-3xl">
          <Badge>
            <Sparkles className="mr-2 h-4 w-4 text-coral" aria-hidden="true" />
            Summer cohort starts 15 July 2026
          </Badge>

          <h1 className="mt-7 text-4xl font-black tracking-tight text-ink sm:text-6xl lg:text-7xl">
            AI & Robotics Summer Workshop
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
            A 4-week online learning experience where kids aged 8-14 build smart projects, understand robotics, and
            discover how automation works through live, mentor-led sessions.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#register">
              Enroll Now
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#outcomes" variant="secondary">
              Explore Outcomes
            </ButtonLink>
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ['8-14', 'Age group'],
              ['4 weeks', 'Duration'],
              ['₹2,999', 'Fee']
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-card backdrop-blur">
                <dt className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{label}</dt>
                <dd className="mt-1 text-xl font-black text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay="md" className="relative mx-auto w-full max-w-xl">
          <div className="absolute inset-8 animate-orbit rounded-full border border-dashed border-aqua/40" aria-hidden="true" />
          <div className="relative rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-soft backdrop-blur-xl">
            <div className="rounded-[1.5rem] bg-ink p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-aqua">Project Lab</p>
                  <h2 className="mt-2 text-2xl font-black">Smart Rover Mission</h2>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <Bot className="h-6 w-6 text-saffron" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-4">
                  <BrainCircuit className="h-7 w-7 text-aqua" aria-hidden="true" />
                  <p className="mt-4 text-sm font-bold">AI decision logic</p>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div className="h-2 w-4/5 rounded-full bg-aqua" />
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <Cpu className="h-7 w-7 text-saffron" aria-hidden="true" />
                  <p className="mt-4 text-sm font-bold">Sensor response</p>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div className="h-2 w-2/3 rounded-full bg-saffron" />
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white p-4 text-ink">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-muted">Live class</p>
                    <p className="mt-1 font-black">Mentor-led build session</p>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-coral/10 px-3 py-1 text-sm font-black text-coral">
                    <Zap className="mr-1 h-4 w-4" aria-hidden="true" />
                    Live
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-saffron px-5 py-4 text-sm font-black text-ink shadow-card sm:block">
            5 mini projects included
          </div>
        </Reveal>
      </div>
    </section>
  );
}
