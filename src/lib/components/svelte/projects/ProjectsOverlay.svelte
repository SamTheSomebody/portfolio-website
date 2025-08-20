<script lang="ts">
  import ProjectPanel from './ProjectPanel.svelte';
  import PerformanceDashboard from './images/PerformanceDashboard.svelte';
  import { projects } from '$lib/data/projects';
  import type { Tech } from './types/tags';
  import TagFilter from './TagFilter.svelte';
  import ProjectSelector from './ProjectSelector.svelte';
  import CustomScrollbar from './CustomScrollbar.svelte';

  let selectedTechs: Tech[] = [];
  let focusedProjectIndex = 0;
  let centerContent: HTMLDivElement;

  $: allTechs = [
    ...new Set(
      projects.reduce((acc: Tech[], project) => {
        return [...acc, ...project.techStack];
      }, [])
    ),
  ];

  function toggleTech(tech: Tech) {
    if (selectedTechs.includes(tech)) {
      selectedTechs = selectedTechs.filter(t => t !== tech);
    } else {
      selectedTechs = [...selectedTechs, tech];
    }
  }

  function focusProject(index: number) {
    focusedProjectIndex = index;

    const projectElement = document.getElementById(`project-${index}`);
    if (projectElement) {
      projectElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'center',
      });
    }
  }

  function handleScroll() {
    if (!centerContent) return;

    const scrollTop = centerContent.scrollTop;
    const containerHeight = centerContent.clientHeight;
    const scrollBottom = scrollTop + containerHeight;

    let mostVisibleProjectIndex = 0;
    let maxVisibility = 0;

    filteredProjects.forEach((_, index) => {
      const projectElement = document.getElementById(`project-${index}`);
      if (projectElement) {
        const projectTop = projectElement.offsetTop;
        const projectHeight = projectElement.offsetHeight;
        const projectBottom = projectTop + projectHeight;

        const visibleTop = Math.max(projectTop, scrollTop);
        const visibleBottom = Math.min(projectBottom, scrollBottom);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        const visibility = visibleHeight / projectHeight;

        if (visibility > maxVisibility) {
          maxVisibility = visibility;
          mostVisibleProjectIndex = index;
        }
      }
    });

    if (mostVisibleProjectIndex !== focusedProjectIndex) {
      focusedProjectIndex = mostVisibleProjectIndex;
    }
  }

  $: filteredProjects =
    selectedTechs.length === 0
      ? projects
      : projects.filter(project => selectedTechs.every(tech => project.techStack.includes(tech)));

  $: focusedProject = filteredProjects[focusedProjectIndex] || filteredProjects[0];

  $: if (filteredProjects.length > 0 && focusedProjectIndex >= filteredProjects.length) {
    focusedProjectIndex = 0;
  }
</script>

<div class="projects-overlay">
  <TagFilter {allTechs} {selectedTechs} onTechToggle={toggleTech} />

  <div class="center-content" bind:this={centerContent} on:scroll={handleScroll}>
    {#each filteredProjects as project, index}
      <div id="project-{index}" class="project-wrapper">
        <ProjectPanel
          title={project.title}
          description={project.description}
          impact={project.impact}
          status={project.status}
          techStack={project.techStack}
          links={project.links}
          images={project.images || []}
          width={800}
          {selectedTechs}
          onTechToggle={toggleTech}
        />
      </div>
    {/each}

    <CustomScrollbar
      container={centerContent}
      thumbColor="#4a5568"
      trackColor="rgba(255, 255, 255, 0.1)"
      thumbHoverColor="#718096"
    />
  </div>

  <ProjectSelector projects={filteredProjects} {focusedProjectIndex} onProjectSelect={focusProject} />
</div>

<style>
  .projects-overlay {
    position: fixed;
    top: 52px;
    left: 0;
    width: 100%;
    height: calc(100% - 52px);
    background: rgba(0, 0, 0, 0.8);
    z-index: 200;
    overflow: hidden;
    display: grid;
    grid-template-columns: 300px 1fr 300px;
    gap: 2rem;
    box-sizing: border-box;
  }

  .center-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    overflow-y: auto;
    gap: 2rem;
    padding: 1rem;
    padding-bottom: 10rem;
    position: relative;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .center-content::-webkit-scrollbar {
    display: none;
  }

  .project-wrapper {
    scroll-margin-top: 2rem;
  }
</style>
