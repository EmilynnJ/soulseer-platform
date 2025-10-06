import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown, 
  ChevronRight,
  MessageCircle,
  Mail,
  Phone,
  BookOpen,
  Shield,
  CreditCard,
  Users,
  Video,
  Star,
  Clock,
  HelpCircle
} from 'lucide-react';

const HelpCenterPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('getting-started');
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const categories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: BookOpen,
      description: 'Learn the basics of using SoulSeer'
    },
    {
      id: 'readings',
      title: 'Readings & Sessions',
      icon: Video,
      description: 'How to book and participate in readings'
    },
    {
      id: 'payments',
      title: 'Payments & Billing',
      icon: CreditCard,
      description: 'Payment methods, billing, and refunds'
    },
    {
      id: 'readers',
      title: 'For Readers',
      icon: Users,
      description: 'Information for spiritual readers'
    },
    {
      id: 'safety',
      title: 'Safety & Privacy',
      icon: Shield,
      description: 'Your safety and privacy on SoulSeer'
    },
    {
      id: 'technical',
      title: 'Technical Support',
      icon: HelpCircle,
      description: 'Troubleshooting and technical issues'
    }
  ];

  const faqs = {
    'getting-started': [
      {
        id: 1,
        question: 'How do I create an account on SoulSeer?',
        answer: 'Creating an account is simple! Click the "Sign Up" button and register with your email or social media account. You can also sign up using Google, Facebook, or Apple for faster access.'
      },
      {
        id: 2,
        question: 'What makes SoulSeer different from other psychic platforms?',
        answer: 'SoulSeer is founded by psychic medium Emilynn with a focus on ethical practices and fair compensation for readers. We offer a 70/30 revenue split in favor of readers, ensuring quality guidance while supporting our spiritual community.'
      },
      {
        id: 3,
        question: 'How do I find the right reader for me?',
        answer: 'Browse our reader directory and filter by specialty, price range, rating, and availability. Read their profiles, reviews, and specialties to find someone who resonates with your needs.'
      },
      {
        id: 4,
        question: 'What types of readings are available?',
        answer: 'We offer tarot readings, astrology consultations, mediumship sessions, love and relationship guidance, career advice, spiritual counseling, and more. Each reader specializes in different areas.'
      }
    ],
    'readings': [
      {
        id: 5,
        question: 'How do I book a reading?',
        answer: 'Simply browse our available readers, select one that resonates with you, and click "Start Reading" if they\'re online, or schedule a session if they\'re offline. You can choose between chat, voice, or video sessions.'
      },
      {
        id: 6,
        question: 'What are the different types of reading sessions?',
        answer: 'We offer three types: Text Chat (most affordable), Voice Call (audio only), and Video Call (face-to-face). Prices vary by reader and session type.'
      },
      {
        id: 7,
        question: 'How does per-minute billing work?',
        answer: 'You\'re charged per minute during active sessions. Billing starts when the reader accepts your session and stops when either party ends the call. You can see your balance and session cost in real-time.'
      },
      {
        id: 8,
        question: 'Can I get a refund if I\'m not satisfied?',
        answer: 'We offer a satisfaction guarantee for first-time users. If you\'re not satisfied with your first reading, contact our support team within 24 hours for a refund consideration.'
      },
      {
        id: 9,
        question: 'What happens if my connection drops during a session?',
        answer: 'If your connection drops, you have a 2-minute grace period to reconnect without additional charges. If you can\'t reconnect, you\'ll only be charged for the time you were connected.'
      }
    ],
    'payments': [
      {
        id: 10,
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers. All payments are processed securely through Stripe.'
      },
      {
        id: 11,
        question: 'How do I add funds to my account?',
        answer: 'Go to your dashboard and click "Add Funds." You can add any amount from $10 to $500. Funds are instantly available for readings and never expire.'
      },
      {
        id: 12,
        question: 'When am I charged for a reading?',
        answer: 'You\'re charged per minute during active sessions. Funds are deducted from your account balance in real-time. If your balance runs low, you\'ll receive warnings and can add funds instantly.'
      },
      {
        id: 13,
        question: 'Can I get a receipt for my purchases?',
        answer: 'Yes! All transactions are automatically recorded in your account. You can download receipts from your transaction history in the dashboard.'
      }
    ],
    'readers': [
      {
        id: 14,
        question: 'How do I become a reader on SoulSeer?',
        answer: 'Reader accounts are created by our admin team after a thorough application and verification process. We carefully vet all readers to ensure quality and authenticity.'
      },
      {
        id: 15,
        question: 'What is the revenue split for readers?',
        answer: 'Readers keep 70% of their earnings, with 30% going to the platform. This is one of the most generous splits in the industry, reflecting our commitment to fair compensation.'
      },
      {
        id: 16,
        question: 'How do I set my rates as a reader?',
        answer: 'Once approved, you can set different rates for chat, voice, and video sessions through your reader dashboard. You can adjust your rates at any time based on demand and experience.'
      },
      {
        id: 17,
        question: 'When do I get paid?',
        answer: 'Earnings are automatically paid out daily if your balance exceeds $15. Payments are processed through Stripe Connect directly to your bank account.'
      }
    ],
    'safety': [
      {
        id: 18,
        question: 'Is my personal information safe?',
        answer: 'Absolutely. We use end-to-end encryption for all communications and follow strict data protection protocols. Your personal information is never shared with readers or third parties.'
      },
      {
        id: 19,
        question: 'How do you verify your readers?',
        answer: 'All readers undergo identity verification, background checks, and skill assessments. We also monitor session quality and maintain strict community guidelines.'
      },
      {
        id: 20,
        question: 'What if I encounter inappropriate behavior?',
        answer: 'Report any inappropriate behavior immediately using the report button in your session or message interface. We take all reports seriously and investigate promptly.'
      },
      {
        id: 21,
        question: 'Are my sessions private and confidential?',
        answer: 'Yes, all sessions are completely private and confidential. We use secure, encrypted connections and do not record or store session content unless you specifically request it.'
      }
    ],
    'technical': [
      {
        id: 22,
        question: 'What devices and browsers are supported?',
        answer: 'SoulSeer works on all modern devices and browsers. For the best experience, we recommend Chrome, Firefox, Safari, or Edge on desktop, and our mobile-optimized site works great on phones and tablets.'
      },
      {
        id: 23,
        question: 'I\'m having trouble with video or audio during my session',
        answer: 'First, check your internet connection and browser permissions for camera/microphone. Try refreshing the page or switching to a different browser. Contact support if issues persist.'
      },
      {
        id: 24,
        question: 'Why can\'t I connect to a reading session?',
        answer: 'This could be due to browser restrictions, firewall settings, or network issues. Try disabling browser extensions, clearing cache, or using a different network. Our support team can help troubleshoot.'
      },
      {
        id: 25,
        question: 'The website is loading slowly or not working',
        answer: 'Try clearing your browser cache and cookies, disable browser extensions, or try a different browser. If problems persist, check our status page or contact support.'
      }
    ]
  };

  const allFAQs = Object.values(faqs).flat();
  const filteredFAQs = searchTerm 
    ? allFAQs.filter(faq => 
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : faqs[activeCategory] || [];

  const toggleFAQ = (faqId) => {
    setExpandedFAQ(expandedFAQ === faqId ? null : faqId);
  };

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-alex-brush mb-4 text-gradient">
            Help Center
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Find answers to your questions and get the support you need for your spiritual journey.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-10 py-3"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Categories Sidebar */}
          {!searchTerm && (
            <div className="lg:col-span-1">
              <div className="card sticky top-24">
                <h3 className="text-lg font-alex-brush text-mystical-pink mb-4">Categories</h3>
                <nav className="space-y-2">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`w-full text-left p-3 rounded-lg transition-colors duration-200 flex items-center space-x-3 ${
                          activeCategory === category.id
                            ? 'bg-mystical-pink text-white'
                            : 'text-gray-300 hover:bg-mystical-purple/30 hover:text-mystical-pink'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <div>
                          <div className="font-medium">{category.title}</div>
                          <div className="text-xs opacity-70">{category.description}</div>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          )}

          {/* FAQ Content */}
          <div className={searchTerm ? 'lg:col-span-4' : 'lg:col-span-3'}>
            {searchTerm && (
              <div className="mb-6">
                <h2 className="text-2xl font-alex-brush text-mystical-pink mb-2">
                  Search Results
                </h2>
                <p className="text-gray-300">
                  Found {filteredFAQs.length} result{filteredFAQs.length !== 1 ? 's' : ''} for "{searchTerm}"
                </p>
              </div>
            )}

            {!searchTerm && (
              <div className="mb-6">
                <h2 className="text-2xl font-alex-brush text-mystical-pink mb-2">
                  {categories.find(cat => cat.id === activeCategory)?.title}
                </h2>
                <p className="text-gray-300">
                  {categories.find(cat => cat.id === activeCategory)?.description}
                </p>
              </div>
            )}

            {/* FAQ Items */}
            <div className="space-y-4">
              {filteredFAQs.map((faq) => (
                <div key={faq.id} className="card">
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full text-left p-4 flex items-center justify-between hover:bg-mystical-purple/20 transition-colors duration-200"
                  >
                    <h3 className="font-medium text-white pr-4">{faq.question}</h3>
                    {expandedFAQ === faq.id ? (
                      <ChevronDown className="w-5 h-5 text-mystical-pink flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-mystical-pink flex-shrink-0" />
                    )}
                  </button>
                  
                  {expandedFAQ === faq.id && (
                    <div className="px-4 pb-4 border-t border-mystical-pink/20 mt-4 pt-4">
                      <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredFAQs.length === 0 && searchTerm && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-mystical-pink" />
                </div>
                <h3 className="text-xl font-alex-brush text-mystical-pink mb-2">No results found</h3>
                <p className="text-gray-300 mb-4">
                  We couldn't find any help articles matching your search.
                </p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="btn-primary"
                >
                  Browse All Categories
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Contact Support Section */}
        <div className="mt-16">
          <div className="card max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-alex-brush text-mystical-pink mb-4">
                Still Need Help?
              </h3>
              <p className="text-gray-300">
                Our support team is here to help you with any questions or issues you may have.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Live Chat */}
              <div className="text-center p-6 border border-mystical-pink/20 rounded-lg hover:bg-mystical-purple/20 transition-colors duration-200">
                <div className="w-12 h-12 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-6 h-6 text-mystical-pink" />
                </div>
                <h4 className="font-semibold text-white mb-2">Live Chat</h4>
                <p className="text-sm text-gray-300 mb-4">
                  Get instant help from our support team
                </p>
                <button className="btn-primary w-full">
                  Start Chat
                </button>
              </div>

              {/* Email Support */}
              <div className="text-center p-6 border border-mystical-pink/20 rounded-lg hover:bg-mystical-purple/20 transition-colors duration-200">
                <div className="w-12 h-12 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-mystical-pink" />
                </div>
                <h4 className="font-semibold text-white mb-2">Email Support</h4>
                <p className="text-sm text-gray-300 mb-4">
                  Send us a detailed message
                </p>
                <button className="btn-secondary w-full">
                  Send Email
                </button>
              </div>

              {/* Phone Support */}
              <div className="text-center p-6 border border-mystical-pink/20 rounded-lg hover:bg-mystical-purple/20 transition-colors duration-200">
                <div className="w-12 h-12 bg-mystical-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-mystical-pink" />
                </div>
                <h4 className="font-semibold text-white mb-2">Phone Support</h4>
                <p className="text-sm text-gray-300 mb-4">
                  Speak directly with our team
                </p>
                <button className="btn-secondary w-full">
                  Call Now
                </button>
              </div>
            </div>

            {/* Support Hours */}
            <div className="mt-8 text-center">
              <div className="flex items-center justify-center space-x-2 text-gray-300">
                <Clock className="w-4 h-4" />
                <span className="text-sm">
                  Support Hours: Monday - Friday, 9 AM - 6 PM PST
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenterPage;
