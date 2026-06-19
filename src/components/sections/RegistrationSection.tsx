import { Loader2, Mail, Phone, UserRound } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { submitEnquiry } from '../../services/enquiryApi';
import type { EnquiryFormValues } from '../../types/workshop';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { Toast } from '../common/Toast';

const inputBase =
  'focus-ring w-full rounded-2xl border border-ink/10 bg-white px-4 py-3.5 pl-11 text-ink shadow-sm transition placeholder:text-muted/60 hover:border-aqua/50';

export function RegistrationSection() {
  const [toastMessage, setToastMessage] = useState('');
  const [serverError, setServerError] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful }
  } = useForm<EnquiryFormValues>({
    defaultValues: {
      name: '',
      email: '',
      phone: ''
    },
    mode: 'onTouched'
  });

  const onSubmit = async (values: EnquiryFormValues) => {
    setServerError('');
    try {
      const response = await submitEnquiry(values);
      setToastMessage(response.message);
      reset();
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Unable to submit enquiry. Please try again.');
    }
  };

  return (
    <section id="register" className="relative bg-ink py-20 text-white sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(32,198,183,0.25),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(255,180,59,0.22),transparent_32%)]" />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Registration"
            title="Reserve a seat for the summer cohort"
            description="Share your details and our admissions team will help you complete enrollment for the AI & Robotics Summer Workshop."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:max-w-xl">
            {[
              ['Mode', 'Online'],
              ['Fee', '₹2,999'],
              ['Starts', '15 July']
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-white/55">{label}</p>
                <p className="mt-1 text-lg font-black">{value}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay="md">
          <form
            onSubmit={handleSubmit(onSubmit, () => setServerError('Please fix the highlighted fields.'))}
            className="rounded-[2rem] border border-white/15 bg-white p-5 text-ink shadow-soft sm:p-8"
            noValidate
          >
            <div className="mb-7">
              <p className="text-sm font-black uppercase tracking-[0.16em] text-aqua">Enroll now</p>
              <h2 className="mt-2 text-3xl font-black">Parent enquiry form</h2>
              <p className="mt-2 text-sm leading-6 text-muted">Only three details. No long forms, promise.</p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-bold">
                  Name
                </label>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
                  <input
                    id="name"
                    type="text"
                    placeholder="Parent or learner name"
                    aria-invalid={Boolean(errors.name)}
                    className={inputBase}
                    {...register('name', {
                      required: 'Name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' },
                      pattern: {
                        value: /^[A-Za-z\s.'-]+$/,
                        message: 'Please enter a valid name'
                      }
                    })}
                  />
                </div>
                {errors.name && <p className="mt-2 text-sm font-semibold text-coral">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-bold">
                  Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={inputBase}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Please enter a valid email address'
                      }
                    })}
                  />
                </div>
                {errors.email && <p className="mt-2 text-sm font-semibold text-coral">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-bold">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
                  <input
                    id="phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.phone)}
                    className={inputBase}
                    {...register('phone', {
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: 'Please enter a valid 10-digit Indian mobile number'
                      }
                    })}
                  />
                </div>
                {errors.phone && <p className="mt-2 text-sm font-semibold text-coral">{errors.phone.message}</p>}
              </div>
            </div>

            {serverError && <p className="mt-5 rounded-2xl bg-coral/10 px-4 py-3 text-sm font-bold text-coral">{serverError}</p>}
            {isSubmitSuccessful && !serverError && (
              <p className="mt-5 rounded-2xl bg-aqua/10 px-4 py-3 text-sm font-bold text-ink">
                Enquiry sent. We will contact you shortly.
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="focus-ring mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-black text-white shadow-card transition hover:-translate-y-1 hover:bg-[#182d45] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Submitting
                </>
              ) : (
                'Submit Enquiry'
              )}
            </button>
          </form>
        </Reveal>
      </div>

      {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage('')} />}
    </section>
  );
}
