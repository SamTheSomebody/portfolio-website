<script lang="ts">
  import type { Project } from './types/projects';

  export let projects: Project[];
  export let focusedProjectIndex: number;
  export let onProjectSelect: (index: number) => void;
</script>

<div class="project-selector">
  {#each projects as project, index}
    <button
      class="project-item"
      class:focused={index === focusedProjectIndex}
      class:blur-1={Math.abs(index - focusedProjectIndex) === 1}
      class:blur-2={Math.abs(index - focusedProjectIndex) === 2}
      class:blur-3={Math.abs(index - focusedProjectIndex) === 3}
      class:blur-4={Math.abs(index - focusedProjectIndex) >= 4}
      on:click={() => onProjectSelect(index)}
    >
      {project.title}
    </button>
  {/each}
</div>

<style>
  .project-selector {
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 0.5rem;
  }

  .project-item {
    background: transparent;
    border: none;
    padding: 0.5rem;
    color: rgba(255, 255, 255, 0.6);
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.2s ease;
    text-align: left;
  }

  .project-item:hover {
    color: white;
    filter: blur(0px) !important;
    font-size: 0.8rem !important;
  }

  .project-item.focused {
    font-size: 1rem;
    font-weight: 600;
    color: white;
    filter: blur(0px);
  }

  .project-item.blur-1 {
    filter: blur(0.5px);
    font-size: 0.7rem;
  }

  .project-item.blur-2 {
    filter: blur(1px);
    font-size: 0.65rem;
  }

  .project-item.blur-3 {
    filter: blur(1.5px);
    font-size: 0.625rem;
  }

  .project-item.blur-4 {
    filter: blur(2px);
    font-size: 0.6rem;
  }
</style>
