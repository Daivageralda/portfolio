<script>
  import { onMount } from 'svelte';
  import { cursorPosition, cursorScale } from '$lib/stores/cursor';
  
  // Components
  import Navbar from '$lib/components/Navbar.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import StatsStrip from '$lib/components/StatsStrip.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import Skills from '$lib/components/Skills.svelte';
  import About from '$lib/components/About.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import Footer from '$lib/components/Footer.svelte';

  let isLoaded = $state(false);
  let cursorEl;

  onMount(() => {
    // Page load sequence
    setTimeout(() => {
      isLoaded = true;
    }, 100);

    // Custom Cursor tracking
    const handleMouseMove = (e) => {
      cursorPosition.set({ x: e.clientX, y: e.clientY });
      
      if (cursorEl) {
        cursorEl.style.left = `${e.clientX}px`;
        cursorEl.style.top = `${e.clientY}px`;
      }

      // Check for interactive elements to scale cursor
      const target = e.target;
      if (target.closest('a, button, [data-interactive]')) {
        cursorScale.set(3.5);
      } else {
        cursorScale.set(1);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  });
</script>

<svelte:head>
  <title>Daiva Geralda | Creative Developer</title>
</svelte:head>

<!-- Custom Cursor Dot -->
<div 
  bind:this={cursorEl}
  class="custom-cursor" 
  style:transform="translate(-50%, -50%) scale({$cursorScale})"
></div>

<main class="page-wrapper" class:loaded={isLoaded}>
  <Navbar />
  
  <div class="content-sections">
    <Hero />
    <StatsStrip />
    <Projects />
    <Skills />
    <About />
    <Contact />
  </div>

  <Footer />
</main>

<style>
  .page-wrapper {
    opacity: 0;
    transition: opacity 0.8s ease-in;
  }

  .page-wrapper.loaded {
    opacity: 1;
  }

  .content-sections {
    display: flex;
    flex-direction: column;
    gap: 0; /* Bento grids handle their own spacing */
  }

  /* Ensure smooth scrolling */
  :global(html) {
    scroll-behavior: smooth;
  }
</style>
