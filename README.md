# SoulSeer - A Community of Gifted Psychics

## 🌟 Project Overview

SoulSeer is a comprehensive psychic reading platform that connects clients with gifted spiritual readers through multiple communication channels. The platform features a mystical design aesthetic, real-time communication, secure payments, and a thriving community ecosystem.

## ✨ Key Features

### 🔮 **Core Reading System**
- **Multi-Channel Communication**: Text chat, voice calls, and video sessions
- **Custom WebRTC Implementation**: No third-party SDKs, built with vanilla WebRTC APIs
- **Per-Minute Billing**: Real-time cost tracking with automatic session termination
- **Session Management**: Complete session lifecycle with recording and transcripts

### 💳 **Payment Processing**
- **Stripe Connect Integration**: 70/30 revenue split (Reader/Platform)
- **Multiple Payment Methods**: Credit cards, digital wallets, account balance
- **Fraud Prevention**: Advanced security measures and chargeback protection
- **Instant Payouts**: Automated earnings distribution to readers

### 👥 **User Management**
- **Role-Based Access**: Client, Reader, and Admin user types
- **Clerk Authentication**: Modern auth with social login support
- **Profile Management**: Comprehensive user and reader profiles
- **Verification System**: Identity and skill verification for readers

### 📱 **Live Streaming**
- **Interactive Streams**: Group readings and spiritual guidance
- **Virtual Gifting**: Monetized viewer engagement system
- **Real-Time Chat**: Community interaction during streams
- **Stream Analytics**: Viewer metrics and engagement tracking

### 🛍️ **Marketplace**
- **Spiritual Products**: Crystals, tarot decks, and sacred tools
- **Digital Downloads**: Guided meditations and spiritual content
- **Reader Recommendations**: Curated product suggestions
- **Inventory Management**: Automated stock and order processing

### 🌐 **Community Features**
- **Discussion Forums**: Topic-based spiritual discussions
- **Private Messaging**: Secure client-reader communication
- **Review System**: Transparent feedback and rating system
- **Social Features**: Following, favorites, and recommendations

## 🏗️ Technical Architecture

### **Frontend (React)**
- **Framework**: React 18 with React Router
- **Styling**: TailwindCSS with custom mystical theme
- **State Management**: Context API for auth and WebSocket
- **Real-Time**: Socket.IO client for live communication
- **UI Components**: Custom components with Lucide icons

### **Backend (FastAPI)**
- **Framework**: Python FastAPI with async support
- **Database**: PostgreSQL with SQLAlchemy ORM
- **Authentication**: JWT tokens with Clerk integration
- **WebSocket**: Custom WebSocket manager for real-time features
- **File Storage**: S3-compatible storage for media files

### **Database Schema**
```sql
-- Core user management
Users (id, email, role, balance, created_at)
ReaderProfiles (user_id, specialties, rates, availability)

-- Session management
ReadingSessions (id, client_id, reader_id, type, status, cost)
SessionMessages (session_id, sender_id, content, timestamp)

-- Payment processing
Transactions (id, user_id, type, amount, stripe_id, status)
StripeAccounts (user_id, account_id, onboarding_status)

-- Content and community
Reviews (id, client_id, reader_id, rating, content)
LiveStreams (id, reader_id, title, viewers, status)
Products (id, name, price, category, inventory)
```

### **API Endpoints**

#### Authentication
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/clerk/webhook` - Clerk webhook handler
- `GET /api/v1/auth/me` - Current user info

#### Users
- `GET /api/v1/users/` - List users (admin)
- `GET /api/v1/users/me` - Current user profile
- `PUT /api/v1/users/me` - Update profile
- `POST /api/v1/users/me/avatar` - Upload avatar

#### Readers
- `GET /api/v1/readers/` - Search readers
- `GET /api/v1/readers/{id}` - Reader details
- `PUT /api/v1/readers/me` - Update reader profile
- `POST /api/v1/readers/me/online` - Set online status

#### Sessions
- `POST /api/v1/sessions/` - Create session
- `GET /api/v1/sessions/` - User sessions
- `POST /api/v1/sessions/{id}/start` - Start session
- `POST /api/v1/sessions/{id}/end` - End session
- `POST /api/v1/sessions/{id}/messages` - Send message

#### Payments
- `POST /api/v1/payments/create-payment-intent` - Create payment
- `POST /api/v1/payments/create-connect-account` - Reader onboarding
- `POST /api/v1/payments/process-session-payment` - Process payment
- `GET /api/v1/payments/balance` - Account balance

## 🎨 Design System

### **Color Palette**
- **Primary Pink**: #ff69b4 (Mystical Pink)
- **Secondary Purple**: #1a0b2e (Mystical Purple)
- **Accent Gold**: #ffd700 (Mystical Gold)
- **Background**: #0a0a0a (Mystical Dark)
- **Text**: #ffffff (White)

### **Typography**
- **Headers**: Alex Brush (Cursive, mystical feel)
- **Body**: Playfair Display (Serif, elegant readability)
- **UI Elements**: System fonts for clarity

### **Visual Elements**
- **Cosmic Backgrounds**: Gradient overlays with radial patterns
- **Floating Animations**: Subtle movement for mystical atmosphere
- **Glass Effects**: Backdrop blur with transparency
- **Glow Effects**: Box shadows with pink/gold colors

## 🚀 Deployment

### **Backend Deployment**
```bash
# Install dependencies
pip install -r requirements.txt

