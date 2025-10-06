import React from 'react';
import { Radio, Eye, Gift, Users, Star } from 'lucide-react';

const LiveStreamsPage = () => {
  const liveStreams = [
    {
      id: 1,
      title: "Daily Tarot Guidance & Q&A",
      reader: "Luna Starweaver",
      viewers: 234,
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
      category: "Tarot",
      duration: "45 min",
      gifts: 127,
      description: "Join me for daily tarot insights and live readings for the community."
    },
    {
      id: 2,
      title: "Crystal Healing & Energy Cleansing",
      reader: "Sage Moonlight",
      viewers: 156,
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      category: "Healing",
      duration: "30 min",
      gifts: 89,
      description: "Experience the healing power of crystals in this interactive session."
    },
    {
      id: 3,
      title: "Astrology Forecast for the Week",
      reader: "Aurora Mystic",
      viewers: 89,
      thumbnail: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=300&fit=crop",
      category: "Astrology",
      duration: "60 min",
      gifts: 45,
      description: "Get insights into what the stars have in store for you this week."
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-alex-brush mb-4 text-gradient">
            Live Spiritual Guidance
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Join our gifted readers for live spiritual guidance, group readings, and interactive sessions. 
            Connect with our community and receive insights in real-time.
          </p>
        </div>

        {/* Live Streams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {liveStreams.map((stream) => (
            <div key={stream.id} className="card hover:scale-105 transition-transform duration-300 group cursor-pointer">
              {/* Stream Thumbnail */}
              <div className="relative mb-4">
                <img 
                  src={stream.thumbnail} 
                  alt={stream.title}
                  className="w-full h-40 object-cover rounded-lg"
                />
                
                {/* Live Badge */}
                <div className="absolute top-3 left-3">
                  <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 animate-pulse">
                    <Radio className="w-3 h-3" />
                    <span>LIVE</span>
                  </div>
                </div>

                {/* Duration */}
                <div className="absolute top-3 right-3">
                  <div className="bg-black/50 text-white px-2 py-1 rounded text-xs">
                    {stream.duration}
                  </div>
                </div>

                {/* Viewer Count */}
                <div className="absolute bottom-3 left-3">
                  <div className="bg-black/50 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{stream.viewers}</span>
                  </div>
                </div>

                {/* Gift Count */}
                <div className="absolute bottom-3 right-3">
                  <div className="bg-mystical-pink/80 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
                    <Gift className="w-3 h-3" />
                    <span>{stream.gifts}</span>
                  </div>
                </div>
              </div>

              {/* Stream Info */}
              <div className="space-y-3">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">{stream.title}</h4>
                  <p className="text-sm text-mystical-pink">by {stream.reader}</p>
                </div>

                <p className="text-sm text-gray-300">{stream.description}</p>

                <div className="flex items-center justify-between">
                  <span className="px-2 py-1 bg-mystical-purple/30 text-mystical-pink text-xs rounded-full border border-mystical-pink/20">
                    {stream.category}
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-gray-400">
                    <Users className="w-3 h-3" />
                    <span>{stream.viewers} watching</span>
                  </div>
                </div>

                <button className="btn-primary w-full py-2 text-sm">
                  Join Stream
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon Section */}
        <div className="mt-16 text-center">
          <div className="card max-w-2xl mx-auto">
            <div className="w-16 h-16 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Radio className="w-8 h-8 text-mystical-pink" />
            </div>
            <h3 className="text-2xl font-alex-brush text-mystical-pink mb-4">More Streams Coming Soon</h3>
            <p className="text-gray-300 mb-6">
              We're constantly adding new live streams and interactive sessions. 
              Follow your favorite readers to get notified when they go live.
            </p>
            <button className="btn-secondary">
              Browse Readers
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveStreamsPage;
