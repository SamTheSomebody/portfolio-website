import type { Status, Link, Tech } from './tags';

export interface Project {
  title: string;
  description: string;
  impact: string;
  status: Status;
  techStack: Tech[];
  links: Array<{ url: string; type: Link }>;
  images?: Array<{ src: string; alt: string }>;
}
