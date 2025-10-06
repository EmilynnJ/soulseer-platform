import React from 'react';
import { ShoppingBag, Star, Heart } from 'lucide-react';

const ShopPage = () => {
  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-alex-brush mb-4 text-gradient">
            Spiritual Marketplace
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Discover sacred tools, crystals, and spiritual products curated by our gifted readers.
          </p>
          
          <div className="card max-w-md mx-auto">
            <div className="w-16 h-16 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-mystical-pink" />
            </div>
            <h3 className="text-2xl font-alex-brush text-mystical-pink mb-4">Coming Soon</h3>
            <p className="text-gray-300">
              Our spiritual marketplace is being carefully curated with authentic, high-quality products 
              recommended by our readers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
