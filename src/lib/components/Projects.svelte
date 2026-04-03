<script>
  import { ArrowUpRight } from 'lucide-svelte';
  import { projects } from '$lib/data/projects';
  import { reveal } from '$lib/actions/reveal';
</script>

<section id="work" class="bento-grid projects-container">
  <!-- SECTION TITLE -->
  <div class="title-card full-width" use:reveal>
    <h2 class="text-display">SELECTED <span class="outline-dark">WORK</span></h2>
    <div class="year-tag text-mono">2023—2025</div>
  </div>

  {#each projects as project, i}
    <!-- Alternating mirror layout logic -->
    {@const isEven = i % 2 === 0}
    
    {#if isEven}
      <!-- Row Pattern A: [PROJECT (8)] [META (4)] / [EMPTY] [TECH (4)] -->
      <div class="card project-card main-col-8" use:reveal={{ delay: 200 }}>
        <img src={project.image} alt={project.title} class="project-img" />
        <div class="project-overlay">
          <h3 class="text-display">{project.title}</h3>
          <a href={project.url} class="arrow-btn"><ArrowUpRight size={24} /></a>
        </div>
      </div>

      <div class="card meta-card side-col-4" use:reveal={{ delay: 350 }}>
        <div class="meta-content">
          <span class="role-tag text-mono">{project.role}</span>
          <p class="description">{project.description}</p>
          <div class="year text-mono">{project.year}</div>
        </div>
      </div>

      <div class="card tech-card side-col-4" use:reveal={{ delay: 500 }}>
        <div class="tech-grid">
          {#each project.techStack as tech}
            <span class="tech-pill text-mono">{tech}</span>
          {/each}
        </div>
      </div>
    {:else}
      <!-- Row Pattern B: [META (4)] [PROJECT (8)] / [TECH (4)] [EMPTY] -->
      <div class="card meta-card side-col-4" use:reveal={{ delay: 350 }}>
        <div class="meta-content">
          <span class="role-tag text-mono">{project.role}</span>
          <p class="description">{project.description}</p>
          <div class="year text-mono">{project.year}</div>
        </div>
      </div>

      <div class="card project-card main-col-8" use:reveal={{ delay: 200 }}>
        <img src={project.image} alt={project.title} class="project-img" />
        <div class="project-overlay">
          <h3 class="text-display">{project.title}</h3>
          <a href={project.url} class="arrow-btn"><ArrowUpRight size={24} /></a>
        </div>
      </div>

      <div class="card tech-card side-col-4" use:reveal={{ delay: 500 }}>
        <div class="tech-grid">
          {#each project.techStack as tech}
            <span class="tech-pill text-mono">{tech}</span>
          {/each}
        </div>
      </div>
    {/if}
  {/each}
</section>

<style>
  .projects-container {
    padding-top: 64px;
    padding-bottom: 64px;
  }

  .title-card {
    grid-column: span 12;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding: 24px 0;
    border-bottom: 4px solid var(--border-color);
    margin-bottom: 32px;
    transition: border-color 0.3s ease;
  }

  h2 {
    font-size: clamp(2.5rem, 6vw, 4rem);
    line-height: 1;
  }

  .outline-dark {
    -webkit-text-stroke: 1.5px var(--border-color);
    color: transparent;
    transition: -webkit-text-stroke 0.3s ease;
  }

  .year-tag {
    background-color: var(--fg);
    color: var(--bg);
    padding: 8px 16px;
    font-size: 0.75rem;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  /* Grid Layout Classes */
  .main-col-8 { grid-column: span 8; grid-row: span 2; min-height: 500px; }
  .side-col-4 { grid-column: span 4; grid-row: span 1; }

  /* Project Card */
  .project-card {
    position: relative;
    background-color: var(--card-bg);
    transition: background-color 0.3s ease;
  }

  .project-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
  }

  .project-card:hover .project-img {
    transform: scale(1.05);
  }

  .project-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 32px;
    background: linear-gradient(to top, rgba(0,0,0,0.85), transparent);
    color: #FFFFFF;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
  }

  .project-card:hover .project-overlay {
    opacity: 1;
    transform: translateY(0);
  }

  .arrow-btn {
    background-color: var(--accent);
    color: #000;
    width: 54px;
    height: 54px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: var(--border-width) solid var(--border-color);
    box-shadow: 4px 4px 0 var(--shadow-color);
    transition: all 0.3s ease;
  }

  /* Meta Card */
  .meta-card {
    background-color: var(--card-bg);
    padding: 32px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: background-color 0.3s ease;
  }

  .role-tag {
    font-size: 0.625rem;
    color: var(--fg);
    opacity: 0.6;
    letter-spacing: 0.1em;
  }

  .description {
    font-size: 1.125rem;
    font-weight: 400;
    margin: 24px 0;
  }

  .year {
    font-size: 0.75rem;
    font-weight: 600;
  }

  /* Tech Card */
  .tech-card {
    background-color: var(--card-bg);
    padding: 24px;
    display: flex;
    align-items: center;
    transition: background-color 0.3s ease;
  }

  .tech-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .tech-pill {
    padding: 6px 12px;
    font-size: 0.625rem;
    border: 1.5px solid var(--border-color);
    border-radius: 20px;
    background-color: var(--bg);
    color: var(--fg);
    transition: all 0.3s ease;
  }

  @media (max-width: 1024px) {
    .main-col-8 { grid-column: span 6; min-height: 400px; }
    .side-col-4 { grid-column: span 3; }
  }

  @media (max-width: 640px) {
    .main-col-8, .side-col-4 { grid-column: span 1; grid-row: auto; min-height: auto; }
    .project-card { aspect-ratio: 4/3; }
    .project-overlay { opacity: 1; transform: none; padding: 20px; }
    .title-card { flex-direction: column; align-items: flex-start; gap: 16px; }
  }
</style>
