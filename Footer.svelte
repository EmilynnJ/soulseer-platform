<script lang="ts">
  import { Star, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-svelte';

  const footerLinks = {
    services: [
      { name: 'Chat Readings', href: '/readings/chat' },
      { name: 'Voice Readings', href: '/readings/voice' },
      { name: 'Video Readings', href: '/readings/video' },
      { name: 'Live Streams', href: '/live' },
      { name: 'Spiritual Shop', href: '/shop' }
    ],
    community: [
      { name: 'Discussion Forums', href: '/community/forums' },
      { name: 'Reader Insights', href: '/community/insights' },
      { name: 'Events', href: '/community/events' },
      { name: 'Blog', href: '/blog' },
      { name: 'Success Stories', href: '/testimonials' }
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'Reader Application', href: '/become-reader' },
      { name: 'Safety Guidelines', href: '/safety' },
      { name: 'Technical Support', href: '/support' }
    ],
    legal: [
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'End User Agreement', href: '/eula' },
      { name: 'Refund Policy', href: '/refunds' },
      { name: 'Code of Ethics', href: '/ethics' }
    ]
  };

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' }
  ];
</script>

<footer class="bg-mystical-purple/20 border-t border-mystical-pink/20 mt-20">
  <div class="max-w-7xl mx-auto px-4 py-16">
    <!-- Main Footer Content -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
      <!-- Brand Section -->
      <div class="lg:col-span-2">
        <div class="flex items-center space-x-2 mb-6">
          <div class="w-10 h-10 bg-gradient-to-br from-mystical-pink to-purple-600 rounded-full flex items-center justify-center">
            <Star class="w-6 h-6 text-white" />
          </div>
          <span class="text-3xl font-alex-brush text-mystical-pink">SoulSeer</span>
        </div>
        
        <p class="text-gray-300 mb-6 leading-relaxed">
          A community of gifted psychics dedicated to providing ethical, compassionate, and judgment-free spiritual guidance. 
          Join our soul tribe and discover clarity on your spiritual journey.
        </p>

        <!-- Contact Info -->
        <div class="space-y-3">
          <div class="flex items-center space-x-3 text-gray-300">
            <Mail class="w-4 h-4 text-mystical-pink" />
            <span class="text-sm">support@soulseer.com</span>
          </div>
          <div class="flex items-center space-x-3 text-gray-300">
            <Phone class="w-4 h-4 text-mystical-pink" />
            <span class="text-sm">1-800-SOUL-SEE</span>
          </div>
          <div class="flex items-center space-x-3 text-gray-300">
            <MapPin class="w-4 h-4 text-mystical-pink" />
            <span class="text-sm">Available Worldwide</span>
          </div>
        </div>
      </div>

      <!-- Services -->
      <div>
        <h3 class="text-lg font-alex-brush text-mystical-pink mb-4">Services</h3>
        <ul class="space-y-2">
          {#each footerLinks.services as link}
            <li>
              <a href={link.href} class="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Community -->
      <div>
        <h3 class="text-lg font-alex-brush text-mystical-pink mb-4">Community</h3>
        <ul class="space-y-2">
          {#each footerLinks.community as link}
            <li>
              <a href={link.href} class="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Support -->
      <div>
        <h3 class="text-lg font-alex-brush text-mystical-pink mb-4">Support</h3>
        <ul class="space-y-2">
          {#each footerLinks.support as link}
            <li>
              <a href={link.href} class="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Legal -->
      <div>
        <h3 class="text-lg font-alex-brush text-mystical-pink mb-4">Legal</h3>
        <ul class="space-y-2">
          {#each footerLinks.legal as link}
            <li>
              <a href={link.href} class="text-gray-300 hover:text-mystical-pink transition-colors duration-200 text-sm">
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>

    <!-- Newsletter Signup -->
    <div class="mt-12 pt-8 border-t border-mystical-pink/20">
      <div class="max-w-md mx-auto text-center">
        <h3 class="text-xl font-alex-brush text-mystical-pink mb-4">Stay Connected</h3>
        <p class="text-gray-300 text-sm mb-6">
          Get spiritual insights, reader spotlights, and exclusive offers delivered to your inbox.
        </p>
        
        <div class="flex space-x-2">
          <input 
            type="email" 
            placeholder="Enter your email"
            class="input-field flex-1 text-sm"
          />
          <button class="btn-primary px-6 py-3 text-sm">
            Subscribe
          </button>
        </div>
      </div>
    </div>

    <!-- Social Links & Copyright -->
    <div class="mt-12 pt-8 border-t border-mystical-pink/20">
      <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <!-- Social Links -->
        <div class="flex items-center space-x-4">
          <span class="text-gray-300 text-sm">Follow us:</span>
          {#each socialLinks as social}
            <a 
              href={social.href}
              class="w-8 h-8 bg-mystical-pink/20 rounded-full flex items-center justify-center hover:bg-mystical-pink/30 transition-colors duration-200"
              title={social.name}
            >
              <svelte:component this={social.icon} class="w-4 h-4 text-mystical-pink" />
            </a>
          {/each}
        </div>

        <!-- Copyright -->
        <div class="text-gray-400 text-sm text-center md:text-right">
          <p>&copy; 2024 SoulSeer. All rights reserved.</p>
          <p class="mt-1">Empowering souls through ethical spiritual guidance.</p>
        </div>
      </div>
    </div>

    <!-- Disclaimer -->
    <div class="mt-8 pt-6 border-t border-mystical-pink/20">
      <p class="text-gray-500 text-xs text-center leading-relaxed">
        <strong>Disclaimer:</strong> SoulSeer provides spiritual guidance and entertainment services. 
        Readings are for insight and guidance purposes only and should not replace professional advice for legal, 
        medical, financial, or psychological matters. You must be 18+ to use our services. 
        Results may vary and are not guaranteed.
      </p>
    </div>
  </div>
</footer>
