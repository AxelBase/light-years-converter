<script>
    import { fly, fade, slide } from 'svelte/transition';
    import { onMount } from 'svelte';
    import { browser } from '$app/environment';
    import Worker from '$lib/converterWorker.js?worker';

    let ly = '';
    let km = '';
    let worker = null;
    let workerReady = false;
    let useScientific = false;
    let useFormatting = true;
    let activeField = 'ly';

    const LY_TO_KM = "9460730472580.8";

    onMount(() => {
        if (browser) {
            worker = new Worker();
            worker.onmessage = (e) => {
                if (!e.data.success) return;
                const result = formatOutput(e.data.result);
                if (activeField === 'ly') km = result;
                else ly = result;
            };
            workerReady = true;
        }
    });

    // Formatting & Logic (Untouched as requested)
    function clean(input) { return input.replace(/[, ]+/g, ''); }
    function addCommas(str) {
        let [i, d] = str.split('.');
        i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return d ? i + '.' + d : i;
    }
    function formatOutput(str) {
        if (useScientific) return parseFloat(str).toExponential(10);
        return useFormatting ? addCommas(str) : str;
    }
    function compute(type, value) {
        if (!value || !workerReady) return;
        worker.postMessage({ type, value: clean(value), factor: LY_TO_KM });
    }
    function handleLy() { activeField = 'ly'; compute('lyToKm', ly); }
    function handleKm() { activeField = 'km'; compute('kmToLy', km); }
    function reset() { ly = ''; km = ''; }
    async function copy(text) {
        if (browser) await navigator.clipboard.writeText(clean(text));
    }
</script>

<div class="container py-5" in:fade={{ duration: 1000 }}>
    <section id="home" class="row justify-content-center mb-5">
        <div class="col-lg-10 col-xl-9 text-center">
            <h1 class="display-3 fw-bold mb-3 text-gradient">LY ↔ km Converter</h1>
            <p class="lead text-muted mb-5">Interstellar precision at your fingertips.</p>
            
            <div class="glass-card p-5" in:fly={{ y: 50, duration: 800 }}>
                <div class="d-flex justify-content-center gap-5 mb-4 fw-bold text-brand">
                    <label class="d-flex align-items-center gap-2 pointer">
                        <input type="checkbox" bind:checked={useFormatting} on:change={handleLy}> Formatted
                    </label>
                    <label class="d-flex align-items-center gap-2 pointer">
                        <input type="checkbox" bind:checked={useScientific} on:change={handleLy}> Scientific
                    </label>
                </div>

                <div class="mb-4">
                    <span class="badge bg-brand mb-2">Light Years (LY)</span>
                    <textarea 
                        class="wrap-input" 
                        bind:value={ly} 
                        on:input={handleLy} 
                        placeholder="Enter value..."></textarea>
                    <button class="btn btn-sm text-brand mt-2 fw-bold" on:click={() => copy(ly)}>
                        <i class="bi bi-clipboard"></i> Copy
                    </button>
                </div>

                <div class="fs-1 text-brand my-2 animate-bounce">⇅</div>

                <div class="mb-4">
                    <span class="badge bg-brand mb-2">Kilometers (km)</span>
                    <textarea 
                        class="wrap-input" 
                        bind:value={km} 
                        on:input={handleKm} 
                        placeholder="Conversion result..."></textarea>
                    <button class="btn btn-sm text-brand mt-2 fw-bold" on:click={() => copy(km)}>
                        <i class="bi bi-clipboard"></i> Copy
                    </button>
                </div>

                <button class="btn bg-brand text-white btn-bouncy px-5 py-3 fs-5" on:click={reset}>
                    Reset Space-Time
                </button>
            </div>
        </div>
    </section>

    <section id="about" class="py-5" in:fly={{ y: 30, delay: 200 }}>
        <div class="glass-card p-4 border-0">
            <h2 class="text-brand fw-bold mb-3">About the Utility</h2>
            <p>AxelBase uses arbitrary-precision math via Web Workers to ensure that your interstellar calculations remain accurate to 16 decimal places, even when dealing with numbers that would overflow standard calculators.</p>
        </div>
    </section>

    <section id="how-to-use" class="py-5" in:fly={{ y: 30, delay: 400 }}>
        <h2 class="text-brand fw-bold mb-4 text-center">How to Use</h2>
        <div class="row g-4 text-center">
            <div class="col-md-4">
                <div class="glass-card p-4 h-100">
                    <div class="fs-1 mb-2">🚀</div>
                    <h5>Input</h5>
                    <p class="small text-muted">Enter a number or scientific notation (e.g., 1e12) in either field.</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="glass-card p-4 h-100">
                    <div class="fs-1 mb-2">⚙️</div>
                    <h5>Process</h5>
                    <p class="small text-muted">Our background worker handles the heavy lifting without freezing your tab.</p>
                </div>
            </div>
            <div class="col-md-4">
                <div class="glass-card p-4 h-100">
                    <div class="fs-1 mb-2">✨</div>
                    <h5>Output</h5>
                    <p class="small text-muted">Copy your result formatted with commas or in scientific notation.</p>
                </div>
            </div>
        </div>
    </section>

    <section id="faq" class="py-5 mb-5" in:fly={{ y: 30, delay: 600 }}>
        <div class="glass-card p-4 border-0">
            <h2 class="text-brand fw-bold mb-3">FAQ</h2>
            <div class="mb-3">
                <h6 class="fw-bold">How big can the numbers be?</h6>
                <p class="text-muted">Thanks to BigInt integration, we can handle values exceeding the total number of atoms in the observable universe.</p>
            </div>
        </div>
    </section>
</div>

<style>
    .text-gradient {
        background: linear-gradient(135deg, var(--color-brand), #ff69b4);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }
    .pointer { cursor: pointer; }
    .animate-bounce { animation: bounce 2s infinite; }
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
        40% {transform: translateY(-10px);}
        60% {transform: translateY(-5px);}
    }
</style>