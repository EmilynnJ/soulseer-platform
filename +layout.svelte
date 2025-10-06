<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import Navigation from '$lib/components/Navigation.svelte';
  import Footer from '$lib/components/Footer.svelte';

  let mounted = false;

  onMount(() => {
    mounted = true;
  });
</script>

<div class="min-h-screen flex flex-col cosmic-bg">
  {#if mounted}
    <Navigation />
    
    <main class="flex-1">
      <slot />
    </main>
    
    <Footer />
  {/if}
</div>

<style>
  :global(body) {
    overflow-x: hidden;
  }
</style>
