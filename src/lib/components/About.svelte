<script>
  import { onMount } from 'svelte';
  import { reveal } from '$lib/actions/reveal';
  let funFacts = [
    "I code while listening to brutalist techno.",
    "Obsessed with minimalism and high-contrast UI.",
    "Previously a physical magazine designer.",
    "I believe in 'less but better' engineering."
  ];

  let currentFact = $state(0);
  onMount(() => {
    const interval = setInterval(() => {
      currentFact = (currentFact + 1) % funFacts.length;
    }, 4000);
    return () => clearInterval(interval);
  });
</script>

<section id="about" class="bento-grid about-container">
  <!-- BIO CARD (6col × 2row) -->
  <div class="card bio-card" use:reveal={{ delay: 100 }}>
    <div class="bio-content">
      <h2 class="text-display">I BUILD THINGS<br />THAT <span class="text-accent">MATTER.</span></h2>
      <div class="paragraphs">
        <p>I'm a Creative Developer with a background in editorial design. I bridge the gap between aesthetics and performance, creating digital spaces that feel tactile and purposeful.</p>
        <p>Currently focusing on SvelteKit environments and high-interaction interfaces. I don't just build websites; I design digital editorial experiences.</p>
      </div>
      <div class="divider"></div>
    </div>
  </div>

  <!-- PHOTO CARD (3col × 2row) -->
  <div class="card photo-card" use:reveal={{ delay: 300 }}>
     <div class="photo-wrapper">
       <img src="/images/about-photo.png" alt="Work focus" class="about-img" />
     </div>
  </div>

  <!-- FUN FACT CARD (3col × 1row) -->
  <div class="card fact-card" use:reveal={{ delay: 500 }}>
    <div class="fact-content">
      <span class="label text-mono">FUN FACT / 01</span>
      <p class="fact-text text-mono">{funFacts[currentFact % funFacts.length]}</p>
    </div>
  </div>

  <!-- CTA CARD (3col × 1row) -->
  <a href="#contact" class="card cta-card" data-interactive use:reveal={{ delay: 700 }}>
    <div class="cta-content">
      <h3 class="text-display">LET’S TALK</h3>
      <span class="arrow-icon">→</span>
    </div>
  </a>
</section>

<style>
  .about-container {
    padding-top: 64px;
    padding-bottom: 64px;
  }

  .text-accent { color: var(--accent); }

  /* Bio Card */
  .bio-card {
    grid-column: span 6;
    grid-row: span 2;
    background-color: var(--card-bg);
    padding: 64px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    transition: background-color 0.3s ease;
  }

  h2 { font-size: clamp(2rem, 5vw, 4rem); line-height: 1; margin-bottom: 32px; }

  .paragraphs { display: flex; flex-direction: column; gap: 24px; font-size: 1.125rem; }

  .divider { width: 60px; height: 6px; background-color: var(--border-color); margin-top: 40px; }

  /* Photo Card */
  .photo-card {
    grid-column: span 3;
    grid-row: span 2;
    background-color: var(--accent);
    padding: 12px;
    transition: background-color 0.3s ease;
  }

  .photo-wrapper {
    width: 100%;
    height: 100%;
    overflow: hidden;
    border: var(--border-width) solid var(--border-color);
    transform: rotate(2deg);
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-color 0.3s ease;
  }

  .photo-card:hover .photo-wrapper { transform: rotate(0deg); }

  .about-img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1); mix-blend-mode: multiply; }

  /* Fact Card */
  .fact-card {
    grid-column: span 3;
    grid-row: span 1;
    background-color: var(--primary);
    color: var(--primary-fg);
    padding: 24px;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .label { font-size: 0.625rem; opacity: 0.7; }
  .fact-text { font-size: 0.875rem; margin-top: 16px; line-height: 1.4; }

  /* CTA Card */
  .cta-card {
    grid-column: span 3;
    grid-row: span 1;
    background-color: var(--fg);
    color: var(--bg);
    text-decoration: none;
    padding: 24px;
    display: flex;
    align-items: center;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  .cta-content { width: 100%; display: flex; justify-content: space-between; align-items: center; }

  .arrow-icon { font-size: 2rem; transform: translateX(-10px); transition: transform 0.3s ease; }

  .cta-card:hover .arrow-icon { transform: translateX(0); }

  @media (max-width: 1024px) {
    .bio-card { grid-column: span 6; padding: 40px; }
    .photo-card { grid-column: span 3; }
    .fact-card, .cta-card { grid-column: span 3; }
  }

  @media (max-width: 640px) {
    .bio-card, .photo-card, .fact-card, .cta-card { grid-column: span 1; grid-row: auto; }
    .bio-card { padding: 32px; }
    h2 { font-size: 2.5rem; }
  }
</style>
