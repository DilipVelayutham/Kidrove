import type { LucideIcon } from 'lucide-react';

export interface WorkshopDetail {
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
}

export interface FeatureCard {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface EnquiryFormValues {
  name: string;
  email: string;
  phone: string;
}

export interface EnquiryApiResponse {
  success: boolean;
  message: string;
}
