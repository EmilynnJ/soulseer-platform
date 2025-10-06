<script lang="ts">
  import { page } from '$app/stores';
  import { Menu, X, User, Star, MessageCircle, ShoppingBag, Users, Radio } from 'lucide-svelte';
  
  let mobileMenuOpen = false;
  
  const navItems = [
    { href: '/', label: 'Home', icon: Star },
    { href: '/readings', label: 'Readings', icon: MessageCircle },
    { href: '/live', label: 'Live', icon: Radio },
    { href: '/shop', label: 'Shop', icon: ShoppingBag },
    { href: '/community', label: 'Community', icon: Users },
  ];

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
  }
</script>

<nav class="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-mystical-pink/20">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <!-- Logo -->
      <div class="flex-shrink-0">
        <a href="/" class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center">
            <Star class="w-5 h-5 text-white" />
          </div>
          <span class="text-2xl font-alex-brush text-mystical-pink">SoulSeer</span>
        </a>
      </div>

      <!-- Desktop Navigation -->
      <div class="hidden md:block">
        <div class="ml-10 flex items-baseline space-x-4">
          {#each navItems as item}
            <a
              href={item.href}
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-1
                     {$page.url.pathname === item.href 
                       ? 'text-mystical-pink bg-mystical-pink/10' 
                       : 'text-gray-300 hover:text-mystical-pink hover:bg-mystical-pink/5'}"
            >
              <svelte:component this={item.icon} class="w-4 h-4" />
              <span>{item.label}</span>
            </a>
          {/each}
        </div>
      </div>

      <!-- User Menu -->
      <div class="hidden md:block">
        <div class="ml-4 flex items-center md:ml-6 space-x-3">
          <button class="btn-secondary py-2 px-4 text-sm">
            Sign In
          </button>
          <button class="btn-primary py-2 px-4 text-sm">
            Join Now
          </button>
        </div>
      </div>

      <!-- Mobile menu button -->
      <div class="md:hidden">
        <button
          on:click={toggleMobileMenu}
          class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-mystical-pink hover:bg-mystical-pink/10 focus:outline-none focus:ring-2 focus:ring-mystical-pink"
        >
          {#if mobileMenuOpen}
            <X class="w-6 h-6" />
          {:else}
            <Menu class="w-6 h-6" />
          {/if}
        </button>
      </div>
    </div>
  </div>

  <!-- Mobile Navigation Menu -->
  {#if mobileMenuOpen}
    <div class="md:hidden">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-effect border-t border-mystical-pink/20">
        {#each navItems as item}
          <a
            href={item.href}
            on:click={closeMobileMenu}
            class="block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 flex items-center space-x-2
                   {$page.url.pathname === item.href 
                     ? 'text-mystical-pink bg-mystical-pink/10' 
                     : 'text-gray-300 hover:text-mystical-pink hover:bg-mystical-pink/5'}"
          >
            <svelte:component this={item.icon} class="w-5 h-5" />
            <span>{item.label}</span>
          </a>
        {/each}
        
        <div class="pt-4 pb-3 border-t border-mystical-pink/20">
          <div class="flex flex-col space-y-2 px-3">
            <button class="btn-secondary py-2 px-4 text-sm w-full">
              Sign In
            </button>
            <button class="btn-primary py-2 px-4 text-sm w-full">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </div>
  {/if}
</nav>
