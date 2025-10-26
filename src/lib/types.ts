import type React from 'react';

export type Service = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
};

export type Nurse = {
  id: string;
  name: string;
  avatar: string; // url to image
  specialization: string;
  experience: number;
  rating: number;
};

export type Testimonial = {
  quote: string;
  name: string;
  avatar: string; // url to image
  title: string;
};
