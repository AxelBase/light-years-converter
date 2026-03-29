<!-- src/routes/terms/+page.svelte -->
<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Terms and Conditions | Light Years to Kilometers Converter</title>
	<meta name="description" content="Read the Terms and Conditions for using the Light Years to Kilometers Converter." />
	<meta property="og:title" content="Terms and Conditions | Light Years to Kilometers Converter" />
	<meta property="og:description" content="Read the Terms and Conditions for using the Light Years to Kilometers Converter." />
	<meta property="og:url" content="{base}/terms" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Terms and Conditions</p>
	</div>

	<article class="prose">
		<h1>Terms and Conditions</h1>

		<p class="post-meta">Effective Date: March 28, 2026</p>

		<h2>1. Introduction</h2>
		<p>Welcome to the <strong>Light Years to Kilometers Converter</strong>. These Terms and Conditions govern your use of this free, client-side web utility. By accessing or using the tool, you agree to be bound by these terms. If you do not agree, please refrain from using the converter.</p>

		<h2>2. Description of Service</h2>
		<p>The Light Years to Kilometers Converter is a <strong>stateless, client-side</strong> web application that provides accurate bidirectional conversion between light years and kilometers with sixteen decimal places of precision. All processing occurs locally in your browser. We do not host, store, or transmit any user data.</p>

		<h2>3. Acceptable Use</h2>
		<p>You may use the converter for personal, educational, and professional astronomical calculations. You agree not to:</p>
		<ul>
			<li>Attempt to reverse engineer, modify, or distribute the underlying code without permission.</li>
			<li>Use the tool for any unlawful purpose.</li>
			<li>Attempt to overload or interfere with the proper functioning of the application.</li>
		</ul>

		<h2>4. Accuracy and Limitations</h2>
		<p>While we strive for maximum accuracy using the established constant of <strong>9,460,730,472,580.8 km per light year</strong>, the tool is provided <strong>as is</strong>. Results are intended for informational and educational purposes. We do not guarantee absolute precision for every possible use case, especially with extremely large numbers beyond standard JavaScript capabilities.</p>
		<p><em>Users should verify critical calculations with professional tools when required for scientific or commercial purposes.</em></p>

		<h2>5. Intellectual Property</h2>
		<p>The design, layout, and user interface of the converter are protected by copyright. You may not copy, reproduce, or create derivative works without explicit permission. The conversion logic itself is based on publicly known astronomical constants.</p>

		<h2>6. No Warranties</h2>
		<p>The tool is provided on an <strong>“as is” and “as available”</strong> basis without any warranties, express or implied. We do not warrant that the converter will be error-free, uninterrupted, or suitable for every purpose.</p>

		<h2>7. Limitation of Liability</h2>
		<p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the converter. This includes any loss of data, accuracy issues, or decisions made based on converted values.</p>

		<h2>8. Modifications to the Service</h2>
		<p>We reserve the right to modify, update, or discontinue the converter at any time without prior notice. Continued use after changes constitutes acceptance of the new terms.</p>

		<h2>9. Governing Law</h2>
		<p>These Terms and Conditions are governed by the laws of the jurisdiction in which the project is maintained. Any disputes shall be resolved in the appropriate courts of that jurisdiction.</p>

		<h2>10. Contact Us</h2>
		<p>If you have questions about these Terms and Conditions, please refer to the GitHub repository linked on the main page of the converter.</p>

		<p class="italic-note">By using the Light Years to Kilometers Converter, you acknowledge that you have read, understood, and agreed to these <strong>Terms and Conditions</strong>.</p>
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