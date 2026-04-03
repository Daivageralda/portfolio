<script>
  import { 
    Code2, 
    Layers, 
    Cpu, 
    Palette, 
    Globe, 
    Zap, 
    Coffee, 
    Database 
  } from 'lucide-svelte';
  import { reveal } from '$lib/actions/reveal';

  const skills = [
    { name: 'SvelteKit', icon: Globe, bg: '--accent', color: '#000' },
    { name: 'JavaScript', icon: Code2, bg: '--fg', color: 'var(--bg)' },
    { name: 'PostCSS', icon: Layers, bg: '--card-bg', color: 'var(--fg)' },
    { name: 'Vite', icon: Zap, bg: '--primary', color: 'var(--primary-fg)' }
  ];

  const technologies = [
    'SvelteKit', 'React', 'Next.js', 'TypeScript', 'Node.js', 
    'Three.js', 'PostCSS', 'Figma', 'GraphQL', 'Tailwind', 
    'Docker', 'Supabase', 'Vercel', 'GSAP'
  ];
</script>

<section id="skills" class="bento-grid skills-container">
  <!-- SKILL TITLE CARD (4col × 2row) -->
  <div class="card title-card" use:reveal={{ delay: 100 }}>
    <h2 class="text-display">WHAT I<br />BUILD WITH</h2>
    <div class="subtitle text-mono">STAYING SHARP</div>
  </div>

  <!-- SKILL CARDS (2col × 1row each) -->
  {#each skills as skill, i}
    <div 
      class="card skill-card" 
      data-interactive 
      style:background-color="var({skill.bg})" 
      style:color={skill.color}
      use:reveal={{ delay: 200 + i * 100 }}
    >
      <skill.icon size={32} />
      <span class="text-mono">{skill.name}</span>
    </div>
  {/each}

  <!-- MARQUEE CARD (8col × 1row) -->
  <div class="card marquee-card" use:reveal={{ delay: 600 }}>
    <div class="marquee">
      <div class="marquee-content">
        {#each [...technologies, ...technologies] as tech}
          <span class="tech-item text-display">
            {tech} <span class="divider">✦</span>
          </span>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .skills-container {
    padding-top: 64px;
    padding-bottom: 64px;
  }

  /* Title Card */
  .title-card {
    grid-column: span 4;
    grid-row: span 2;
    background-color: var(--accent-alt);
    color: var(--primary-fg);
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  h2 {
    font-size: 3rem;
    line-height: 1;
  }

  .subtitle {
    font-size: 0.75rem;
    opacity: 0.8;
  }

  /* Skill Micro Cards */
  .skill-card {
    grid-column: span 2;
    grid-row: span 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
    padding: 24px;
    text-align: center;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .skill-card span {
    font-size: 0.75rem;
    font-weight: 700;
  }

  /* Marquee Card */
  .marquee-card {
    grid-column: span 8;
    background-color: var(--fg);
    color: var(--bg);
    padding: 24px 0;
    overflow: hidden;
    display: flex;
    align-items: center;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .marquee {
    display: flex;
    overflow: hidden;
    user-select: none;
    gap: 0;
  }

  .marquee-content {
    display: flex;
    flex-shrink: 0;
    gap: 0;
    min-width: 100%;
    animation: scroll 30s linear infinite;
  }

  .marquee:hover .marquee-content {
    animation-play-state: paused;
  }

  .tech-item {
    font-size: 2.5rem;
    white-space: nowrap;
    padding: 0 24px;
    display: flex;
    align-items: center;
  }

  .divider {
    color: var(--accent);
    margin-left: 24px;
    transition: color 0.3s ease;
  }

  @keyframes scroll {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  @media (max-width: 1024px) {
    .title-card { grid-column: span 6; padding: 32px; }
    .skill-card { grid-column: span 3; }
    .marquee-card { grid-column: span 6; }
  }

  @media (max-width: 640px) {
    .title-card { grid-column: span 1; grid-row: auto; }
    .skill-card { grid-column: span 1; aspect-ratio: 1; }
    .marquee-card { grid-column: span 1; }
    .tech-item { font-size: 1.75rem; }
  }
</style>
