<script>
  import { Moon, Sun } from 'lucide-svelte';
  import { theme } from '$lib/stores/theme.svelte';
</script>

<button 
  class="theme-toggle" 
  onclick={() => theme.toggle()} 
  aria-label="Toggle theme"
  title="Switch to {theme.current === 'light' ? 'dark' : 'light'} mode"
>
  <div class="icon-container" class:is-dark={theme.current === 'dark'}>
    <div class="icon sun">
      <Sun size={20} />
    </div>
    <div class="icon moon">
      <Moon size={20} />
    </div>
  </div>
</button>

<style>
  .theme-toggle {
    background-color: var(--card-bg);
    border: var(--border-width) solid var(--border-color);
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 3px 3px 0 var(--shadow-color);
    transition: all 0.12s ease-out;
    position: relative;
    overflow: hidden;
    padding: 0;
  }

  .theme-toggle:hover {
    transform: translate(-2px, -2px);
    box-shadow: 5px 5px 0 var(--shadow-color);
  }

  .theme-toggle:active {
    transform: translate(1px, 1px);
    box-shadow: 1px 1px 0 var(--shadow-color);
  }

  .icon-container {
    display: flex;
    flex-direction: column;
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .icon-container.is-dark {
    transform: translateY(-50%);
  }

  .icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--fg);
  }

  /* Specific colors for dark mode transition */
  :global(.dark) .moon {
    color: var(--accent);
  }

  .sun {
    color: var(--accent);
  }
</style>
