import { workshopDetails } from '../../data/workshop';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

export function WorkshopDetailsSection() {
  return (
    <section id="details" className="py-20 sm:py-24 transition-colors duration-300">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Workshop details"
            title="Everything parents need to know, at a glance"
            description="The cohort is intentionally compact, structured, and easy to attend from home."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {workshopDetails.map((detail, index) => {
            const Icon = detail.icon;

            return (
              <Reveal key={detail.label} delay={index > 2 ? 'md' : 'sm'}>
                <article className="group h-full rounded-[2rem] border border-[var(--color-border-card)] bg-gradient-to-br from-[var(--color-bg-card)] to-sky/20 p-5 shadow-card transition duration-300 hover:-translate-y-2 hover:border-aqua/30 hover:shadow-soft">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-[var(--color-bg-page)] transition duration-300 group-hover:rotate-3 group-hover:bg-aqua group-hover:text-ink">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-[10px] font-black uppercase tracking-[0.13em] text-muted">{detail.label}</p>
                  <h3 className="mt-2 text-2xl font-black text-ink">{detail.value}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-muted">{detail.helper}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
