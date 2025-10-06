import React from 'react';
import { Users, MessageCircle, Heart } from 'lucide-react';

const CommunityPage = () => {
  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-alex-brush mb-4 text-gradient">
            Soul Community
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Connect with like-minded souls, share experiences, and grow together on your spiritual journey.
          </p>
          
          <div className="card max-w-md mx-auto">
            <div className="w-16 h-16 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-mystical-pink" />
            </div>
            <h3 className="text-2xl font-alex-brush text-mystical-pink mb-4">Coming Soon</h3>
            <p className="text-gray-300">
              Our community features are being developed to create a safe, supportive space 
              for spiritual growth and connection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;
