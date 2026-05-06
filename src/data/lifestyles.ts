import { LifestyleOption } from '@/lib/types';

export const lifestyles: LifestyleOption[] = [
  {
    id: 'tech',
    label: 'Tech Enthusiast',
    description:
      'I am a technology enthusiast who works or closely follows the latest developments in frontier technology',
    theme: 'professional', // futurist theme deferred; fallback to professional
  },
  {
    id: 'executive',
    label: 'Executive',
    description:
      'For most of my days, as an executive managing a key business line/function in a big corporation',
    theme: 'professional',
  },
  {
    id: 'family',
    label: 'Family-focused',
    description:
      "I don't have a 9-5 job to attend to, but I focus more on taking care of my family",
    theme: 'warm',
  },
];
