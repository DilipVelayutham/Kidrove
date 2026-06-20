import { learningOutcomes } from '../../data/workshop';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

export function LearningOutcomesSection() {
  return (
    <section id="outcomes" className="relative bg-cream/20 py-20 sm:py-24 transition-colors duration-300">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--color-bg-page)] to-transparent pointer-events-none" aria-hidden="true" />
      
      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            eyebrow="Learning outcomes"
            title="Kids do more than watch. They build, test, and explain."
            description="Every module is designed around visible progress, practical exploration, and confidence-building projects."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {learningOutcomes.map((outcome, index) => {
            const Icon = outcome.icon;

            return (
              <Reveal key={outcome.title} delay={index % 3 === 0 ? 'sm' : 'md'}>
                <article className="group h-full rounded-[2rem] p-6 tech-card transition hover:-translate-y-2 hover:border-aqua/40">
                  <div className="flex items-center justify-between gap-4">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-aqua/10 text-aqua transition duration-300 group-hover:scale-110 group-hover:bg-aqua group-hover:text-white">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <span className="h-2 w-2 rounded-full bg-saffron transition duration-300 group-hover:scale-[2.5]" />
                  </div>
                  <h3 className="mt-6 text-xl font-black text-ink">{outcome.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{outcome.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
