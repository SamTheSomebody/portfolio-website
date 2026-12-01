<script lang="ts">
  import { onMount, createEventDispatcher } from 'svelte';

  export let container: HTMLElement;
  export let thumbColor = '#4a5568';
  export let trackColor = 'rgba(255, 255, 255, 0.1)';
  export let thumbHoverColor = '#718096';

  let scrollbar: HTMLDivElement;
  let thumb: HTMLDivElement;
  let isDragging = false;
  let startY = 0;
  let startScrollTop = 0;

  const dispatch = createEventDispatcher();

  function updateThumbPosition() {
    if (!container || !thumb) return;

    const scrollTop = container.scrollTop;
    const scrollHeight = container.scrollHeight;
    const clientHeight = container.clientHeight;
    const maxScroll = scrollHeight - clientHeight;

    if (maxScroll <= 0) {
      thumb.style.display = 'none';
      return;
    }

    thumb.style.display = 'block';
    const thumbHeight = Math.max(20, (clientHeight / scrollHeight) * clientHeight);
    const thumbTop = (scrollTop / maxScroll) * (clientHeight - thumbHeight);

    const containerRect = container.getBoundingClientRect();
    const scrollbarTop = containerRect.top;
    const scrollbarHeight = containerRect.height;

    scrollbar.style.top = `${scrollbarTop}px`;
    scrollbar.style.height = `${scrollbarHeight}px`;
    thumb.style.height = `${thumbHeight}px`;
    thumb.style.transform = `translateY(${thumbTop}px)`;
  }

  function handleThumbMouseDown(e: MouseEvent) {
    e.preventDefault();
    isDragging = true;
    startY = e.clientY;
    startScrollTop = container.scrollTop;

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }

  function handleMouseMove(e: MouseEvent) {
    if (!isDragging) return;

    const deltaY = e.clientY - startY;
    const scrollRatio = deltaY / (container.clientHeight - thumb.offsetHeight);
    const maxScroll = container.scrollHeight - container.clientHeight;

    container.scrollTop = startScrollTop + scrollRatio * maxScroll;
  }

  function handleMouseUp() {
    isDragging = false;
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  }

  function handleContainerScroll() {
    updateThumbPosition();
  }

  function handleContainerResize() {
    updateThumbPosition();
  }

  function handleWindowResize() {
    updateThumbPosition();
  }

  onMount(() => {
    if (container) {
      container.addEventListener('scroll', handleContainerScroll);
      container.addEventListener('resize', handleContainerResize);

      const resizeObserver = new ResizeObserver(handleContainerResize);
      resizeObserver.observe(container);

      window.addEventListener('resize', handleWindowResize);

      updateThumbPosition();

      return () => {
        container.removeEventListener('scroll', handleContainerScroll);
        container.removeEventListener('resize', handleContainerResize);
        resizeObserver.disconnect();
        window.removeEventListener('resize', handleWindowResize);
      };
    }
  });
</script>

<div class="custom-scrollbar" bind:this={scrollbar}>
  <div class="scrollbar-track" style="background-color: {trackColor}" />
  <div
    class="scrollbar-thumb"
    bind:this={thumb}
    style="background-color: {thumbColor}"
    on:mousedown={handleThumbMouseDown}
  />
</div>

<style>
  .custom-scrollbar {
    position: fixed;
    top: 0;
    right: 0;
    width: 8px;
    height: 100%;
    pointer-events: none;
    z-index: 1000;
  }

  .scrollbar-track {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    border-radius: 4px;
  }

  .scrollbar-thumb {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    min-height: 20px;
    border-radius: 4px;
    cursor: pointer;
    pointer-events: auto;
    transition: background-color 0.2s ease;
  }

  .scrollbar-thumb:hover {
    background-color: var(--thumb-hover-color, #718096) !important;
  }

  .scrollbar-thumb:active {
    background-color: var(--thumb-hover-color, #718096) !important;
  }
</style>
