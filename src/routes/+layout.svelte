<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { fly } from 'svelte/transition';
  import { onMount } from 'svelte';

  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;
  let isDarkMode = false;

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.dataset.bsTheme = isDarkMode ? 'dark' : 'light';
  }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1100;">
  <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-lg">
    
    <div class="d-flex align-items-center gap-4">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none logo-hover">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 40px;" class="me-2" />
        <span class="fw-bold fs-3 text-brand" style="font-family: 'Poppins', sans-serif;">AxelBase</span>
      </a>

      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
          <span class="d-sm-none fw-semibold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9"
              on:click={closeDropdown}
              class="custom-amount crypto-link"
            >
              Buy via Crypto (BTC)
            </a>
          </div>
        {/if}
      </div>
    </div>

    <div class="d-flex align-items-center gap-4">
      <ul class="d-none d-lg-flex align-items-center gap-4 m-0 list-unstyled">
        <li><a class="nav-link-fancy" href="{base}/">Home</a></li>
        <li><a class="nav-link-fancy" href="{base}/#about">About</a></li>
        <li><a class="nav-link-fancy" href="{base}/#how-to-use">How to Use</a></li>
        <li><a class="nav-link-fancy" href="{base}/#faq">FAQ</a></li>
        <li><a class="nav-link-fancy btn-blog-pill" href="{base}/blog">Blog</a></li>
      </ul>

      <button class="theme-btn" on:click={toggleTheme} aria-label="Toggle Theme">
        <i class="bi {isDarkMode ? 'bi-sun-fill' : 'bi-moon-stars-fill'}"></i>
      </button>
    </div>
  </nav>
</header>

<main>
  <slot />
</main>

<footer class="footer-bouncy mb-4 px-3">
  <div class="container glass-pill shadow-lg py-3 px-4 d-flex flex-column flex-md-row justify-content-between align-items-center small">
    <span class="text-muted fw-medium">
      © {currentYear} <span class="text-brand fw-bold">AxelBase</span> LY ↔ km Converter
    </span>
    
    <div class="d-flex gap-4 mt-3 mt-md-0">
      <a href="{base}/privacy" class="bubbly-link">Privacy</a>
      <a href="{base}/terms" class="bubbly-link">Terms</a>
    </div>
  </div>
</footer>
<style>
  /* --- Navigation Styling --- */
  .logo-hover:hover img { transform: rotate(12deg) scale(1.1); transition: 0.3s ease; }
  
  .nav-link-fancy {
    color: var(--color-text-muted);
    font-weight: 600;
    text-decoration: none;
    transition: 0.3s;
    font-size: 0.95rem;
  }
  .nav-link-fancy:hover { color: var(--color-brand); }

  .btn-blog-pill {
    background-color: var(--color-brand);
    color: white !important;
    padding: 5px 20px;
    border-radius: 50px;
    transition: all 0.3s ease;
  }
  .btn-blog-pill:hover {
    background-color: var(--color-brand-hover);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(199, 21, 133, 0.2);
  }

  /* --- Buy Me A Coffee (BMAC) Styling --- */
  .bmac-button {
    background: var(--color-brand); /* Kept your brand color */
    font-size: 0.95rem;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  .bmac-button:hover {
    background: var(--color-brand-hover);
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 8px 20px rgba(199, 21, 133, 0.3) !important;
  }

  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 240px;
    background: var(--glass-bg); /* Use glass bg for theme compatibility */
    backdrop-filter: blur(12px);
    border-radius: 16px;
    box-shadow: var(--glass-shadow);
    overflow: hidden;
    border: 1px solid var(--glass-border);
    z-index: 1000;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.98rem;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(199, 21, 133, 0.1);
    color: var(--color-brand);
    padding-left: 28px;
  }

  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--color-brand);
    font-size: 1.1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--color-brand);
    border-top: 1px solid var(--glass-border);
    justify-content: center !important;
  }
  
  .crypto-link {
    font-size: 0.85rem !important;
  }

  /* --- Theme Toggle Styling --- */
  .theme-btn {
    background: var(--glass-bg);
    border: 1px solid var(--glass-border);
    color: var(--color-brand);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    transition: 0.5s;
  }
  .theme-btn:hover { 
    transform: rotate(360deg) scale(1.1); 
    border-color: var(--color-brand); 
    box-shadow: 0 0 15px rgba(199, 21, 133, 0.2);
  }

  /* --- Bubbly Footer Styling --- */
  .footer-bouncy {
    position: relative;
    width: 100%;
    margin-top: 5rem; /* Space from content */
  }

  .glass-pill {
    background: var(--glass-bg);
    backdrop-filter: blur(15px);
    -webkit-backdrop-filter: blur(15px);
    border: 1px solid var(--glass-border);
    border-radius: 100px; /* The "Bubbly" shape */
    transition: transform 0.3s ease;
  }

  /* Subtly lift the whole footer on hover */
  .glass-pill:hover {
    transform: translateY(-3px);
    border-color: var(--color-brand);
  }

  .bubbly-link {
    color: var(--color-text-muted);
    font-weight: 600;
    text-decoration: none;
    position: relative;
    padding: 5px 12px;
    border-radius: 20px;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .bubbly-link:hover {
    color: var(--color-brand);
    background: rgba(199, 21, 133, 0.1); /* Red Violet tint */
    transform: scale(1.1);
  }

  .text-brand {
    color: var(--color-brand);
  }

  /* Mobile responsiveness fix for the pill shape */
  @media (max-width: 768px) {
    .glass-pill {
      border-radius: 25px; /* Less bubbly on mobile to save space */
      text-align: center;
    }
  }
</style>