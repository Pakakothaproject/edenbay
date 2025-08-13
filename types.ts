import React from 'react';

export interface NavLink {
  label: string;
  path: string;
}

export interface Service {
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
  title: string;
  description: string;
  image?: string;
}

export interface ProjectFeature {
    icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
    label: string;
    value: string;
}

export interface Project {
  id: string;
  name: string;
  image: string;
  location: string;
  description: string;
  features: ProjectFeature[];
  gallery: string[];
}

export interface Feature {
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactNode;
  title: string;
  description: string;
}

export interface Stat {
    value: number;
    label: string;
}

export interface Testimonial {
    quote: string;
    name: string;
    role: string;
    avatar: string;
}

export interface Career {
    title: string;
    location: string;
    type: 'Full-time' | 'Part-time' | 'Contract';
    description: string;
}