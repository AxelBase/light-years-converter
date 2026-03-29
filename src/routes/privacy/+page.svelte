<!-- src/routes/privacy/+page.svelte -->
<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Privacy Policy | Light Years to Kilometers Converter</title>
	<meta name="description" content="Learn how the Light Years to Kilometers Converter protects your privacy with a strict no-data-collection policy." />
	<meta property="og:title" content="Privacy Policy | Light Years to Kilometers Converter" />
	<meta property="og:description" content="Learn how the Light Years to Kilometers Converter protects your privacy with a strict no-data-collection policy." />
	<meta property="og:url" content="{base}/privacy" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Privacy Policy</p>
	</div>

	<article class="prose">
		<h1>Privacy Policy</h1>

		<p class="post-meta">Effective Date: March 28, 2026</p>

		<h2>1. Introduction</h2>
		<p>Welcome to the <strong>Light Years to Kilometers Converter</strong>, a simple and accurate client-side web utility. This Privacy Policy explains our approach to your privacy. We are committed to a <strong>privacy-first principle</strong>. Because the entire tool runs directly in your browser, <strong>we do not collect, store, or process any personal data</strong>. All calculations happen locally on your device.</p>

		<h2>2. Information We Do Not Collect</h2>
		<p>The converter is designed with maximum privacy in mind. We do not collect:</p>
		<ul>
			<li><strong>Personal Identifiable Information</strong>: Such as names, email addresses, or any other personal details.</li>
			<li><strong>Usage Data</strong>: We do not track IP addresses, browser types, device information, or location.</li>
			<li><strong>Input Data</strong>: Any light year or kilometer values you enter are processed only in your browser and are never sent to our servers.</li>
			<li><strong>Analytics or Tracking Data</strong>: We do not use cookies, Google Analytics, pixels, or any tracking technologies.</li>
		</ul>
		<p>Since the application is completely <strong>stateless and client-side</strong>, your inputs remain entirely on your device. We have no access to them.</p>

		<h2>3. How the Tool Works</h2>
		<p>When you use the converter:</p>
		<ul>
			<li>You type values into the light years or kilometers fields.</li>
			<li>All mathematical conversions are performed instantly using JavaScript running in your browser.</li>
			<li>No data is transmitted over the internet to us or any third party.</li>
			<li>Results are displayed locally and can be copied or cleared at any time.</li>
		</ul>
		<p>This design ensures <strong>complete data isolation</strong> and makes the tool suitable even for sensitive or professional astronomical calculations.</p>

		<h2>4. Third-Party Services</h2>
		<p>We do not integrate any third-party services that collect user data. The tool uses only essential open-source components and Bootstrap via CDN for styling. These CDNs do not track individual users in our implementation.</p>

		<h2>5. Cookies and Tracking Technologies</h2>
		<p>The Light Years to Kilometers Converter <strong>does not use cookies</strong> or any form of tracking technology. Your session is fully stateless, and no information is stored beyond the current page view.</p>

		<h2>6. Data Security</h2>
		<p>While we do not collect any data, we recommend following good security practices:</p>
		<ul>
			<li>Use up-to-date browsers and devices.</li>
			<li>Clear your browser cache regularly if working with sensitive calculations.</li>
			<li>Avoid sharing converted results containing confidential information.</li>
		</ul>
		<p>We cannot be responsible for the security of data stored on your own device.</p>

		<h2>7. Children's Privacy</h2>
		<p>This tool is intended for general audiences and students of astronomy. We do not knowingly collect information from children under 13. If you believe a child has used the tool inappropriately, please contact us.</p>

		<h2>8. International Users</h2>
		<p>Because no personal data is collected, the tool complies by default with major privacy regulations including <strong>GDPR</strong>, <strong>CCPA</strong>, and similar laws worldwide.</p>

		<h2>9. Changes to This Policy</h2>
		<p>We may update this Privacy Policy occasionally. Any changes will be posted on this page with a new effective date. Continued use of the tool after changes constitutes acceptance of the updated policy.</p>

		<h2>10. Contact Us</h2>
		<p>If you have any questions about this Privacy Policy, feel free to reach out via the GitHub repository associated with this project.</p>

		<p class="italic-note">This Privacy Policy reflects our strong commitment to <strong>zero data collection</strong>. By using the Light Years to Kilometers Converter, you agree to these practices.</p>
	</article>
</div>

<style>
	.post-layout {
		max-width: 800px;
		padding-top: 2rem;
		padding-bottom: 4rem;
	}
	.breadcrumbs {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 1.5rem;
		font-size: 0.9rem;
		color: var(--text-secondary);
	}
	.breadcrumbs a {
		color: var(--accent-secondary);
	}
	.breadcrumbs a:hover {
		text-decoration: underline;
	}
	.breadcrumbs p {
		margin: 0;
	}
	.prose {
		line-height: 1.8;
	}
	.prose .post-meta {
		color: var(--text-secondary);
		font-size: 0.9rem;
		margin-bottom: 2rem;
		border-bottom: 1px solid var(--border-color);
		padding-bottom: 1rem;
	}
	.prose h1, .prose h2 {
		color: var(--accent-secondary);
	}
	.prose h1 {
		font-size: 2.5rem;
		margin-bottom: 0.5rem;
	}
	.prose h2 {
		margin-top: 2.5rem;
		border-bottom: 1px solid var(--secondary-bg);
		padding-bottom: 0.5rem;
	}
	.prose p {
		color: var(--text-primary);
	}
	.prose ul {
		list-style-type: '→ ';
		padding-left: 1.5rem;
		color: var(--text-primary);
	}
	.prose ul li::marker {
		color: var(--accent-primary);
	}
	.prose ul li {
		padding-left: 0.5rem;
		margin-bottom: 0.5rem;
	}
	.prose .italic-note {
		font-style: italic;
		color: var(--text-secondary);
		text-align: center;
		margin-top: 3rem;
	}
</style>