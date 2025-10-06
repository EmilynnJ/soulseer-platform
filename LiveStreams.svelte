<script lang="ts">
  import { Eye, Users, Gift, Radio } from 'lucide-svelte';

  // Mock data for live streams
  const liveStreams = [
    {
      id: 1,
      title: "Daily Tarot Guidance",
      reader: "Luna Starweaver",
      viewers: 234,
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
      category: "Tarot",
      isLive: true,
      duration: "45 min",
      gifts: 127
    },
    {
      id: 2,
      title: "Crystal Healing Session",
      reader: "Sage Moonlight",
      viewers: 156,
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      category: "Healing",
      isLive: true,
      duration: "30 min",
      gifts: 89
    },
    {
      id: 3,
      title: "Astrology Q&A",
      reader: "River Phoenix",
      viewers: 89,
      thumbnail: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=300&fit=crop",
      category: "Astrology",
      isLive: true,
      duration: "1h 15min",
      gifts: 203
    }
  ];

  const upcomingStreams = [
    {
      id: 4,
      title: "Past Life Regression",
      reader: "Emilynn",
      scheduledTime: "8:00 PM EST",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
      category: "Mediumship"
    },
    {
      id: 5,
      title: "Love & Relationships Reading",
      reader: "Luna Starweaver",
      scheduledTime: "9:30 PM EST",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      category: "Love"
    }
  ];
</script>

<div class="space-y-12">
  <!-- Live Now Section -->
  <div>
    <div class="flex items-center space-x-3 mb-6">
      <div class="flex items-center space-x-2">
        <div class="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
        <h3 class="text-2xl font-alex-brush text-mystical-pink">Live Now</h3>
      </div>
      <div class="text-sm text-gray-400">
        {liveStreams.length} active streams
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each liveStreams as stream}
        <div class="card hover:scale-105 transition-transform duration-300 group cursor-pointer">
          <!-- Stream Thumbnail -->
          <div class="relative mb-4">
            <img 
              src={stream.thumbnail} 
              alt={stream.title}
              class="w-full h-40 object-cover rounded-lg"
            />
            
            <!-- Live Badge -->
            <div class="absolute top-3 left-3">
              <div class="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                <Radio class="w-3 h-3" />
                <span>LIVE</span>
              </div>
            </div>

            <!-- Duration -->
            <div class="absolute top-3 right-3">
              <div class="bg-black/50 text-white px-2 py-1 rounded text-xs">
                {stream.duration}
              </div>
            </div>

            <!-- Viewer Count -->
            <div class="absolute bottom-3 left-3">
              <div class="bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
                <Eye class="w-3 h-3" />
                <span>{stream.viewers}</span>
              </div>
            </div>

            <!-- Gift Count -->
            <div class="absolute bottom-3 right-3">
              <div class="bg-mystical-pink/80 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
                <Gift class="w-3 h-3" />
                <span>{stream.gifts}</span>
              </div>
            </div>
          </div>

          <!-- Stream Info -->
          <div class="space-y-3">
            <div>
              <h4 class="text-lg font-semibold text-white mb-1">{stream.title}</h4>
              <p class="text-sm text-mystical-pink">by {stream.reader}</p>
            </div>

            <div class="flex items-center justify-between">
              <span class="px-2 py-1 bg-mystical-purple/30 text-mystical-pink text-xs rounded-full border border-mystical-pink/20">
                {stream.category}
              </span>
              <div class="flex items-center space-x-1 text-xs text-gray-400">
                <Users class="w-3 h-3" />
                <span>{stream.viewers} watching</span>
              </div>
            </div>

            <button class="btn-primary w-full py-2 text-sm">
              Join Stream
            </button>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Upcoming Streams Section -->
  <div>
    <div class="flex items-center space-x-3 mb-6">
      <h3 class="text-2xl font-alex-brush text-mystical-pink">Upcoming Streams</h3>
      <div class="text-sm text-gray-400">
        {upcomingStreams.length} scheduled
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      {#each upcomingStreams as stream}
        <div class="card hover:scale-105 transition-transform duration-300 group cursor-pointer">
          <!-- Stream Thumbnail -->
          <div class="relative mb-4">
            <img 
              src={stream.thumbnail} 
              alt={stream.title}
              class="w-full h-32 object-cover rounded-lg opacity-80"
            />
            
            <!-- Scheduled Badge -->
            <div class="absolute top-3 left-3">
              <div class="bg-mystical-gold text-black px-2 py-1 rounded-full text-xs font-medium">
                Scheduled
              </div>
            </div>

            <!-- Time -->
            <div class="absolute bottom-3 right-3">
              <div class="bg-black/70 text-white px-2 py-1 rounded text-xs">
                {stream.scheduledTime}
              </div>
            </div>
          </div>

          <!-- Stream Info -->
          <div class="space-y-3">
            <div>
              <h4 class="text-lg font-semibold text-white mb-1">{stream.title}</h4>
              <p class="text-sm text-mystical-pink">by {stream.reader}</p>
            </div>

            <div class="flex items-center justify-between">
              <span class="px-2 py-1 bg-mystical-purple/30 text-mystical-pink text-xs rounded-full border border-mystical-pink/20">
                {stream.category}
              </span>
              <div class="text-xs text-gray-400">
                {stream.scheduledTime}
              </div>
            </div>

            <button class="btn-secondary w-full py-2 text-sm">
              Set Reminder
            </button>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- View All Streams Button -->
  <div class="text-center">
    <button class="btn-primary text-lg px-8 py-4">
      View All Streams
    </button>
  </div>
</div>
