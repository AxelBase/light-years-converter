<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'Understanding the Light Year to Kilometer Conversion',
      category: 'Science',
      description: 'Explore the exact definition of one light year in kilometers and why the constant 9,460,730,472,580.8 km is used for maximum accuracy.'
    },
    {
      href: '/blog/posts/post2',
      title: 'How Live Bidirectional Conversion Works',
      category: 'Technical',
      description: 'A technical look at real-time updates between light years and kilometers as you type, including the challenges of maintaining 16 decimal places.'
    },
    {
      href: '/blog/posts/post3',
      title: 'Precision Challenges with Large Astronomical Distances',
      category: 'Precision',
      description: 'Why handling billions and trillions of light years requires careful number formatting and how this tool ensures clean 16-decimal output.'
    },
    {
      href: '/blog/posts/post4',
      title: 'The Observable Universe in Kilometers',
      category: 'Cosmology',
      description: 'Converting the radius and diameter of the observable universe (~46.5 and 93 billion light years) and what the results reveal.'
    },
    {
      href: '/blog/posts/post5',
      title: 'Round-Trip Accuracy and Stress Testing',
      category: 'Quality',
      description: 'Testing the converter with extreme values and verifying that converting back and forth preserves precision.'
    },
    {
      href: '/blog/posts/post6',
      title: 'Why 16 Decimal Places Matter in Astronomy',
      category: 'Science',
      description: 'The importance of high decimal precision when working with vast cosmic distances and small-scale equivalents.'
    },
    {
      href: '/blog/posts/post7',
      title: 'Using the Converter for Real Calculations',
      category: 'Practical',
      description: 'Practical examples including distance to Proxima Centauri, galaxy scales, and comparing light years with kilometer outputs.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | AxelBase Insights</title>
  <meta name="description" content="In-depth articles on high-precision conversion and astronomical distances." />
</svelte:head>

<div class="container py-5 mt-5">
  <header class="blog-header text-center mb-5" in:fade>
    <span class="badge rounded-pill bg-brand-light text-brand mb-3 px-3 py-2">Deep Space Insights</span>
    <h1 class="display-4 fw-bold mb-3">AxelBase <span class="text-brand">Blog</span></h1>
    <p class="subtitle mx-auto">
      Technical articles and guides on precise distance conversion for astronomy and cosmology.
      Learn how we maintain accuracy from nearby stars to the edge of the observable universe.
    </p>
  </header>

  <div class="posts-grid">
    {#each posts as post, i}
      <div in:fly={{ y: 20, duration: 500, delay: i * 100 }}>
        <a href="{base}{post.href}" class="post-card text-decoration-none">
          <div class="card-content h-100 d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="category-tag">{post.category}</span>
              <i class="bi bi-arrow-up-right text-muted"></i>
            </div>
            <h2 class="post-title">{post.title}</h2>
            <p class="post-description flex-grow-1">{post.description}</p>
            <div class="read-more mt-3">
              <span>Read Article</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
              </svg>
            </div>
          </div>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  /* --- Typography & Header --- */
  .text-brand { color: var(--color-brand, #C71585); }
  .bg-brand-light { background-color: rgba(199, 21, 133, 0.1); }
  
  .subtitle {
    font-size: 1.15rem;
    color: var(--color-text-muted);
    max-width: 650px;
    line-height: 1.6;
  }

  /* --- Grid System --- */
  .posts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
  }

  /* --- Card Styling --- */
  .post-card {
    display: block;
    height: 100%;
    background: var(--glass-bg, rgba(255, 255, 255, 0.7));
    backdrop-filter: blur(10px);
    border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.3));
    border-radius: 24px;
    padding: 1.8rem;
    transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  }

  .post-card:hover {
    transform: translateY(-8px);
    border-color: var(--color-brand);
    box-shadow: 0 12px 30px rgba(199, 21, 133, 0.15);
  }

  .category-tag {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--color-brand);
    background: rgba(199, 21, 133, 0.08);
    padding: 4px 12px;
    border-radius: 50px;
  }

  .post-title {
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--color-text-main);
    line-height: 1.3;
    margin-bottom: 1rem;
    transition: color 0.3s ease;
  }

  .post-card:hover .post-title {
    color: var(--color-brand);
  }

  .post-description {
    font-size: 0.95rem;
    color: var(--color-text-muted);
    line-height: 1.5;
  }

  /* --- CTA Button --- */
  .read-more {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    color: var(--color-text-main);
    font-size: 0.9rem;
    transition: gap 0.3s ease;
  }

  .post-card:hover .read-more {
    color: var(--color-brand);
    gap: 12px;
  }

  /* --- Dark Mode Overrides (if applicable) --- */
  :global([data-bs-theme='dark']) .post-card {
    background: rgba(30, 30, 30, 0.6);
    border-color: rgba(255, 255, 255, 0.1);
  }
</style>