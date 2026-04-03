<script>
  import { onMount } from 'svelte';
  import { Menu, X, ArrowRight } from 'lucide-svelte';
  import { fade, fly } from 'svelte/transition';
  import ThemeToggle from './ThemeToggle.svelte';

  let isScrolled = $state(false);
  let isMobileMenuOpen = $state(false);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  onMount(() => {
    const handleScroll = () => {
      isScrolled = window.scrollY > 80;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  function toggleMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }
</script>

<nav class="navbar" class:scrolled={isScrolled}>
  <div class="nav-container">
    <a href="/" class="logo text-mono">
      <span>DG</span> / PORTFOLIO
    </a>

    <div class="desktop-links">
      {#each navLinks as link}
        <a href={link.href} class="nav-link">{link.name}</a>
      {/each}
      <ThemeToggle />
      <button class="cta-button">
        HIRE ME <ArrowRight size={18} />
      </button>
    </div>

    <div class="mobile-controls">
      <ThemeToggle />
      <button class="menu-toggle" onclick={toggleMenu} aria-label="Toggle menu">
        {#if isMobileMenuOpen}
          <X size={24} />
        {:else}
          <Menu size={24} />
        {/if}
      </button>
    </div>
  </div>
</nav>

{#if isMobileMenuOpen}
  <div class="mobile-overlay" transition:fade={{ duration: 200 }}>
    <div class="mobile-menu" transition:fly={{ y: -20, duration: 300 }}>
      {#each navLinks as link}
        <a href={link.href} class="mobile-link" onclick={toggleMenu}>{link.name}</a>
      {/each}
      <button class="cta-button mobile-cta" onclick={toggleMenu}>
        HIRE ME <ArrowRight size={18} />
      </button>
    </div>
  </div>
{/if}

<style>
  .navbar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 80px;
    z-index: 1000;
    transition: background-color 0.3s ease, color 0.3s ease;
    display: flex;
    align-items: center;
    background-color: transparent;
  }

  .navbar.scrolled {
    background-color: var(--bg);
    color: var(--fg);
    border-bottom: var(--border-width) solid var(--border-color);
  }

  .nav-container {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .logo {
    font-size: 1.25rem;
    font-weight: 600;
    text-decoration: none;
    color: inherit;
  }

  .logo span {
    color: var(--accent);
    font-weight: 800;
  }

  .desktop-links {
    display: flex;
    align-items: center;
    gap: 32px;
  }

  @media (max-width: 768px) {
    .desktop-links {
      display: none;
    }
  }

  .mobile-controls {
    display: none;
    align-items: center;
    gap: 16px;
  }

  @media (max-width: 768px) {
    .mobile-controls {
      display: flex;
    }
  }

  .nav-link {
    text-decoration: none;
    color: inherit;
    font-family: var(--font-mono);
    font-size: 0.875rem;
    font-weight: 500;
    text-transform: uppercase;
    position: relative;
    padding: 4px 0;
  }

  .nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background-color: var(--accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  .nav-link:hover::after {
    transform: scaleX(1);
  }

  .cta-button {
    background-color: var(--primary);
    color: var(--primary-fg);
    border: var(--border-width) solid var(--border-color);
    padding: 10px 20px;
    font-family: var(--font-mono);
    font-weight: 600;
    text-transform: uppercase;
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 4px 4px 0 var(--shadow-color);
    transition: transform 0.12s ease-out, box-shadow 0.12s ease-out;
    cursor: pointer;
  }

  .cta-button:hover {
    transform: translate(-2px, -2px);
    box-shadow: 6px 6px 0 var(--shadow-color);
  }

  .menu-toggle {
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .mobile-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--bg);
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .mobile-menu {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
  }

  .mobile-link {
    font-family: var(--font-display);
    font-size: 3rem;
    font-weight: 800;
    color: var(--fg);
    text-decoration: none;
    text-transform: uppercase;
  }

  .mobile-link:hover {
    color: var(--accent);
  }

  .mobile-cta {
    margin-top: 16px;
    font-size: 1.25rem;
    padding: 16px 32px;
  }
</style>
