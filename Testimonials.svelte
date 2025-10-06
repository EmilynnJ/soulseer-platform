<script lang="ts">
  import { Star, Quote } from 'lucide-svelte';

  const testimonials = [
    {
      id: 1,
      name: "Sarah M.",
      location: "California, USA",
      rating: 5,
      text: "Emilynn's reading was absolutely life-changing. She connected with my grandmother's spirit and provided the closure I desperately needed. The accuracy was incredible.",
      service: "Mediumship Reading",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Michael R.",
      location: "New York, USA",
      rating: 5,
      text: "Luna's astrology reading gave me such clarity about my career path. Her insights about my birth chart were spot-on and helped me make a major life decision.",
      service: "Astrology Reading",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Jennifer L.",
      location: "Texas, USA",
      rating: 5,
      text: "The tarot reading with Sage was incredibly detailed and accurate. She picked up on things about my relationship that I hadn't even mentioned. Highly recommend!",
      service: "Tarot Reading",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "David K.",
      location: "Florida, USA",
      rating: 5,
      text: "River's energy healing session was transformative. I felt a shift in my energy immediately and have been sleeping better ever since. Amazing experience.",
      service: "Energy Healing",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "Amanda T.",
      location: "Oregon, USA",
      rating: 5,
      text: "I love the community aspect of SoulSeer. The live streams are so engaging and I've learned so much from watching different readers. It's like having a spiritual family.",
      service: "Live Streams",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 6,
      name: "Robert H.",
      location: "Colorado, USA",
      rating: 5,
      text: "The platform is so easy to use and the readers are genuine. I've tried other psychic services but SoulSeer feels different - more authentic and caring.",
      service: "Platform Experience",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
    }
  ];

  function renderStars(rating: number) {
    const stars = [];
    for (let i = 0; i < rating; i++) {
      stars.push('full');
    }
    while (stars.length < 5) {
      stars.push('empty');
    }
    return stars;
  }
</script>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {#each testimonials as testimonial}
    <div class="card hover:scale-105 transition-transform duration-300 group">
      <!-- Quote Icon -->
      <div class="flex justify-center mb-4">
        <div class="w-12 h-12 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center mystical-glow">
          <Quote class="w-6 h-6 text-white" />
        </div>
      </div>

      <!-- Rating -->
      <div class="flex justify-center items-center space-x-1 mb-4">
        {#each renderStars(testimonial.rating) as star}
          <Star class="w-5 h-5 text-mystical-gold fill-current" />
        {/each}
      </div>

      <!-- Testimonial Text -->
      <blockquote class="text-gray-300 text-center mb-6 leading-relaxed italic">
        "{testimonial.text}"
      </blockquote>

      <!-- Service Type -->
      <div class="text-center mb-4">
        <span class="px-3 py-1 bg-mystical-purple/30 text-mystical-pink text-xs rounded-full border border-mystical-pink/20">
          {testimonial.service}
        </span>
      </div>

      <!-- User Info -->
      <div class="flex items-center justify-center space-x-3">
        <img 
          src={testimonial.avatar} 
          alt={testimonial.name}
          class="w-12 h-12 rounded-full object-cover border-2 border-mystical-pink/30"
        />
        <div class="text-center">
          <div class="font-semibold text-white">{testimonial.name}</div>
          <div class="text-sm text-gray-400">{testimonial.location}</div>
        </div>
      </div>
    </div>
  {/each}
</div>

<!-- Stats Section -->
<div class="mt-16">
  <div class="card max-w-4xl mx-auto">
    <h3 class="text-3xl font-alex-brush text-mystical-pink text-center mb-8">Trusted by Thousands</h3>
    
    <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
      <div class="text-center">
        <div class="text-3xl md:text-4xl font-alex-brush text-mystical-pink mb-2">50,000+</div>
        <div class="text-gray-300 text-sm">Happy Clients</div>
      </div>
      
      <div class="text-center">
        <div class="text-3xl md:text-4xl font-alex-brush text-mystical-pink mb-2">4.9</div>
        <div class="text-gray-300 text-sm">Average Rating</div>
      </div>
      
      <div class="text-center">
        <div class="text-3xl md:text-4xl font-alex-brush text-mystical-pink mb-2">500+</div>
        <div class="text-gray-300 text-sm">Verified Readers</div>
      </div>
      
      <div class="text-center">
        <div class="text-3xl md:text-4xl font-alex-brush text-mystical-pink mb-2">1M+</div>
        <div class="text-gray-300 text-sm">Readings Completed</div>
      </div>
    </div>
  </div>
</div>

<!-- CTA Section -->
<div class="mt-16 text-center">
  <div class="card max-w-2xl mx-auto">
    <h3 class="text-3xl font-alex-brush text-mystical-pink mb-4">Ready to Begin Your Journey?</h3>
    <p class="text-gray-300 mb-6">Join thousands of souls who have found clarity and guidance through our gifted psychics.</p>
    
    <div class="flex flex-col sm:flex-row gap-4 justify-center">
      <button class="btn-primary px-8 py-3">
        Start Your First Reading
      </button>
      <button class="btn-secondary px-8 py-3">
        Browse Our Readers
      </button>
    </div>
  </div>
</div>
