<script lang="ts">
  import TechTag from './tags/TechTag.svelte';
  import type { Tech } from './types/tags';
  import { techCategories, getCategoryDisplayName } from './types/techCategories';

  export let allTechs: Tech[];
  export let selectedTechs: Tech[];
  export let onTechToggle: (tech: Tech) => void;

  let expandedCategories: Set<string> = new Set(['frontend']); // Start with frontend expanded

  function toggleCategory(category: string) {
    if (expandedCategories.has(category)) {
      expandedCategories.delete(category);
    } else {
      expandedCategories.add(category);
    }
    expandedCategories = expandedCategories; // Trigger reactivity
  }

  function getTechsInCategory(categoryTechs: Tech[]): Tech[] {
    return categoryTechs.filter(tech => allTechs.includes(tech));
  }
</script>

<div class="tag-filter">
  {#each techCategories as category}
    {@const techsInCategory = getTechsInCategory(category.techs)}
    {#if techsInCategory.length > 0}
      <div class="category-section">
        <button
          class="category-header"
          on:click={() => toggleCategory(category.category)}
          class:expanded={expandedCategories.has(category.category)}
        >
          <span class="category-name">{getCategoryDisplayName(category.category)}</span>
          <span class="category-count">({techsInCategory.length})</span>
          <span class="expand-icon">▼</span>
        </button>

        {#if expandedCategories.has(category.category)}
          <div class="category-tags">
            {#each techsInCategory as tech}
              <TechTag techType={tech} isSelected={selectedTechs.includes(tech)} onToggle={onTechToggle} />
            {/each}
          </div>
        {/if}
      </div>
    {/if}
  {/each}
</div>

<style>
  .tag-filter {
    padding: 1.5rem;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    justify-content: flex-start;
    align-items: stretch;
  }

  .category-section {
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 0.5rem;
    overflow: hidden;
  }

  .category-header {
    width: 100%;
    padding: 0.75rem 1rem;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    transition: background-color 0.2s ease;
  }

  .category-header:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  .category-header.expanded {
    background: rgba(255, 255, 255, 0.2);
  }

  .category-name {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 600;
    font-size: 0.9rem;
  }

  .category-count {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.8rem;
    color: rgba(255, 255, 255, 0.7);
  }

  .expand-icon {
    font-size: 0.8rem;
    transition: transform 0.2s ease;
  }

  .category-header.expanded .expand-icon {
    transform: rotate(180deg);
  }

  .category-tags {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    background: rgba(0, 0, 0, 0.3);
  }
</style>
