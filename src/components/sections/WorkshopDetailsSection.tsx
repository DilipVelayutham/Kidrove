import { workshopDetails } from '../../data/workshop';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

export function WorkshopDetailsSection() {
  return (
    <section id="details" className="bg-white py-20 sm:py-24">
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
                <article className="group h-full rounded-3xl border border-sky bg-gradient-to-br from-white to-sky/60 p-5 shadow-card transition duration-300 hover:-translate-y-2 hover:shadow-soft">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white transition group-hover:rotate-3 group-hover:bg-aqua">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-sm font-bold uppercase tracking-[0.13em] text-muted">{detail.label}</p>
                  <h3 className="mt-2 text-2xl font-black text-ink">{detail.value}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted">{detail.helper}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
