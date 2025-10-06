import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, 
  Sparkles, 
  Moon, 
  MessageCircle, 
  Phone, 
  Video, 
  Clock,
  Eye,
  Users,
  Gift,
  Radio,
  Quote
} from 'lucide-react';

const HomePage = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
    }
  ];

  // Mock data for live streams
  const liveStreams = [
    {
      id: 1,
      title: "Daily Tarot Guidance",
      reader: "Luna Starweaver",
      viewers: 234,
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop",
      category: "Tarot",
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
      duration: "30 min",
      gifts: 89
    }
  ];

  // Mock testimonials
  const testimonials = [
    {
      id: 1,
      name: "Sarah M.",
      location: "California, USA",
      rating: 5,
      text: "Emilynn's reading was absolutely life-changing. She connected with my grandmother's spirit and provided the closure I desperately needed.",
      service: "Mediumship Reading",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Michael R.",
      location: "New York, USA",
      rating: 5,
      text: "Luna's astrology reading gave me such clarity about my career path. Her insights were spot-on and helped me make a major life decision.",
      service: "Astrology Reading",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-mystical-gold fill-current' : 'text-gray-600'
        }`}
      />
    ));
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-cosmic bg-cover bg-center bg-no-repeat opacity-30"></div>
        
        {/* Floating Elements */}
        {mounted && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 animate-float">
              <Star className="w-6 h-6 text-mystical-gold opacity-60" />
            </div>
            <div className="absolute top-1/3 right-1/4 animate-float" style={{animationDelay: '1s'}}>
              <Sparkles className="w-8 h-8 text-mystical-pink opacity-40" />
            </div>
            <div className="absolute bottom-1/3 left-1/3 animate-float" style={{animationDelay: '2s'}}>
              <Moon className="w-7 h-7 text-mystical-silver opacity-50" />
            </div>
            <div className="absolute top-1/2 right-1/3 animate-float" style={{animationDelay: '0.5s'}}>
              <Star className="w-5 h-5 text-mystical-gold opacity-70" />
            </div>
          </div>
        )}

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          {/* Main Header */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-alex-brush text-mystical-pink mb-8 animate-glow">
            SoulSeer
          </h1>

          {/* Hero Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <img 
                src="https://i.postimg.cc/tRLSgCPb/HERO-IMAGE-1.jpg" 
                alt="Mystical spiritual guidance" 
                className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-full mystical-glow border-4 border-mystical-pink/30"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-mystical-purple/20 to-transparent"></div>
            </div>
          </div>

          {/* Tagline */}
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-playfair text-white mb-8 leading-relaxed">
            A Community of <span className="text-gradient">Gifted Psychics</span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Connect with ethical, compassionate spiritual readers for genuine heart-centered guidance. 
            Join our soul tribe and discover clarity on your spiritual journey.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/readers" className="btn-primary text-lg px-8 py-4 w-full sm:w-auto">
              Start Your Reading
            </Link>
            <Link to="/readers" className="btn-secondary text-lg px-8 py-4 w-full sm:w-auto">
              Browse Readers
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="card text-center">
              <div className="text-3xl font-alex-brush text-mystical-pink mb-2">500+</div>
              <div className="text-gray-300">Gifted Readers</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-alex-brush text-mystical-pink mb-2">50K+</div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-alex-brush text-mystical-pink mb-2">24/7</div>
              <div className="text-gray-300">Available</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-mystical-pink rounded-full flex justify-center">
            <div className="w-1 h-3 bg-mystical-pink rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Featured Readers Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-alex-brush text-center mb-12 text-gradient">
            Our Gifted Readers
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredReaders.map((reader) => (
              <div key={reader.id} className="card hover:scale-105 transition-transform duration-300 group">
                {/* Reader Image */}
                <div className="relative mb-4">
                  <img 
                    src={reader.image} 
                    alt={reader.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  
                  {/* Online Status */}
                  <div className="absolute top-3 right-3">
                    <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                      reader.isOnline 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                        : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${reader.isOnline ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                      <span>{reader.isOnline ? 'Online' : 'Offline'}</span>
                    </div>
                  </div>

                  {/* Founder Badge */}
                  {reader.name === "Emilynn" && (
                    <div className="absolute top-3 left-3">
                      <div className="bg-mystical-gold/20 text-mystical-gold border border-mystical-gold/30 px-2 py-1 rounded-full text-xs font-medium">
                        Founder
                      </div>
                    </div>
                  )}
                </div>

                {/* Reader Info */}
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl font-alex-brush text-mystical-pink mb-1">{reader.name}</h3>
                    <p className="text-sm text-gray-400">{reader.title}</p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {renderStars(reader.rating)}
                    </div>
                    <span className="text-sm text-gray-300">{reader.rating}</span>
                    <span className="text-sm text-gray-500">({reader.reviews})</span>
                  </div>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1">
                    {reader.specialties.map((specialty) => (
                      <span key={specialty} className="px-2 py-1 bg-mystical-purple/30 text-mystical-pink text-xs rounded-full border border-mystical-pink/20">
                        {specialty}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-300 line-clamp-2">{reader.description}</p>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div className="text-lg font-semibold text-mystical-pink">
                      ${reader.pricePerMinute}/min
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>Per minute</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    {reader.isOnline ? (
                      <>
                        <div className="grid grid-cols-3 gap-1">
                          <button className="btn-secondary py-2 px-2 text-xs flex items-center justify-center" title="Chat">
                            <MessageCircle className="w-4 h-4" />
                          </button>
                          <button className="btn-secondary py-2 px-2 text-xs flex items-center justify-center" title="Call">
                            <Phone className="w-4 h-4" />
                          </button>
                          <button className="btn-secondary py-2 px-2 text-xs flex items-center justify-center" title="Video">
                            <Video className="w-4 h-4" />
                          </button>
                        </div>
                        <button className="btn-primary w-full py-2 text-sm">
                          Start Reading
                        </button>
                      </>
                    ) : (
                      <button className="btn-secondary w-full py-2 text-sm opacity-50 cursor-not-allowed">
                        Currently Offline
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Readers Button */}
          <div className="text-center mt-12">
            <Link to="/readers" className="btn-primary text-lg px-8 py-4">
              View All Readers
            </Link>
          </div>
        </div>
      </section>

      {/* Live Streams Section */}
      <section className="py-16 px-4 bg-mystical-purple/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-alex-brush text-center mb-12 text-gradient">
            Live Spiritual Guidance
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                    <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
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

          {/* View All Streams Button */}
          <div className="text-center mt-12">
            <Link to="/live" className="btn-primary text-lg px-8 py-4">
              View All Streams
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-alex-brush text-center mb-12 text-gradient">
            What Our Community Says
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="card hover:scale-105 transition-transform duration-300 group">
                {/* Quote Icon */}
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center mystical-glow">
                    <Quote className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Rating */}
                <div className="flex justify-center items-center space-x-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-300 text-center mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </blockquote>

                {/* Service Type */}
                <div className="text-center mb-4">
                  <span className="px-3 py-1 bg-mystical-purple/30 text-mystical-pink text-xs rounded-full border border-mystical-pink/20">
                    {testimonial.service}
                  </span>
                </div>

                {/* User Info */}
                <div className="flex items-center justify-center space-x-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-mystical-pink/30"
                  />
                  <div className="text-center">
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="card max-w-2xl mx-auto">
              <h3 className="text-3xl font-alex-brush text-mystical-pink mb-4">Ready to Begin Your Journey?</h3>
              <p className="text-gray-300 mb-6">Join thousands of souls who have found clarity and guidance through our gifted psychics.</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/readers" className="btn-primary px-8 py-3">
                  Start Your First Reading
                </Link>
                <Link to="/readers" className="btn-secondary px-8 py-3">
                  Browse Our Readers
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
