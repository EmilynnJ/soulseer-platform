<script lang="ts">
  import { Star, MessageCircle, Phone, Video, Clock } from 'lucide-svelte';

  // Mock data for featured readers
  const featuredReaders = [
    {
      id: 1,
      name: "Emilynn",
      title: "Founder & Psychic Medium",
      image: "https://i.postimg.cc/s2ds9RtC/FOUNDER.jpg",
      rating: 4.9,
      reviews: 1247,
      specialties: ["Tarot", "Mediumship", "Love & Relationships"],
      isOnline: true,
      pricePerMinute: 4.99,
      description: "Gifted psychic medium with over 15 years of experience helping souls find their path."
    },
    {
      id: 2,
      name: "Luna Starweaver",
      title: "Astrology Expert",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      rating: 4.8,
      reviews: 892,
      specialties: ["Astrology", "Crystal Healing", "Chakra Balancing"],
      isOnline: true,
      pricePerMinute: 3.99,
      description: "Celestial guide specializing in birth chart readings and cosmic energy alignment."
    },
    {
      id: 3,
      name: "Sage Moonlight",
      title: "Tarot Master",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      rating: 4.9,
      reviews: 1056,
      specialties: ["Tarot", "Dream Interpretation", "Past Life Readings"],
      isOnline: false,
      pricePerMinute: 5.99,
      description: "Intuitive tarot reader with a gift for revealing hidden truths and future possibilities."
    },
    {
      id: 4,
      name: "River Phoenix",
      title: "Energy Healer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      rating: 4.7,
      reviews: 634,
      specialties: ["Energy Healing", "Aura Reading", "Spiritual Guidance"],
      isOnline: true,
      pricePerMinute: 4.49,
      description: "Compassionate healer focused on clearing negative energy and restoring spiritual balance."
    }
  ];

  function renderStars(rating: number) {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('full');
    }
    if (hasHalfStar) {
      stars.push('half');
    }
    while (stars.length < 5) {
      stars.push('empty');
    }
    return stars;
  }
</script>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {#each featuredReaders as reader}
    <div class="card hover:scale-105 transition-transform duration-300 group">
      <!-- Reader Image -->
      <div class="relative mb-4">
        <img 
          src={reader.image} 
          alt={reader.name}
          class="w-full h-48 object-cover rounded-lg"
        />
        
        <!-- Online Status -->
        <div class="absolute top-3 right-3">
          <div class="flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium
                      {reader.isOnline ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'}">
            <div class="w-2 h-2 rounded-full {reader.isOnline ? 'bg-green-400' : 'bg-gray-400'}"></div>
            <span>{reader.isOnline ? 'Online' : 'Offline'}</span>
          </div>
        </div>

        <!-- Founder Badge -->
        {#if reader.name === "Emilynn"}
          <div class="absolute top-3 left-3">
            <div class="bg-mystical-gold/20 text-mystical-gold border border-mystical-gold/30 px-2 py-1 rounded-full text-xs font-medium">
              Founder
            </div>
          </div>
        {/if}
      </div>

      <!-- Reader Info -->
      <div class="space-y-3">
        <div>
          <h3 class="text-xl font-alex-brush text-mystical-pink mb-1">{reader.name}</h3>
          <p class="text-sm text-gray-400">{reader.title}</p>
        </div>

        <!-- Rating -->
        <div class="flex items-center space-x-2">
          <div class="flex items-center space-x-1">
            {#each renderStars(reader.rating) as star}
              <Star class="w-4 h-4 {star === 'full' ? 'text-mystical-gold fill-current' : star === 'half' ? 'text-mystical-gold' : 'text-gray-600'}" />
            {/each}
          </div>
          <span class="text-sm text-gray-300">{reader.rating}</span>
          <span class="text-sm text-gray-500">({reader.reviews})</span>
        </div>

        <!-- Specialties -->
        <div class="flex flex-wrap gap-1">
          {#each reader.specialties as specialty}
            <span class="px-2 py-1 bg-mystical-purple/30 text-mystical-pink text-xs rounded-full border border-mystical-pink/20">
              {specialty}
            </span>
          {/each}
        </div>

        <!-- Description -->
        <p class="text-sm text-gray-300 line-clamp-2">{reader.description}</p>

        <!-- Price -->
        <div class="flex items-center justify-between">
          <div class="text-lg font-semibold text-mystical-pink">
            ${reader.pricePerMinute}/min
          </div>
          <div class="flex items-center space-x-1 text-xs text-gray-400">
            <Clock class="w-3 h-3" />
            <span>Per minute</span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="space-y-2">
          {#if reader.isOnline}
            <div class="grid grid-cols-3 gap-1">
              <button class="btn-secondary py-2 px-2 text-xs flex items-center justify-center" title="Chat">
                <MessageCircle class="w-4 h-4" />
              </button>
              <button class="btn-secondary py-2 px-2 text-xs flex items-center justify-center" title="Call">
                <Phone class="w-4 h-4" />
              </button>
              <button class="btn-secondary py-2 px-2 text-xs flex items-center justify-center" title="Video">
                <Video class="w-4 h-4" />
              </button>
            </div>
            <button class="btn-primary w-full py-2 text-sm">
              Start Reading
            </button>
          {:else}
            <button class="btn-secondary w-full py-2 text-sm opacity-50 cursor-not-allowed">
              Currently Offline
            </button>
          {/if}
        </div>
      </div>
    </div>
  {/each}
</div>

<!-- View All Readers Button -->
<div class="text-center mt-12">
  <button class="btn-primary text-lg px-8 py-4">
    View All Readers
  </button>
</div>
