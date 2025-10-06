<script lang="ts">
  import { onMount } from 'svelte';
  import Hero from '$lib/components/Hero.svelte';
  import FeaturedReaders from '$lib/components/FeaturedReaders.svelte';
  import LiveStreams from '$lib/components/LiveStreams.svelte';
  import Services from '$lib/components/Services.svelte';
  import Testimonials from '$lib/components/Testimonials.svelte';

  let mounted = false;

  onMount(() => {
    mounted = true;
  });
</script>

<svelte:head>
  <title>SoulSeer - A Community of Gifted Psychics</title>
  <meta name="description" content="Connect with gifted psychics for ethical, compassionate spiritual guidance. Join our soul tribe for readings, live streams, and spiritual community." />
</svelte:head>

{#if mounted}
  <div class="relative">
    <!-- Hero Section -->
    <Hero />
    
    <!-- Featured Readers Section -->
    <section class="py-16 px-4">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl md:text-5xl font-alex-brush text-center mb-12 text-gradient">
          Our Gifted Readers
        </h2>
        <FeaturedReaders />
      </div>
    </section>

    <!-- Live Streams Section -->
    <section class="py-16 px-4 bg-mystical-purple/20">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl md:text-5xl font-alex-brush text-center mb-12 text-gradient">
          Live Spiritual Guidance
        </h2>
        <LiveStreams />
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-16 px-4">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl md:text-5xl font-alex-brush text-center mb-12 text-gradient">
          Our Services
        </h2>
        <Services />
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="py-16 px-4 bg-mystical-purple/10">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl md:text-5xl font-alex-brush text-center mb-12 text-gradient">
          What Our Community Says
        </h2>
        <Testimonials />
      </div>
    </section>
  </div>
{/if}
