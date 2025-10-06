import React, { useState } from 'react';
import { 
  FileText, 
  Shield, 
  Scale, 
  Users,
  Eye,
  Download,
  Calendar,
  ChevronRight
} from 'lucide-react';

const PoliciesPage = () => {
  const [activePolicy, setActivePolicy] = useState('terms');

  const policies = [
    {
      id: 'terms',
      title: 'Terms of Service',
      icon: FileText,
      lastUpdated: '2024-01-01',
      description: 'Our terms and conditions for using SoulSeer'
    },
    {
      id: 'privacy',
      title: 'Privacy Policy',
      icon: Shield,
      lastUpdated: '2024-01-01',
      description: 'How we collect, use, and protect your personal information'
    },
    {
      id: 'community',
      title: 'Community Guidelines',
      icon: Users,
      lastUpdated: '2024-01-01',
      description: 'Rules and guidelines for our spiritual community'
    },
    {
      id: 'reader-agreement',
      title: 'Reader Agreement',
      icon: Scale,
      lastUpdated: '2024-01-01',
      description: 'Terms and conditions for spiritual readers on our platform'
    }
  ];

  const policyContent = {
    'terms': {
      title: 'Terms of Service',
      sections: [
        {
          title: '1. Acceptance of Terms',
          content: `By accessing and using SoulSeer ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.

These Terms of Service ("Terms") govern your use of our website located at soulseer.com (the "Service") operated by SoulSeer ("us", "we", or "our"). Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms.`
        },
        {
          title: '2. Description of Service',
          content: `SoulSeer is a platform that connects clients with verified spiritual readers for psychic readings, tarot consultations, astrology readings, and other spiritual guidance services. Our services include:

• Live chat, voice, and video reading sessions
• Live streaming spiritual guidance
• Community forums and messaging
• Digital and physical spiritual products marketplace
• Educational content and resources`
        },
        {
          title: '3. User Accounts',
          content: `To access certain features of the Service, you must register for an account. When you create an account, you must provide information that is accurate, complete, and current at all times.

You are responsible for safeguarding the password and for all activities that occur under your account. You agree not to disclose your password to any third party and to take sole responsibility for activities under your account.`
        },
        {
          title: '4. Payment Terms',
          content: `SoulSeer operates on a pay-per-minute billing system for reading sessions. Rates are set by individual readers and clearly displayed before sessions begin.

• All payments are processed securely through Stripe
• You must maintain sufficient account balance for sessions
• Refunds are subject to our refund policy
• Platform commission is 30% of reading fees`
        },
        {
          title: '5. User Conduct',
          content: `You agree not to use the Service to:

• Violate any applicable laws or regulations
• Transmit any harmful, threatening, abusive, or defamatory content
• Impersonate any person or entity
• Interfere with or disrupt the Service
• Attempt to gain unauthorized access to the Service
• Use the Service for any commercial purpose without our consent`
        },
        {
          title: '6. Intellectual Property',
          content: `The Service and its original content, features, and functionality are and will remain the exclusive property of SoulSeer and its licensors. The Service is protected by copyright, trademark, and other laws.`
        },
        {
          title: '7. Disclaimer',
          content: `Spiritual readings and guidance provided through SoulSeer are for entertainment purposes only. While our readers are experienced and verified, we cannot guarantee the accuracy of any reading or prediction.

You acknowledge that spiritual readings are subjective and should not be used as a substitute for professional advice in legal, financial, medical, or other matters.`
        },
        {
          title: '8. Limitation of Liability',
          content: `In no event shall SoulSeer, its directors, employees, partners, agents, suppliers, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service.`
        },
        {
          title: '9. Termination',
          content: `We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.

Upon termination, your right to use the Service will cease immediately.`
        },
        {
          title: '10. Changes to Terms',
          content: `We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.`
        }
      ]
    },
    'privacy': {
      title: 'Privacy Policy',
      sections: [
        {
          title: '1. Information We Collect',
          content: `We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support.

Personal Information:
• Name, email address, phone number
• Payment information (processed securely through Stripe)
• Profile information and preferences
• Communication history and session transcripts

Automatically Collected Information:
• Device information and IP address
• Usage data and analytics
• Cookies and similar technologies`
        },
        {
          title: '2. How We Use Your Information',
          content: `We use the information we collect to:

• Provide, maintain, and improve our services
• Process transactions and send related information
• Send you technical notices and support messages
• Respond to your comments and questions
• Monitor and analyze trends and usage
• Detect and prevent fraudulent transactions
• Comply with legal obligations`
        },
        {
          title: '3. Information Sharing',
          content: `We do not sell, trade, or otherwise transfer your personal information to third parties except:

• With your explicit consent
• To trusted service providers who assist in operating our platform
• When required by law or to protect our rights
• In connection with a business transfer or acquisition

Reader-Client Communications:
• Session content is private between you and your chosen reader
• We do not monitor or record private sessions
• Transcripts are only saved if requested by users`
        },
        {
          title: '4. Data Security',
          content: `We implement appropriate security measures to protect your personal information:

• End-to-end encryption for sensitive communications
• Secure payment processing through PCI-compliant providers
• Regular security audits and monitoring
• Access controls and employee training
• Data backup and recovery procedures`
        },
        {
          title: '5. Your Rights',
          content: `You have the right to:

• Access and update your personal information
• Delete your account and associated data
• Opt-out of marketing communications
• Request a copy of your data
• Lodge a complaint with supervisory authorities

For EU residents, additional GDPR rights apply including data portability and the right to be forgotten.`
        },
        {
          title: '6. Cookies and Tracking',
          content: `We use cookies and similar technologies to:

• Remember your preferences and settings
• Analyze site traffic and usage patterns
• Provide personalized content and recommendations
• Ensure security and prevent fraud

You can control cookie settings through your browser preferences.`
        },
        {
          title: '7. International Transfers',
          content: `Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your data during international transfers.`
        },
        {
          title: '8. Children Privacy',
          content: `Our Service is not intended for children under 18. We do not knowingly collect personal information from children under 18. If we become aware that we have collected personal information from a child under 18, we will take steps to remove that information.`
        },
        {
          title: '9. Changes to Privacy Policy',
          content: `We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.`
        }
      ]
    },
    'community': {
      title: 'Community Guidelines',
      sections: [
        {
          title: '1. Our Community Values',
          content: `SoulSeer is built on principles of respect, authenticity, and spiritual growth. Our community guidelines ensure a safe, supportive environment for all members.

Core Values:
• Respect for all spiritual paths and beliefs
• Compassionate and non-judgmental communication
• Authenticity and honesty in all interactions
• Support for personal growth and healing
• Protection of vulnerable community members`
        },
        {
          title: '2. Acceptable Behavior',
          content: `We encourage:

• Respectful dialogue and constructive feedback
• Sharing personal experiences and insights
• Supporting fellow community members
• Asking questions with genuine curiosity
• Celebrating diversity in spiritual practices
• Maintaining appropriate boundaries in all interactions`
        },
        {
          title: '3. Prohibited Content and Behavior',
          content: `The following are strictly prohibited:

• Harassment, bullying, or intimidation
• Hate speech or discrimination
• Explicit sexual content or solicitation
• Spam, scams, or fraudulent activities
• Sharing personal contact information publicly
• Impersonating others or creating fake accounts
• Promoting illegal activities or substances
• Medical, legal, or financial advice without proper credentials`
        },
        {
          title: '4. Reader Standards',
          content: `Spiritual readers on SoulSeer must:

• Provide honest, authentic guidance
• Respect client confidentiality
• Maintain professional boundaries
• Avoid making guarantees about future outcomes
• Refrain from requesting personal contact information
• Report any concerning client behavior
• Participate in ongoing education and development`
        },
        {
          title: '5. Client Responsibilities',
          content: `Clients are expected to:

• Treat readers with respect and courtesy
• Provide honest information for accurate readings
• Understand that readings are for guidance, not absolute predictions
• Respect readers' time and expertise
• Leave honest, constructive reviews
• Report any inappropriate reader behavior`
        },
        {
          title: '6. Content Moderation',
          content: `We actively moderate content to maintain community standards:

• Automated systems detect potentially harmful content
• Human moderators review reported content
• Community members can report violations
• Violations may result in warnings, suspensions, or permanent bans
• Appeals process available for moderation decisions`
        },
        {
          title: '7. Reporting Violations',
          content: `If you encounter behavior that violates our guidelines:

• Use the report button on posts or profiles
• Contact our support team directly
• Provide specific details about the violation
• Include screenshots or evidence when possible
• We investigate all reports promptly and confidentially`
        },
        {
          title: '8. Consequences for Violations',
          content: `Violations may result in:

• Warning and education about guidelines
• Temporary suspension of account privileges
• Permanent ban from the platform
• Removal of content or reviews
• Forfeiture of account balance in severe cases

We reserve the right to take immediate action for serious violations.`
        }
      ]
    },
    'reader-agreement': {
      title: 'Reader Agreement',
      sections: [
        {
          title: '1. Reader Qualification and Verification',
          content: `To become a reader on SoulSeer, you must:

• Complete our comprehensive application process
• Provide valid identification and background verification
• Demonstrate spiritual reading abilities through our assessment
• Agree to ongoing quality monitoring and feedback
• Maintain professional standards and ethical practices
• Participate in required training and development programs`
        },
        {
          title: '2. Revenue Sharing and Payments',
          content: `SoulSeer operates on a 70/30 revenue split:

• Readers receive 70% of session fees
• Platform retains 30% for operational costs
• Daily automatic payouts for balances over $15
• Payments processed through Stripe Connect
• Tax documentation provided annually
• Transparent earnings tracking in reader dashboard`
        },
        {
          title: '3. Setting Rates and Availability',
          content: `As a reader, you have control over:

• Setting individual rates for chat, voice, and video sessions
• Managing your availability schedule
• Taking breaks or going offline as needed
• Adjusting rates based on demand and experience
• Offering promotional rates or special packages
• Declining sessions that don't align with your expertise`
        },
        {
          title: '4. Professional Standards',
          content: `All readers must maintain:

• Honest, authentic spiritual guidance
• Professional demeanor in all interactions
• Confidentiality of client information
• Appropriate boundaries with clients
• Timely responses to session requests
• Quality service that reflects well on the platform
• Continuous improvement of skills and knowledge`
        },
        {
          title: '5. Session Guidelines',
          content: `During reading sessions:

• Provide genuine insights based on your abilities
• Avoid making absolute predictions about the future
• Respect client privacy and confidentiality
• Maintain appropriate session length and pacing
• End sessions professionally and courteously
• Encourage clients to make their own decisions
• Refer clients to appropriate professionals when needed`
        },
        {
          title: '6. Content and Marketing',
          content: `Readers may:

• Create and share educational content
• Participate in live streaming events
• Offer digital products through our marketplace
• Build their personal brand within platform guidelines
• Engage with the community through forums and discussions
• Promote their services within SoulSeer's ecosystem`
        },
        {
          title: '7. Quality Assurance',
          content: `We maintain quality through:

• Regular monitoring of session feedback and ratings
• Mystery client evaluations
• Peer review and mentorship programs
• Continuing education requirements
• Performance improvement plans when needed
• Recognition and rewards for exceptional service`
        },
        {
          title: '8. Termination and Suspension',
          content: `Reader agreements may be terminated for:

• Violation of community guidelines or terms of service
• Consistently poor performance or client feedback
• Fraudulent or unethical behavior
• Failure to maintain required standards
• Voluntary resignation from the platform

We provide fair warning and improvement opportunities before termination.`
        }
      ]
    }
  };

  const currentPolicy = policyContent[activePolicy];

  return (
    <div className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-alex-brush mb-4 text-gradient">
            Legal & Policies
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Important information about your rights, responsibilities, and our commitment to your privacy and safety.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Policy Navigation */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h3 className="text-lg font-alex-brush text-mystical-pink mb-4">Documents</h3>
              <nav className="space-y-2">
                {policies.map((policy) => {
                  const Icon = policy.icon;
                  return (
                    <button
                      key={policy.id}
                      onClick={() => setActivePolicy(policy.id)}
                      className={`w-full text-left p-3 rounded-lg transition-colors duration-200 ${
                        activePolicy === policy.id
                          ? 'bg-mystical-pink text-white'
                          : 'text-gray-300 hover:bg-mystical-purple/30 hover:text-mystical-pink'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-5 h-5" />
                        <div className="flex-1">
                          <div className="font-medium">{policy.title}</div>
                          <div className="text-xs opacity-70 flex items-center space-x-1 mt-1">
                            <Calendar className="w-3 h-3" />
                            <span>Updated {policy.lastUpdated}</span>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </button>
                  );
                })}
              </nav>

              {/* Download Options */}
              <div className="mt-6 pt-6 border-t border-mystical-pink/20">
                <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* Policy Content */}
          <div className="lg:col-span-3">
            <div className="card">
              {/* Policy Header */}
              <div className="mb-8 pb-6 border-b border-mystical-pink/20">
                <h2 className="text-3xl font-alex-brush text-mystical-pink mb-2">
                  {currentPolicy.title}
                </h2>
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>Last updated: {policies.find(p => p.id === activePolicy)?.lastUpdated}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>Effective immediately</span>
                  </div>
                </div>
              </div>

              {/* Policy Sections */}
              <div className="space-y-8">
                {currentPolicy.sections.map((section, index) => (
                  <div key={index}>
                    <h3 className="text-xl font-semibold text-white mb-4">
                      {section.title}
                    </h3>
                    <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                      {section.content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact Information */}
              <div className="mt-12 pt-8 border-t border-mystical-pink/20">
                <div className="bg-mystical-purple/20 rounded-lg p-6">
                  <h4 className="text-lg font-alex-brush text-mystical-pink mb-3">
                    Questions About This Policy?
                  </h4>
                  <p className="text-gray-300 mb-4">
                    If you have any questions about this policy or our practices, please contact us:
                  </p>
                  <div className="space-y-2 text-sm text-gray-300">
                    <div>Email: legal@soulseer.com</div>
                    <div>Phone: 1-800-SOUL-SEE</div>
                    <div>Address: SoulSeer Legal Department, 123 Spiritual Way, Mystic City, MC 12345</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoliciesPage;
