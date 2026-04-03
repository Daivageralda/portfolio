<script>
  import { Globe, Briefcase, Share2 } from 'lucide-svelte';
</script>

<footer class="footer">
  <div class="footer-container">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="logo text-mono"><span>DG</span> / PORTFOLIO</div>
        <p class="tagline text-mono">CREATIVE DEVELOPER BASED IN JAKARTA</p>
      </div>
      
      <div class="footer-nav">
        <a href="#work" class="text-mono">WORK</a>
        <a href="#about" class="text-mono">ABOUT</a>
        <a href="#contact" class="text-mono">CONTACT</a>
      </div>

      <div class="footer-social">
        <a href="https://github.com" aria-label="GitHub"><Globe size={24} /></a>
        <a href="https://linkedin.com" aria-label="LinkedIn"><Briefcase size={24} /></a>
        <a href="https://twitter.com" aria-label="Twitter"><Share2 size={24} /></a>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="copyright text-mono">© 2025 DAIVA GERALDA. ALL RIGHTS RESERVED.</div>
      <div class="made-with text-mono">MADE WITH <span class="heart">❤️</span> + SVELTE</div>
    </div>
  </div>
</footer>

<style>
  .footer {
    background-color: var(--fg);
    color: var(--bg);
    padding: 80px 24px 40px;
    border-top: 4px solid var(--accent);
    transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
  }

  .footer-container {
    max-width: 1280px;
    margin: 0 auto;
  }

  .footer-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding-bottom: 64px;
    border-bottom: 1px solid rgba(128, 128, 128, 0.2);
  }

  .logo { font-size: 1.5rem; font-weight: 800; margin-bottom: 16px; }
  .logo span { color: var(--accent); }
  .tagline { font-size: 0.75rem; opacity: 0.6; }

  .footer-nav { display: flex; gap: 32px; }
  .footer-nav a { text-decoration: none; color: inherit; font-size: 0.875rem; font-weight: 700; transition: color 0.3s ease; }
  .footer-nav a:hover { color: var(--accent); }

  .footer-social { display: flex; gap: 24px; }
  .footer-social a { color: inherit; transition: transform 0.3s ease, color 0.3s ease; }
  .footer-social a:hover { color: var(--accent); transform: translateY(-4px); }

  .footer-bottom {
    padding-top: 32px;
    display: flex;
    justify-content: space-between;
    font-size: 0.625rem;
    opacity: 0.5;
  }

  .heart { color: var(--accent-alt); opacity: 1; display: inline-block; animation: beat 1s infinite alternate; }

  @keyframes beat { from { transform: scale(1); } to { transform: scale(1.2); } }

  @media (max-width: 768px) {
    .footer-top { flex-direction: column; gap: 48px; align-items: center; text-align: center; }
    .footer-bottom { flex-direction: column; gap: 16px; align-items: center; text-align: center; }
  }
</style>
