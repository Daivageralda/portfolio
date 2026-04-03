<script>
  import { onMount } from 'svelte';
  import { reveal } from '$lib/actions/reveal';

  const stats = [
    { value: 3, suffix: '+', label: 'Years Experience' },
    { value: 20, suffix: '+', label: 'Projects Shipped' },
    { value: 8, suffix: '', label: 'Technologies' },
    { value: 100, suffix: '%', label: 'Client Satisfaction' }
  ];

  let counts = $state(stats.map(() => 0));
  let section;
  let hasStarted = $state(false);

  function animateNumbers() {
    if (hasStarted) return;
    hasStarted = true;

    stats.forEach((stat, i) => {
      let start = 0;
      let end = stat.value;
      let duration = 1200;
      let startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        let progress = Math.min((timestamp - startTime) / duration, 1);
        counts[i] = Math.floor(progress * end);
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          counts[i] = end;
        }
      }
      window.requestAnimationFrame(step);
    });
  }

  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateNumbers();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  });
</script>

<section id="stats" bind:this={section} class="bento-grid stats-container">
  <div class="card stats-card" use:reveal={{ delay: 100 }}>
    <div class="stats-grid">
      {#each stats as stat, i}
        <div class="stat-block">
          <div class="stat-value text-display">
            {counts[i]}{stat.suffix}
          </div>
          <div class="stat-label text-mono">
            {stat.label}
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .stats-container {
    padding-top: 0;
  }

  .stats-card {
    grid-column: span 12;
    background-color: var(--fg);
    color: var(--bg);
    padding: 64px;
    border: var(--border-width) solid var(--accent);
    transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
  }

  .stats-grid {
    display: flex;
    justify-content: space-around;
    align-items: center;
    gap: 48px;
    flex-wrap: wrap;
  }

  .stat-block {
    text-align: center;
    flex: 1;
    min-width: 200px;
  }

  .stat-value {
    font-size: clamp(3rem, 6vw, 5rem);
    line-height: 1;
    margin-bottom: 8px;
    color: var(--accent);
    transition: color 0.3s ease;
  }

  .stat-label {
    font-size: 0.75rem;
    opacity: 0.7;
    letter-spacing: 0.1em;
  }

  @media (max-width: 768px) {
    .stats-card {
      padding: 40px 24px;
    }
    .stats-grid {
      gap: 32px;
    }
  }

  @media (max-width: 640px) {
    .stat-block {
      min-width: 140px;
    }
    .stat-value {
      font-size: 3rem;
    }
  }
</style>