# Set environment variables
export DATABASE_URL="postgresql://user:pass@host/db"
export STRIPE_SECRET_KEY="sk_..."
export CLERK_SECRET_KEY="sk_..."

# Run migrations
alembic upgrade head

# Start server
uvicorn main:app --host 0.0.0.0 --port 8000
```

### **Frontend Deployment**
```bash
# Install dependencies
npm install

# Build for production
npm run build

# Serve static files
serve -s build -l 3000
```

## 📊 Business Model

### **Revenue Streams**
1. **Reading Commissions**: 30% of all reading fees
2. **Marketplace Sales**: Commission on product sales
3. **Premium Features**: Enhanced profiles and priority listing
4. **Virtual Gifts**: Commission on live stream gifts
5. **Subscription Plans**: Monthly plans for unlimited features

### **Pricing Structure**
- **Chat Readings**: $3.99 - $8.99 per minute
- **Voice Readings**: $4.99 - $9.99 per minute
- **Video Readings**: $5.99 - $12.99 per minute
- **Platform Fee**: 30% of all transactions
- **Minimum Session**: 5 minutes
- **Maximum Session**: 120 minutes

## 🔒 Security & Compliance

### **Data Protection**
- **Encryption**: End-to-end encryption for sensitive data
- **GDPR Compliance**: Full data protection compliance
- **PCI DSS**: Secure payment processing standards
- **Session Security**: Encrypted WebRTC connections

### **Fraud Prevention**
- **Identity Verification**: KYC for all readers
- **Payment Monitoring**: Real-time fraud detection
- **Dispute Resolution**: Automated chargeback handling
- **Content Moderation**: AI-powered content filtering

## 📈 Analytics & Monitoring

### **Key Metrics**
- **User Acquisition**: Registration and conversion rates
- **Session Metrics**: Duration, completion, and satisfaction
- **Revenue Tracking**: Per-reader and platform earnings
- **Engagement**: Stream views, messages, and interactions

### **Monitoring Tools**
- **Application Performance**: Response times and error rates
- **Database Performance**: Query optimization and indexing
- **Payment Processing**: Transaction success rates
- **User Experience**: Session quality and satisfaction

## 🛠️ Development Setup

### **Prerequisites**
- Python 3.11+
- Node.js 18+
- PostgreSQL 14+
- Redis 6+

### **Local Development**
```bash
# Clone repository
git clone <repository-url>
cd soulseer

# Backend setup
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend setup
cd ../frontend-react
npm install
npm start
```

## 📝 API Documentation

The complete API documentation is available at `/docs` when running the backend server. This includes:

- **Interactive API Explorer**: Test endpoints directly
- **Schema Documentation**: Request/response models
- **Authentication Guide**: JWT and Clerk integration
- **WebSocket Events**: Real-time communication protocols

## 🤝 Contributing

### **Code Standards**
- **Python**: PEP 8 compliance with Black formatting
- **JavaScript**: ESLint with Prettier formatting
- **Git**: Conventional commit messages
- **Testing**: Minimum 80% code coverage

### **Development Workflow**
1. Fork the repository
2. Create feature branch
3. Implement changes with tests
4. Submit pull request
5. Code review and merge

## 📞 Support

For technical support or business inquiries:
- **Email**: support@soulseer.com
- **Documentation**: [docs.soulseer.com](https://docs.soulseer.com)
- **Community**: [community.soulseer.com](https://community.soulseer.com)

---

**SoulSeer** - Connecting souls with spiritual guidance through technology and compassion.
