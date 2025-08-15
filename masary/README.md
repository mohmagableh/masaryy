# Masary - Career Guidance Platform

Masary is a comprehensive career guidance and growth web platform designed specifically for Arab youth aged 16-30. The platform helps users discover their ideal career path through personalized assessments, AI-powered recommendations, and community support.

## Features

### 🔐 User Authentication
- Email/password and Google OAuth sign-in
- Guest mode with limited features
- Comprehensive user profiles with demographics

### 📊 Assessment System
- **Personality Assessment**: 8-type fitrah-based model (G1-G8)
- **Career Interests**: RIASEC model assessment
- **Skills Assessment**: Self-evaluation of soft and hard skills
- **Motivations Assessment**: Values and motivational drivers
- Advanced scoring logic with core and supporting types

### 🎯 Personal Dashboard
- Display personality type and supporting types
- Skills visualization
- Career path recommendations
- Points and gamification system
- Quick action buttons for main features

### 💼 Career Path Pages
- Detailed career descriptions in English and Arabic
- Required skills and qualifications
- Salary ranges and market demand
- Suggested courses and learning resources
- Related mentors and communities

### 👥 Community Features
- Create and join career/interest-based groups
- Post, comment, and like system
- Public and private communities
- Member management

### 🔍 Opportunities Marketplace
- External job, internship, and volunteer postings
- Internal user-submitted project opportunities
- Application tracking system
- Remote/on-site filtering

### 🏆 Gamification
- Points system for platform engagement
- User rankings and achievements
- Progressive feature unlocking

### 🤖 AI Integration
- OpenAI-powered job matching
- Career shift suggestions
- Smart search capabilities

### 🌐 Internationalization
- Arabic-first interface with English toggle
- RTL support for Arabic content
- Culturally appropriate content for Arab youth

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Animations and transitions
- **Lucide React** - Icon library
- **next-intl** - Internationalization

### Backend
- **Next.js API Routes** - Server-side API
- **NextAuth.js** - Authentication
- **Prisma ORM** - Database management
- **SQLite** - Development database (easily upgradeable to PostgreSQL)
- **Zod** - Runtime type validation

### AI & External Services
- **OpenAI API** - AI-powered recommendations
- **Google OAuth** - Social authentication

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd masary
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   DATABASE_URL="file:./dev.db"

   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-change-this-in-production"

   # Google OAuth (optional)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"

   # OpenAI API (optional)
   OPENAI_API_KEY="your-openai-api-key"
   ```

4. **Set up the database**
   ```bash
   npx prisma db push
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

### Google OAuth Setup (Optional)

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Create OAuth 2.0 credentials
5. Add `http://localhost:3000/api/auth/callback/google` to authorized redirect URIs
6. Copy the Client ID and Client Secret to your `.env.local` file

### OpenAI API Setup (Optional)

1. Sign up at [OpenAI](https://openai.com/)
2. Get your API key from the dashboard
3. Add it to your `.env.local` file

## Project Structure

```
masary/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── assessments/       # Assessment pages
│   ├── dashboard/         # Dashboard page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── src/
│   ├── components/        # React components
│   │   ├── ui/           # Reusable UI components
│   │   ├── auth/         # Authentication components
│   │   ├── assessments/  # Assessment components
│   │   ├── dashboard/    # Dashboard components
│   │   └── layout/       # Layout components
│   ├── lib/              # Utility functions and configurations
│   └── types/            # TypeScript type definitions
├── prisma/               # Database schema and migrations
├── messages/             # Internationalization files
├── public/               # Static assets
└── package.json          # Dependencies and scripts
```

## Key Components

### Assessment System
- **AssessmentCard**: Individual assessment overview
- **AssessmentQuestion**: Interactive question component
- **Assessment Logic**: Scoring algorithms for each assessment type

### Dashboard
- **DashboardStats**: User statistics overview
- **PersonalityOverview**: Personality type display
- **RecommendedCareers**: AI-powered career suggestions
- **QuickActions**: Main platform features access

### Authentication
- **SignInForm**: Email/Google sign-in
- **SignUpForm**: Multi-step registration
- **SessionProvider**: NextAuth session management

## Database Schema

The application uses Prisma ORM with the following main models:
- **User**: User profiles and authentication
- **Assessment**: Assessment types and metadata
- **AssessmentQuestion**: Individual questions
- **AssessmentResult**: User completion results
- **Career**: Career path information
- **Community**: User groups and forums
- **Opportunity**: Job/project listings
- **Post**: Community posts and interactions

## API Endpoints

### Authentication
- `POST /api/auth/[...nextauth]` - NextAuth.js handlers
- `POST /api/signup` - User registration

### Assessments
- `GET /api/assessments` - Get user assessment status
- `POST /api/assessments/submit` - Submit assessment results

### User
- `GET /api/user/profile` - Get user profile data

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on commits

### Manual Deployment
1. Build the application: `npm run build`
2. Start production server: `npm start`
3. Set up environment variables on your hosting platform

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@masary.app or join our community Discord server.

---

**Masary** - Empowering Arab youth to discover their ideal career path 🚀

