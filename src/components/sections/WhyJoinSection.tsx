import { CheckCircle2 } from 'lucide-react';
import { workshopBenefits } from '../../data/workshop';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

export function WhyJoinSection() {
  return (
    <section className="py-20 sm:py-24 transition-colors duration-300">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Why join"
            title="A premium workshop built for curious young makers"
            description="The experience combines structure parents can trust with the playful experimentation kids need to stay excited."
          />

          {/* Color-flipping promise card for high contrast */}
          <div className="mt-8 rounded-[2rem] bg-ink p-6 text-[var(--color-bg-page)] shadow-soft border border-aqua/15">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-aqua">Cohort promise</p>
            <p className="mt-3.5 text-xl sm:text-2xl font-black leading-snug">Your child finishes with real project confidence, not just theory.</p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {workshopBenefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <Reveal key={benefit.title} delay={index % 2 === 0 ? 'sm' : 'md'}>
                <article className="glass-card h-full rounded-[2rem] p-5 transition duration-300 hover:-translate-y-1 hover:border-aqua/30">
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 flex-none place-items-center rounded-2xl bg-saffron/20 text-saffron">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-black text-ink">{benefit.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.description}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
          <Reveal delay="lg" className="sm:col-span-2">
            <div className="rounded-[1.8rem] border border-aqua/20 bg-aqua/10 p-5">
              <div className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-aqua" aria-hidden="true" />
                <p className="text-sm font-semibold leading-relaxed text-ink">
                  Designed for online attention spans with short explanations, interactive tasks, and live project guidance.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
