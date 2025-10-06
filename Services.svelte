<script lang="ts">
  import { MessageCircle, Phone, Video, Radio, ShoppingBag, Users, Star, Clock } from 'lucide-svelte';

  const services = [
    {
      icon: MessageCircle,
      title: "Chat Readings",
      description: "Connect instantly with gifted psychics through secure text chat. Perfect for discreet guidance and detailed written insights.",
      features: ["Instant connection", "Written record", "Multimedia support", "End-to-end encryption"],
      startingPrice: "2.99",
      popular: false
    },
    {
      icon: Phone,
      title: "Voice Readings",
      description: "Experience the power of voice with our audio-only readings. Hear the emotion and energy in your reader's guidance.",
      features: ["Crystal clear audio", "Privacy focused", "Real-time connection", "Session recordings"],
      startingPrice: "3.99",
      popular: true
    },
    {
      icon: Video,
      title: "Video Readings",
      description: "Face-to-face spiritual guidance through high-quality video sessions. See your reader's expressions and energy.",
      features: ["HD video quality", "Screen sharing", "Visual demonstrations", "Personal connection"],
      startingPrice: "4.99",
      popular: false
    },
    {
      icon: Radio,
      title: "Live Streams",
      description: "Join live spiritual sessions with multiple viewers. Participate in group readings and send virtual gifts.",
      features: ["Group participation", "Virtual gifting", "Interactive chat", "Recorded sessions"],
      startingPrice: "Free",
      popular: false
    },
    {
      icon: ShoppingBag,
      title: "Spiritual Shop",
      description: "Discover digital guides, meditation audio, tarot spreads, and physical spiritual items from our gifted readers.",
      features: ["Digital downloads", "Physical products", "Reader creations", "Secure delivery"],
      startingPrice: "9.99",
      popular: false
    },
    {
      icon: Users,
      title: "Community",
      description: "Connect with like-minded souls in our spiritual community. Share experiences and learn from others.",
      features: ["Discussion forums", "Reader insights", "Topic-based groups", "Moderated content"],
      startingPrice: "Free",
      popular: false
    }
  ];
</script>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {#each services as service}
    <div class="card hover:scale-105 transition-transform duration-300 group relative">
      <!-- Popular Badge -->
      {#if service.popular}
        <div class="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div class="bg-mystical-gold text-black px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
            <Star class="w-3 h-3" />
            <span>Most Popular</span>
          </div>
        </div>
      {/if}

      <!-- Service Icon -->
      <div class="flex justify-center mb-6">
        <div class="w-16 h-16 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center mystical-glow">
          <svelte:component this={service.icon} class="w-8 h-8 text-white" />
        </div>
      </div>

      <!-- Service Info -->
      <div class="text-center space-y-4">
        <h3 class="text-2xl font-alex-brush text-mystical-pink">{service.title}</h3>
        
        <p class="text-gray-300 text-sm leading-relaxed">{service.description}</p>

        <!-- Features -->
        <div class="space-y-2">
          {#each service.features as feature}
            <div class="flex items-center space-x-2 text-sm text-gray-400">
              <div class="w-1.5 h-1.5 bg-mystical-pink rounded-full"></div>
              <span>{feature}</span>
            </div>
          {/each}
        </div>

        <!-- Pricing -->
        <div class="pt-4 border-t border-mystical-pink/20">
          <div class="flex items-center justify-center space-x-2">
            <span class="text-sm text-gray-400">Starting at</span>
            <span class="text-2xl font-bold text-mystical-pink">
              {service.startingPrice === "Free" ? "Free" : `$${service.startingPrice}`}
            </span>
            {#if service.startingPrice !== "Free"}
              <div class="flex items-center space-x-1 text-xs text-gray-500">
                <Clock class="w-3 h-3" />
                <span>/min</span>
              </div>
            {/if}
          </div>
        </div>

        <!-- CTA Button -->
        <div class="pt-4">
          {#if service.title === "Live Streams" || service.title === "Community"}
            <button class="btn-secondary w-full py-3">
              Explore {service.title}
            </button>
          {:else}
            <button class="btn-primary w-full py-3">
              Get Started
            </button>
          {/if}
        </div>
      </div>
    </div>
  {/each}
</div>

<!-- Additional Info Section -->
<div class="mt-16 text-center">
  <div class="card max-w-4xl mx-auto">
    <h3 class="text-3xl font-alex-brush text-mystical-pink mb-6">Why Choose SoulSeer?</h3>
    
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="text-center">
        <div class="w-12 h-12 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Star class="w-6 h-6 text-white" />
        </div>
        <h4 class="text-lg font-semibold text-white mb-2">Ethical Standards</h4>
        <p class="text-gray-300 text-sm">All our readers are vetted for authenticity and ethical practices. We prioritize genuine, heart-centered guidance.</p>
      </div>
      
      <div class="text-center">
        <div class="w-12 h-12 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users class="w-6 h-6 text-white" />
        </div>
        <h4 class="text-lg font-semibold text-white mb-2">Fair Revenue</h4>
        <p class="text-gray-300 text-sm">Our readers keep 70% of their earnings, ensuring they're motivated to provide the best possible service.</p>
      </div>
      
      <div class="text-center">
        <div class="w-12 h-12 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle class="w-6 h-6 text-white" />
        </div>
        <h4 class="text-lg font-semibold text-white mb-2">24/7 Support</h4>
        <p class="text-gray-300 text-sm">Our community and support team are available around the clock to help with any questions or concerns.</p>
      </div>
    </div>
  </div>
</div>
