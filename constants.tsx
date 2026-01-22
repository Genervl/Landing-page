
import React from 'react';
import { Project, ProjectStatus } from './types';

export const PROVEN_PROJECTS: Project[] = [
  { name: 'societallens.org', url: 'https://societallens.org', description: 'Social impact platform', status: ProjectStatus.COMPLETED },
  { name: 'harvestedgeadvisory.com', url: 'https://harvestedgeadvisory.com', description: 'Agricultural advisory portal', status: ProjectStatus.COMPLETED },
  { name: 'nurtureinnovationcapital.com', url: 'https://nurtureinnovationcapital.com', description: 'Innovation funding platform', status: ProjectStatus.COMPLETED },
  { name: 'aredco.com.ng', url: 'https://aredco.com.ng', description: 'Regional development site', status: ProjectStatus.COMPLETED },
];

export const SDG_GOALS = [
  { id: 4, title: 'Quality Education', desc: 'Providing accessible, practical digital education and lifelong learning opportunities.' },
  { id: 8, title: 'Decent Work & Economic Growth', desc: 'Equipping youth with employable skills and entrepreneurship pathways.' },
  { id: 9, title: 'Industry, Innovation & Infrastructure', desc: 'Building digital platforms and promoting technology adoption.' },
  { id: 10, title: 'Reduced Inequalities', desc: 'Expanding access to digital opportunities for underserved communities.' },
  { id: 17, title: 'Partnerships for the Goals', desc: 'Collaborating with institutions, governments, and development partners.' },
];
