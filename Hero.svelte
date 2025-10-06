<script lang="ts">
  import { onMount } from 'svelte';
  import { Star, Sparkles, Moon } from 'lucide-svelte';

  let mounted = false;

  onMount(() => {
    mounted = true;
  });
</script>

<section class="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
  <!-- Background Elements -->
  <div class="absolute inset-0 bg-cosmic bg-cover bg-center bg-no-repeat opacity-30"></div>
  
  <!-- Floating Elements -->
  {#if mounted}
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/4 left-1/4 animate-float">
        <Star class="w-6 h-6 text-mystical-gold opacity-60" />
      </div>
      <div class="absolute top-1/3 right-1/4 animate-float" style="animation-delay: 1s;">
        <Sparkles class="w-8 h-8 text-mystical-pink opacity-40" />
      </div>
      <div class="absolute bottom-1/3 left-1/3 animate-float" style="animation-delay: 2s;">
        <Moon class="w-7 h-7 text-mystical-silver opacity-50" />
      </div>
      <div class="absolute top-1/2 right-1/3 animate-float" style="animation-delay: 0.5s;">
        <Star class="w-5 h-5 text-mystical-gold opacity-70" />
      </div>
    </div>
  {/if}

  <div class="relative z-10 text-center px-4 max-w-6xl mx-auto">
    <!-- Main Header -->
    <h1 class="text-6xl md:text-8xl lg:text-9xl font-alex-brush text-mystical-pink mb-8 animate-glow">
      SoulSeer
    </h1>

    <!-- Hero Image -->
    <div class="mb-8 flex justify-center">
      <div class="relative">
        <img 
          src="https://i.postimg.cc/tRLSgCPb/HERO-IMAGE-1.jpg" 
          alt="Mystical spiritual guidance" 
          class="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-full mystical-glow border-4 border-mystical-pink/30"
        />
        <div class="absolute inset-0 rounded-full bg-gradient-to-t from-mystical-purple/20 to-transparent"></div>
      </div>
    </div>

    <!-- Tagline -->
    <h2 class="text-2xl md:text-4xl lg:text-5xl font-playfair text-white mb-8 leading-relaxed">
      A Community of <span class="text-gradient">Gifted Psychics</span>
    </h2>

    <!-- Description -->
    <p class="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
      Connect with ethical, compassionate spiritual readers for genuine heart-centered guidance. 
      Join our soul tribe and discover clarity on your spiritual journey.
    </p>

    <!-- CTA Buttons -->
    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <button class="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
        Start Your Reading
      </button>
      <button class="btn-secondary text-lg px-8 py-4 w-full sm:w-auto">
        Browse Readers
      </button>
    </div>

    <!-- Stats -->
    <div class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
      <div class="card text-center">
        <div class="text-3xl font-alex-brush text-mystical-pink mb-2">500+</div>
        <div class="text-gray-300">Gifted Readers</div>
      </div>
      <div class="card text-center">
        <div class="text-3xl font-alex-brush text-mystical-pink mb-2">50K+</div>
        <div class="text-gray-300">Happy Clients</div>
      </div>
      <div class="card text-center">
        <div class="text-3xl font-alex-brush text-mystical-pink mb-2">24/7</div>
        <div class="text-gray-300">Available</div>
      </div>
    </div>
  </div>

  <!-- Scroll Indicator -->
  <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
    <div class="w-6 h-10 border-2 border-mystical-pink rounded-full flex justify-center">
      <div class="w-1 h-3 bg-mystical-pink rounded-full mt-2 animate-pulse"></div>
    </div>
  </div>
</section>
