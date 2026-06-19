import {
  Award,
  Bot,
  BrainCircuit,
  CalendarDays,
  Cpu,
  GraduationCap,
  IndianRupee,
  Laptop,
  Lightbulb,
  Rocket,
  Sparkles,
  Timer,
  Users,
  Video
} from 'lucide-react';
import type { FaqItem, FeatureCard, WorkshopDetail } from '../types/workshop';

export const workshopDetails: WorkshopDetail[] = [
  {
    label: 'Age Group',
    value: '8-14 Years',
    helper: 'Beginner-friendly batches',
    icon: Users
  },
  {
    label: 'Duration',
    value: '4 Weeks',
    helper: 'Structured weekly modules',
    icon: Timer
  },
  {
    label: 'Mode',
    value: 'Online',
    helper: 'Live interactive sessions',
    icon: Laptop
  },
  {
    label: 'Fee',
    value: '₹2,999',
    helper: 'Includes projects and certificate',
    icon: IndianRupee
  },
  {
    label: 'Start Date',
    value: '15 July 2026',
    helper: 'Limited summer cohort',
    icon: CalendarDays
  }
];

export const learningOutcomes: FeatureCard[] = [
  {
    title: 'Build AI-powered projects',
    description: 'Create playful projects that show how machines can recognize patterns and make smart decisions.',
    icon: BrainCircuit
  },
  {
    title: 'Learn robotics fundamentals',
    description: 'Understand motors, movement, commands, and how robots respond to real-world inputs.',
    icon: Bot
  },
  {
    title: 'Understand sensors and automation',
    description: 'Explore how sensors collect signals and how automation turns those signals into action.',
    icon: Cpu
  },
  {
    title: 'Develop logical thinking',
    description: 'Practice sequencing, problem solving, debugging, and decision-making through guided challenges.',
    icon: Lightbulb
  },
  {
    title: 'Create hands-on mini projects',
    description: 'Finish the workshop with portfolio-worthy mini projects kids can explain with confidence.',
    icon: Rocket
  }
];

export const workshopBenefits: FeatureCard[] = [
  {
    title: 'Live mentor guidance',
    description: 'Friendly mentors help learners ask better questions and stay engaged in every session.',
    icon: Video
  },
  {
    title: 'Hands-on learning',
    description: 'Each concept is paired with an activity, project, or guided build instead of passive watching.',
    icon: Sparkles
  },
  {
    title: 'Industry-inspired curriculum',
    description: 'Lessons are modeled around real AI and robotics ideas, simplified for young creators.',
    icon: GraduationCap
  },
  {
    title: 'Certificate of completion',
    description: 'Learners receive a completion certificate to celebrate their summer achievement.',
    icon: Award
  },
  {
    title: 'Interactive activities',
    description: 'Quizzes, demos, and peer sharing keep the online format lively and child-friendly.',
    icon: Users
  }
];

export const faqs: FaqItem[] = [
  {
    question: 'Do I need prior coding experience?',
    answer:
      'No. The workshop is designed for beginners aged 8-14. Mentors introduce each idea step by step with simple activities.'
  },
  {
    question: 'Will classes be recorded?',
    answer:
      'Yes. Session recordings and recap notes are shared so learners can revisit concepts and catch up when needed.'
  },
  {
    question: 'What device is required?',
    answer:
      'A laptop or desktop with a stable internet connection is recommended. A tablet can work for viewing, but project work is easier on a computer.'
  },
  {
    question: 'Will my child receive a certificate?',
    answer:
      'Yes. Learners who complete the workshop activities receive a certificate of completion at the end of the cohort.'
  }
];
