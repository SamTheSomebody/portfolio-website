import type { Tech, TechCategory, CategorizedTech } from './tags';

export const techCategories: CategorizedTech[] = [
  {
    category: 'frontend',
    techs: ['svelte', 'react', 'tailwind', 'html', 'css'],
  },
  {
    category: 'backend',
    techs: ['aws', 'github_pages', 'cloudflare_workers', 'formspree', 'bubbletea', 'cobra'],
  },
  {
    category: 'game_engine',
    techs: ['pixijs', 'unity', 'unreal_engine'],
  },
  {
    category: 'languages',
    techs: ['typescript', 'go', 'c_sharp', 'c_plus_plus'],
  },
  {
    category: 'misc',
    techs: ['cli', 'no_cost', 'animation', 'firmware', 'pcb_design', 'hardware', 'git'],
  },
];

export const getTechCategory = (tech: Tech): TechCategory => {
  for (const category of techCategories) {
    if (category.techs.includes(tech)) {
      return category.category;
    }
  }
  return 'misc';
};

export const getCategoryDisplayName = (category: TechCategory): string => {
  const names: Record<TechCategory, string> = {
    frontend: 'Frontend',
    backend: 'Backend',
    game_engine: 'Game Engine',
    languages: 'Languages',
    misc: 'Misc',
  };
  return names[category];
};
