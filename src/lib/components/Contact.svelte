<script>
  import { Globe, Briefcase, Mail, Send } from 'lucide-svelte';
  import { reveal } from '$lib/actions/reveal';

  let email = "hello@portfolio.com";
  let copied = $state(false);

  function copyEmail() {
    navigator.clipboard.writeText(email);
    copied = true;
    setTimeout(() => copied = false, 2000);
  }

  let formStatus = $state('idle'); // idle, loading, success

  function handleSubmit(event) {
    formStatus = 'loading';
    // Simulate form submission
    setTimeout(() => {
      formStatus = 'success';
    }, 1500);
  }
</script>

<section id="contact" class="bento-grid contact-container">
  <!-- CONTACT HERO CARD (8col × 1row) -->
  <div class="card contact-hero" use:reveal={{ delay: 100 }}>
    <h2 class="text-display">DON'T BE <span class="outline">SHY.</span></h2>
  </div>

  <!-- EMAIL CARD (4col × 1row) -->
  <button class="card email-card" onclick={copyEmail} use:reveal={{ delay: 300 }}>
    <div class="email-content">
      <Mail size={24} />
      <span class="email-text text-mono">{email}</span>
      {#if copied}
        <span class="toast text-mono" transition:reveal>COPIED!</span>
      {/if}
    </div>
  </button>

  <!-- SOCIAL CARD (4col × 1row) -->
  <div class="card social-card" use:reveal={{ delay: 500 }}>
    <div class="social-links">
      <a href="https://github.com" class="social-pill text-mono"><Globe size={20} /> GITHUB</a>
      <a href="https://linkedin.com" class="social-pill text-mono"><Briefcase size={20} /> LINKEDIN</a>
    </div>
  </div>

  <!-- FORM CARD (8col × 2row) -->
  <div class="card form-card" use:reveal={{ delay: 700 }}>
    {#if formStatus === 'success'}
      <div class="success-state">
        <h3 class="text-display">MESSAGE SENT!</h3>
        <p class="text-mono">THANKS FOR REACHING OUT. I'LL GET BACK TO YOU SOON.</p>
        <button class="btn-reset text-mono" onclick={() => formStatus = 'idle'}>SEND ANOTHER ONE</button>
      </div>
    {:else}
      <form onsubmit={handleSubmit} class="contact-form">
        <div class="input-group">
          <label for="name" class="text-mono">NAME</label>
          <input type="text" id="name" required placeholder="JOHN DOE" />
        </div>
        <div class="input-group">
          <label for="email" class="text-mono">EMAIL</label>
          <input type="email" id="email" required placeholder="JOHN@EXAMPLE.COM" />
        </div>
        <div class="input-group full-width">
          <label for="message" class="text-mono">MESSAGE</label>
          <textarea id="message" rows="4" required placeholder="LET'S BUILD SOMETHING COOL..."></textarea>
        </div>
        <button type="submit" class="submit-btn" disabled={formStatus === 'loading'}>
          {formStatus === 'loading' ? 'SENDING...' : 'SEND IT'} <Send size={18} />
        </button>
      </form>
    {/if}
  </div>
</section>

<style>
  .contact-container { padding-top: 64px; padding-bottom: 64px; }

  /* Contact Hero */
  .contact-hero {
    grid-column: span 8;
    background-color: var(--primary);
    color: var(--primary-fg);
    padding: 64px;
    display: flex;
    align-items: center;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  h2 { font-size: clamp(3rem, 6vw, 5rem); line-height: 1; }
  .outline { -webkit-text-stroke: 2px var(--primary-fg); color: transparent; }

  /* Email Card */
  .email-card {
    grid-column: span 4;
    background-color: var(--accent);
    color: #000;
    padding: 40px;
    cursor: copy;
    border: var(--border-width) solid var(--border-color);
    text-align: left;
    transition: background-color 0.3s ease, border-color 0.3s ease;
  }

  .email-content { display: flex; flex-direction: column; gap: 16px; position: relative; }
  .email-text { font-size: 1rem; font-weight: 700; }
  .toast { position: absolute; top: 0; right: 0; background-color: var(--fg); color: var(--bg); padding: 4px 8px; font-size: 0.625rem; }

  /* Social Card */
  .social-card { grid-column: span 4; background-color: var(--fg); padding: 32px; transition: background-color 0.3s ease; }
  .social-links { display: flex; flex-direction: column; gap: 16px; }
  .social-pill { background-color: var(--bg); color: var(--fg); text-decoration: none; padding: 12px; display: flex; align-items: center; gap: 12px; font-size: 0.75rem; font-weight: 700; border: var(--border-width) solid var(--bg); transition: all 0.3s ease; }
  .social-pill:hover { background-color: var(--accent); color: #000; border-color: var(--border-color); box-shadow: 4px 4px 0 var(--border-color); transform: translate(-4px, -4px); }

  /* Form Card */
  .form-card { grid-column: span 8; grid-row: span 2; background-color: var(--card-bg); padding: 48px; transition: background-color 0.3s ease; }
  .contact-form { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
  .input-group { display: flex; flex-direction: column; gap: 12px; }
  .input-group.full-width { grid-column: span 2; }
  label { font-size: 0.75rem; font-weight: 700; }
  input, textarea { background-color: transparent; border: var(--border-width) solid var(--border-color); padding: 16px; font-family: var(--font-body); font-size: 1rem; color: var(--fg); transition: all 0.3s ease; }
  input:focus, textarea:focus { outline: none; background-color: var(--bg); box-shadow: 4px 4px 0 var(--shadow-color); }
  .submit-btn { grid-column: span 2; background-color: var(--accent); color: #000; border: var(--border-width) solid var(--border-color); padding: 20px; font-family: var(--font-mono); font-weight: 800; font-size: 1.25rem; display: flex; align-items: center; justify-content: center; gap: 12px; box-shadow: 6px 6px 0 var(--shadow-color); cursor: pointer; transition: all 0.2s ease; }
  .submit-btn:hover { transform: translate(-4px, -4px); box-shadow: 10px 10px 0 var(--shadow-color); }
  .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; box-shadow: 4px 4px 0 var(--shadow-color); }

  .success-state { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 24px; animation: scaleIn 0.3s ease; }
  .btn-reset { background: none; border: none; border-bottom: 2px solid var(--border-color); padding: 4px; cursor: pointer; color: var(--fg); }

  @keyframes scaleIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }

  @media (max-width: 1024px) {
    .contact-hero, .form-card { grid-column: span 6; }
    .email-card, .social-card { grid-column: span 3; }
  }

  @media (max-width: 640px) {
    .contact-hero, .email-card, .social-card, .form-card { grid-column: span 1; grid-row: auto; }
    .contact-hero { padding: 32px; }
    .contact-form { grid-template-columns: 1fr; }
    .input-group.full-width { grid-column: span 1; }
    .submit-btn { grid-column: span 1; }
  }
</style>
