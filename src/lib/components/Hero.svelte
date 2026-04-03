<script>
  import { onMount } from 'svelte';
  import { ArrowRight, Download, ExternalLink } from 'lucide-svelte';
  import { cursorPosition } from '$lib/stores/cursor';
  import { reveal } from '$lib/actions/reveal';

  let heroSection;
  let tags = [
    { name: 'SvelteKit', top: '10%', left: '15%', speed: 0.05 },
    { name: 'Neo-Brutalism', top: '25%', left: '75%', speed: 0.08 },
    { name: 'Bento Grid', top: '65%', left: '10%', speed: 0.12 },
    { name: 'UI/UX', top: '80%', left: '60%', speed: 0.06 }
  ];

  let tagOffsets = $state(tags.map(() => ({ x: 0, y: 0 })));

  onMount(() => {
    const unsubscribe = cursorPosition.subscribe(pos => {
      if (!heroSection) return;
      const rect = heroSection.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = pos.x - centerX;
      const deltaY = pos.y - centerY;

      tagOffsets.forEach((off, i) => {
        const speed = tags[i].speed;
        off.x = deltaX * speed;
        off.y = deltaY * speed;
      });
    });

    return unsubscribe;
  });
</script>

<section id="hero" bind:this={heroSection} class="bento-grid hero-container">
  <!-- HERO CARD (8col × 2row) -->
  <div class="card hero-main" use:reveal={{ delay: 300, y: 40 }}>
    <div class="hero-content">
      <p class="tagline text-mono">Creative Developer & UI Architect</p>
      <h1 class="text-display">
        BUILDING <span class="outline">DIGITAL</span><br />
        EXPERIENCES.
      </h1>
      <div class="hero-actions">
        <a href="#work" class="btn btn-primary">
          VIEW WORK <ArrowRight size={20} />
        </a>
        <a href="/cv.pdf" class="btn btn-ghost">
          DOWNLOAD CV <Download size={20} />
        </a>
      </div>
    </div>

    {#each tags as tag, i}
      <div 
        class="floating-tag text-mono" 
        style:top={tag.top} 
        style:left={tag.left}
        style:transform="translate({tagOffsets[i].x}px, {tagOffsets[i].y}px)"
      >
        {tag.name}
      </div>
    {/each}
  </div>

  <!-- AVATAR CARD (4col × 1row) -->
  <div class="card avatar-card" use:reveal={{ delay: 500, y: 32 }}>
    <div class="avatar-container">
      <img src="/images/avatar.png" alt="Avatar" class="avatar-img" />
      <div class="status-pill text-mono">
        <span class="dot"></span> OPEN TO WORK
      </div>
    </div>
  </div>

  <!-- AVAILABILITY CARD (4col × 1row) -->
  <div class="card availability-card" use:reveal={{ delay: 700, y: 32 }}>
    <div class="availability-content">
      <span class="label text-mono">AVAILABLE FOR PROJECT</span>
      <h2 class="year-stat text-display">2025</h2>
      <a href="#contact" class="availability-btn">
        LET'S BOOK A CALL <ExternalLink size={18} />
      </a>
    </div>
  </div>
</section>

<style>
  .hero-container {
    padding-top: 100px; /* Offset for navbar */
    min-height: 90vh;
  }

  .hero-main {
    grid-column: span 8;
    grid-row: span 2;
    background-color: var(--primary);
    color: var(--primary-fg);
    padding: 64px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: relative;
    overflow: hidden;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .hero-content {
    position: relative;
    z-index: 10;
  }

  .tagline {
    color: var(--accent);
    font-size: 0.875rem;
    margin-bottom: 24px;
    letter-spacing: 0.1em;
  }

  h1 {
    font-size: clamp(3rem, 8vw, 6rem);
    line-height: 0.95;
    margin-bottom: 48px;
  }

  .outline {
    -webkit-text-stroke: 2px var(--primary-fg);
    color: transparent;
  }

  .hero-actions {
    display: flex;
    gap: 24px;
  }

  .btn {
    padding: 16px 32px;
    font-family: var(--font-mono);
    font-weight: 600;
    text-decoration: none;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    gap: 12px;
    transition: all 0.12s ease-out;
  }

  .btn-primary {
    background-color: var(--bg);
    color: var(--fg);
    border: var(--border-width) solid var(--border-color);
    box-shadow: 4px 4px 0 var(--shadow-color);
  }

  .btn-primary:hover {
    transform: translate(-3px, -3px);
    box-shadow: 7px 7px 0 var(--shadow-color);
  }

  .btn-ghost {
    background-color: transparent;
    color: var(--primary-fg);
    border: var(--border-width) solid var(--primary-fg);
  }

  .btn-ghost:hover {
    background-color: var(--primary-fg);
    color: var(--primary);
  }

  /* Parallax Tags */
  .floating-tag {
    position: absolute;
    padding: 8px 16px;
    background-color: var(--accent);
    color: #000; /* Usually black text on vibrant tags for Neo-Brutalism */
    border: var(--border-width) solid var(--border-color);
    font-size: 0.75rem;
    white-space: nowrap;
    box-shadow: 3px 3px 0 var(--shadow-color);
    z-index: 5;
    pointer-events: none;
    transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  }

  /* Avatar Card */
  .avatar-card {
    grid-column: span 4;
    grid-row: span 1;
    background-color: var(--card-bg);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px;
    transition: background-color 0.3s ease;
  }

  .avatar-container {
    position: relative;
    width: 140px;
    height: 140px;
  }

  .avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    border: var(--border-width) solid var(--border-color);
  }

  .status-pill {
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    background-color: var(--card-bg);
    color: var(--fg);
    border: var(--border-width) solid var(--border-color);
    padding: 6px 12px;
    font-size: 0.625rem;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 3px 3px 0 var(--shadow-color);
  }

  .dot {
    width: 8px;
    height: 8px;
    background-color: #00FF00;
    border-radius: 50%;
    animation: blink 1.5s infinite;
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  /* Availability Card */
  .availability-card {
    grid-column: span 4;
    grid-row: span 1;
    background-color: var(--accent);
    padding: 32px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    transition: background-color 0.3s ease;
  }

  .availability-content {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .label {
    font-size: 0.75rem;
    color: #000;
    opacity: 0.8;
  }

  .year-stat {
    font-size: 4rem;
    color: #000;
    line-height: 1;
  }

  .availability-btn {
    margin-top: 8px;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 700;
    color: #000;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .availability-btn:hover {
    text-decoration: underline;
  }

  @media (max-width: 1024px) {
    .hero-main { grid-column: span 6; padding: 40px; }
    .avatar-card, .availability-card { grid-column: span 3; }
  }

  @media (max-width: 640px) {
    .hero-main { grid-column: span 1; padding: 32px; }
    .avatar-card, .availability-card { grid-column: span 1; }
    h1 { font-size: 3rem; }
    .hero-actions { flex-direction: column; }
  }
</style>
