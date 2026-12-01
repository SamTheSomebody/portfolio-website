export type Status = 'completed' | 'progress' | 'hold' | 'cancelled';
export type Link = 'github' | 'live' | 'private';

export type TechCategory = 'frontend' | 'backend' | 'game_engine' | 'languages' | 'misc';

export type Tech =
  | 'svelte'
  | 'pixijs'
  | 'unity'
  | 'react'
  | 'tailwind'
  | 'typescript'
  | 'html'
  | 'css'
  | 'unreal_engine'
  | 'c_plus_plus'
  | 'c_sharp'
  | 'go'
  | 'bubbletea'
  | 'cobra'
  | 'cli'
  | 'aws'
  | 'github_pages'
  | 'cloudflare_workers'
  | 'formspree'
  | 'no_cost'
  | 'firmware'
  | 'pcb_design'
  | 'hardware'
  | 'animation'
  | 'git';

export interface CategorizedTech {
  category: TechCategory;
  techs: Tech[];
}

export type ImageTagConfig = { text: string; icon: string; iconType: 'material' | 'svg' };
