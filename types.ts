
// Fix: Added React import to resolve the missing namespace 'React' used in types
import React from 'react';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  tags?: string[];
}

export interface ImpactStatProps {
  label: string;
  value: string;
  description: string;
}

export interface NavLinkProps {
  href: string;
  label: string;
  onClick?: () => void;
}

export enum ProjectStatus {
  COMPLETED = 'Completed',
  ONGOING = 'Ongoing',
  UPCOMING = 'Upcoming'
}

export interface Project {
  name: string;
  url: string;
  description: string;
  status: ProjectStatus;
}