import React, { useState, useEffect } from 'react';
import { 
  Star, 
  MessageCircle, 
  Phone, 
  Video, 
  Clock,
  Filter,
  Search,
  SlidersHorizontal,
  Heart,
  Eye,
  Users
} from 'lucide-react';

const ReadersPage = () => {
  const [readers, setReaders] = useState([]);
  const [filteredReaders, setFilteredReaders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    specialty: '',
    priceRange: '',
    rating: '',
    availability: 'all'
  });
  const [showFilters, setShowFilters] = useState(false);

  // Mock readers data
  const mockReaders = [
    {
      id: 1,
      name: "Emilynn",
      title: "Founder & Psychic Medium",
      image: "https://i.postimg.cc/s2ds9RtC/FOUNDER.jpg",
      rating: 4.9,
      reviews: 1247,
      specialties: ["Tarot", "Mediumship", "Love & Relationships"],
      isOnline: true,
      isAvailable: true,
      chatRate: 4.99,
      voiceRate: 5.99,
      videoRate: 6.99,
      yearsExperience: 15,
      description: "Gifted psychic medium with over 15 years of experience helping souls find their path. I specialize in connecting with loved ones who have passed and providing clarity on life's most important decisions.",
      approach: "Compassionate and direct, I believe in delivering messages with love and honesty.",
      totalReadings: 2847,
      responseTime: "< 1 min",
      languages: ["English", "Spanish"],
      certifications: ["Certified Psychic Medium", "Reiki Master"],
      isFounder: true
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
      isAvailable: true,
      chatRate: 3.99,
      voiceRate: 4.99,
      videoRate: 5.99,
      yearsExperience: 12,
      description: "Celestial guide specializing in birth chart readings and cosmic energy alignment. I help you understand your soul's purpose through the wisdom of the stars.",
      approach: "I combine ancient astrological wisdom with modern insights to guide your journey.",
      totalReadings: 1456,
      responseTime: "< 2 min",
      languages: ["English"],
      certifications: ["Certified Astrologer", "Crystal Healer"]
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
      isAvailable: false,
      chatRate: 5.99,
      voiceRate: 6.99,
      videoRate: 7.99,
      yearsExperience: 18,
      description: "Intuitive tarot reader with a gift for revealing hidden truths and future possibilities. I help you navigate life's challenges with clarity and confidence.",
      approach: "Through the ancient art of tarot, I reveal the path that leads to your highest good.",
      totalReadings: 3241,
      responseTime: "< 3 min",
      languages: ["English", "French"],
      certifications: ["Master Tarot Reader", "Dream Analyst"]
    },
    {
      id: 4,
      name: "River Phoenix",
      title: "Spiritual Counselor",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      rating: 4.7,
      reviews: 634,
      specialties: ["Life Coaching", "Spiritual Guidance", "Energy Healing"],
      isOnline: true,
      isAvailable: true,
      chatRate: 4.49,
      voiceRate: 5.49,
      videoRate: 6.49,
      yearsExperience: 10,
      description: "Compassionate spiritual counselor helping you find inner peace and life direction. I combine intuitive guidance with practical wisdom.",
      approach: "I believe in empowering you to trust your own inner wisdom and intuition.",
      totalReadings: 987,
      responseTime: "< 2 min",
      languages: ["English"],
      certifications: ["Certified Life Coach", "Reiki Practitioner"]
    },
    {
      id: 5,
      name: "Aurora Mystic",
      title: "Love & Relationship Expert",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
      rating: 4.8,
      reviews: 723,
      specialties: ["Love & Relationships", "Twin Flames", "Soulmate Connections"],
      isOnline: true,
      isAvailable: false,
      chatRate: 4.99,
      voiceRate: 5.99,
      videoRate: 6.99,
      yearsExperience: 8,
      description: "Relationship specialist with a gift for seeing the heart's true desires. I help you navigate love, find your soulmate, and heal relationship wounds.",
      approach: "Love is the greatest force in the universe. I help you align with its power.",
      totalReadings: 1234,
      responseTime: "< 5 min",
      languages: ["English", "Italian"],
      certifications: ["Relationship Coach", "Heart Chakra Specialist"]
    },
    {
      id: 6,
      name: "Storm Raven",
      title: "Shamanic Healer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      rating: 4.9,
      reviews: 445,
      specialties: ["Shamanic Healing", "Animal Spirits", "Past Life Regression"],
      isOnline: false,
      isAvailable: false,
      chatRate: 6.99,
      voiceRate: 7.99,
      videoRate: 8.99,
      yearsExperience: 20,
      description: "Traditional shamanic healer connecting you with ancient wisdom and animal spirit guides. I help you heal trauma and reclaim your power.",
      approach: "Through ancient shamanic practices, I help you reconnect with your soul's truth.",
      totalReadings: 876,
      responseTime: "< 10 min",
      languages: ["English", "Native American"],
      certifications: ["Shamanic Practitioner", "Soul Retrieval Specialist"]
    }
  ];

  useEffect(() => {
    setReaders(mockReaders);
    setFilteredReaders(mockReaders);
  }, []);

  useEffect(() => {
    let filtered = readers;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(reader =>
        reader.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reader.specialties.some(specialty => 
          specialty.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Specialty filter
    if (filters.specialty) {
      filtered = filtered.filter(reader =>
        reader.specialties.includes(filters.specialty)
      );
    }

    // Price range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filtered = filtered.filter(reader =>
        reader.chatRate >= min && reader.chatRate <= max
      );
    }

    // Rating filter
    if (filters.rating) {
      filtered = filtered.filter(reader =>
        reader.rating >= parseFloat(filters.rating)
      );
    }

    // Availability filter
    if (filters.availability === 'online') {
      filtered = filtered.filter(reader => reader.isOnline);
    } else if (filters.availability === 'available') {
      filtered = filtered.filter(reader => reader.isAvailable);
    }

    setFilteredReaders(filtered);
  }, [searchTerm, filters, readers]);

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

  const specialties = [...new Set(mockReaders.flatMap(reader => reader.specialties))];

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-alex-brush mb-4 text-gradient">
            Our Gifted Readers
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Connect with compassionate spiritual guides who are here to help you find clarity, 
            healing, and direction on your soul's journey.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="card mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field w-full pl-10"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center space-x-2 px-4 py-3"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-mystical-pink/20">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Specialty Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Specialty
                  </label>
                  <select
                    value={filters.specialty}
                    onChange={(e) => setFilters({...filters, specialty: e.target.value})}
                    className="input-field w-full"
                  >
                    <option value="">All Specialties</option>
                    {specialties.map(specialty => (
                      <option key={specialty} value={specialty}>{specialty}</option>
                    ))}
                  </select>
                </div>

                {/* Price Range Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Price Range
                  </label>
                  <select
                    value={filters.priceRange}
                    onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                    className="input-field w-full"
                  >
                    <option value="">Any Price</option>
                    <option value="0-4">$0 - $4/min</option>
                    <option value="4-6">$4 - $6/min</option>
                    <option value="6-8">$6 - $8/min</option>
                    <option value="8-100">$8+/min</option>
                  </select>
                </div>

                {/* Rating Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Minimum Rating
                  </label>
                  <select
                    value={filters.rating}
                    onChange={(e) => setFilters({...filters, rating: e.target.value})}
                    className="input-field w-full"
                  >
                    <option value="">Any Rating</option>
                    <option value="4.5">4.5+ Stars</option>
                    <option value="4.7">4.7+ Stars</option>
                    <option value="4.8">4.8+ Stars</option>
                    <option value="4.9">4.9+ Stars</option>
                  </select>
                </div>

                {/* Availability Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Availability
                  </label>
                  <select
                    value={filters.availability}
                    onChange={(e) => setFilters({...filters, availability: e.target.value})}
                    className="input-field w-full"
                  >
                    <option value="all">All Readers</option>
                    <option value="online">Online Now</option>
                    <option value="available">Available Now</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-300">
            Showing {filteredReaders.length} of {readers.length} readers
          </p>
        </div>

        {/* Readers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredReaders.map((reader) => (
            <div key={reader.id} className="card hover:scale-105 transition-transform duration-300 group">
              {/* Reader Header */}
              <div className="relative mb-4">
                <img 
                  src={reader.image} 
                  alt={reader.name}
                  className="w-full h-48 object-cover rounded-lg"
                />
                
                {/* Status Badges */}
                <div className="absolute top-3 right-3 flex flex-col space-y-1">
                  {reader.isFounder && (
                    <div className="bg-mystical-gold/20 text-mystical-gold border border-mystical-gold/30 px-2 py-1 rounded-full text-xs font-medium">
                      Founder
                    </div>
                  )}
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                    reader.isOnline 
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                      : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${reader.isOnline ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                    <span>{reader.isOnline ? 'Online' : 'Offline'}</span>
                  </div>
                </div>

                {/* Favorite Button */}
                <button className="absolute top-3 left-3 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center hover:bg-mystical-pink/50 transition-colors duration-200">
                  <Heart className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Reader Info */}
              <div className="space-y-4">
                {/* Name and Title */}
                <div>
                  <h3 className="text-xl font-alex-brush text-mystical-pink mb-1">{reader.name}</h3>
                  <p className="text-sm text-gray-400">{reader.title}</p>
                </div>

                {/* Rating and Stats */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {renderStars(reader.rating)}
                    </div>
                    <span className="text-sm text-gray-300">{reader.rating}</span>
                    <span className="text-sm text-gray-500">({reader.reviews})</span>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-gray-400">
                    <Eye className="w-3 h-3" />
                    <span>{reader.totalReadings}</span>
                  </div>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-1">
                  {reader.specialties.slice(0, 3).map((specialty) => (
                    <span key={specialty} className="px-2 py-1 bg-mystical-purple/30 text-mystical-pink text-xs rounded-full border border-mystical-pink/20">
                      {specialty}
                    </span>
                  ))}
                  {reader.specialties.length > 3 && (
                    <span className="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs rounded-full border border-gray-500/20">
                      +{reader.specialties.length - 3}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-300 line-clamp-3">{reader.description}</p>

                {/* Experience and Response Time */}
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{reader.yearsExperience} years exp</span>
                  </div>
                  <div>Response: {reader.responseTime}</div>
                </div>

                {/* Pricing */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white/5 rounded-lg p-2">
                    <MessageCircle className="w-4 h-4 mx-auto mb-1 text-mystical-pink" />
                    <div className="text-xs text-gray-400">Chat</div>
                    <div className="text-sm font-semibold text-mystical-pink">${reader.chatRate}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <Phone className="w-4 h-4 mx-auto mb-1 text-mystical-pink" />
                    <div className="text-xs text-gray-400">Call</div>
                    <div className="text-sm font-semibold text-mystical-pink">${reader.voiceRate}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <Video className="w-4 h-4 mx-auto mb-1 text-mystical-pink" />
                    <div className="text-xs text-gray-400">Video</div>
                    <div className="text-sm font-semibold text-mystical-pink">${reader.videoRate}</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  {reader.isAvailable ? (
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
                    <>
                      <button className="btn-secondary w-full py-2 text-sm">
                        View Profile
                      </button>
                      <button className="btn-secondary w-full py-2 text-sm opacity-50 cursor-not-allowed">
                        {reader.isOnline ? 'Currently Busy' : 'Currently Offline'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredReaders.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-mystical-pink" />
            </div>
            <h3 className="text-xl font-alex-brush text-mystical-pink mb-2">No readers found</h3>
            <p className="text-gray-300 mb-4">Try adjusting your search or filters to find more readers.</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  specialty: '',
                  priceRange: '',
                  rating: '',
                  availability: 'all'
                });
              }}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadersPage;
