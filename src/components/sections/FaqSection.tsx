import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { faqs } from '../../data/workshop';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-cream/10 py-20 sm:py-24 transition-colors duration-300">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Clear answers before you enroll"
            description="A few practical details parents usually want to confirm before joining the cohort."
          />
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-3xl rounded-[2.5rem] tech-card p-3 shadow-soft">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const contentId = `faq-answer-${index}`;

            return (
              <div key={faq.question} className="border-b border-ink/10 last:border-b-0">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="focus-ring flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-5 text-left transition hover:bg-ink/5"
                >
                  <span className="text-base font-black text-ink sm:text-lg">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 flex-none text-muted transition duration-300 ${isOpen ? 'rotate-180 text-aqua' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={contentId}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-5 text-sm leading-relaxed text-muted sm:text-base">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
