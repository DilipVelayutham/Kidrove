import { Loader2, Mail, Phone, UserRound, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { submitEnquiry } from '../../services/enquiryApi';
import type { EnquiryFormValues } from '../../types/workshop';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { Toast } from '../common/Toast';

const inputBase =
  'focus-ring w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 pl-11 text-white shadow-sm transition placeholder:text-white/30 hover:border-aqua/50 focus:border-aqua focus:bg-white/10';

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
    <section id="register" className="relative bg-[#0b101c] py-20 text-white sm:py-24 overflow-hidden border-t border-white/5">
      {/* Background glowing orbs */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(32,198,183,0.18),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,180,59,0.15),transparent_35%)] pointer-events-none" />
      
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Registration"
            title="Reserve a seat for the summer cohort"
            description="Share your details and our admissions team will help you complete enrollment for the AI & Robotics Summer Workshop."
          />
          <div className="mt-8 grid gap-4 grid-cols-3 lg:max-w-xl">
            {[
              ['Mode', 'Online'],
              ['Fee', '₹2,999'],
              ['Starts', '15 July']
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                <p className="text-[10px] font-black uppercase tracking-[0.14em] text-white/50">{label}</p>
                <p className="mt-1.5 text-base sm:text-lg font-black text-white">{value}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay="md">
          <form
            onSubmit={handleSubmit(onSubmit, () => setServerError('Please fix the highlighted fields.'))}
            className="rounded-[2.5rem] border border-white/10 bg-white/5 p-6 text-white shadow-soft sm:p-8 backdrop-blur"
            noValidate
          >
            <div className="mb-7">
              <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-[0.16em] text-aqua">
                <Sparkles className="h-3 w-3" />
                Enroll now
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-black text-white">Parent enquiry form</h2>
              <p className="mt-2 text-sm leading-6 text-white/60">Only three details. No long forms, promise.</p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs font-bold uppercase tracking-wider text-white/80">
                  Parent or Learner Name
                </label>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter full name"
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
                {errors.name && <p className="mt-2 text-xs font-semibold text-coral">{errors.name.message}</p>}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-xs font-bold uppercase tracking-wider text-white/80">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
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
                {errors.email && <p className="mt-2 text-xs font-semibold text-coral">{errors.email.message}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-xs font-bold uppercase tracking-wider text-white/80">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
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
                {errors.phone && <p className="mt-2 text-xs font-semibold text-coral">{errors.phone.message}</p>}
              </div>
            </div>

            {serverError && <p className="mt-5 rounded-2xl bg-coral/10 px-4 py-3 text-xs font-bold text-coral border border-coral/20">{serverError}</p>}
            {isSubmitSuccessful && !serverError && (
              <p className="mt-5 rounded-2xl bg-aqua/10 px-4 py-3 text-xs font-bold text-aqua border border-aqua/20">
                Enquiry sent. We will contact you shortly.
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="focus-ring mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-aqua text-ink font-black shadow-card transition-all hover:-translate-y-0.5 hover:bg-saffron disabled:cursor-not-allowed disabled:opacity-70"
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
