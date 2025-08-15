# TalentHub - Smart Recruitment Platform

A modern, feature-rich recruitment platform built with React, TypeScript, and shadcn/ui. Connect talented candidates with forward-thinking companies through multimedia profiles, AI-powered matching, and gamified experiences.

## 🚀 Features

### For Candidates
- **Multimedia Profiles**: Upload videos, audio recordings, and images to showcase skills
- **Advanced Search**: Find jobs that match your skills and preferences
- **Direct Applications**: Apply to jobs with cover letters and resume uploads
- **Achievement System**: Earn badges and track your progress
- **Real-time Messaging**: Communicate directly with companies

### For Companies
- **Job Posting**: Create detailed job listings with requirements and benefits
- **Candidate Discovery**: Browse and filter candidates by skills and experience
- **Application Management**: Review and manage job applications
- **Analytics Dashboard**: Track hiring metrics and platform performance
- **Company Profiles**: Showcase your company culture and benefits

### Platform Features
- **AI-Powered Matching**: Intelligent candidate-company matching
- **Gamification**: Achievement system and leaderboards
- **Real-time Analytics**: Live statistics and performance metrics
- **Responsive Design**: Works seamlessly on all devices
- **Modern UI/UX**: Beautiful, intuitive interface

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: shadcn/ui, Radix UI
- **Styling**: Tailwind CSS
- **State Management**: TanStack React Query
- **Forms**: React Hook Form with Zod validation
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Charts**: Recharts

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Git

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd talenthub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration:
   ```env
   VITE_API_URL=http://localhost:3001/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:8080`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── hero-section.tsx
│   └── features-section.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx
├── hooks/              # Custom React hooks
├── lib/                # Utilities and API
│   ├── api.ts          # API service layer
│   └── utils.ts        # Utility functions
├── pages/              # Page components
│   ├── Home.tsx
│   ├── Auth.tsx
│   ├── CandidatesPage.tsx
│   ├── CompaniesPage.tsx
│   ├── JobsPage.tsx
│   ├── StatisticsPage.tsx
│   └── AchievementsPage.tsx
└── main.tsx           # Application entry point
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🎨 Design System

The platform uses a comprehensive design system with:

- **Color Palette**: Professional blue-based theme with semantic colors
- **Typography**: Consistent font hierarchy and spacing
- **Components**: 50+ reusable UI components
- **Gradients**: Custom gradient combinations for visual appeal
- **Shadows**: Layered shadow system for depth
- **Animations**: Smooth transitions and micro-interactions

## 🔐 Authentication

The platform supports:
- User registration (candidates and companies)
- Login/logout functionality
- Protected routes
- Session management
- Form validation with Zod

## 📊 API Integration

The platform includes a comprehensive API service layer with:
- TypeScript interfaces for all data types
- Error handling and timeout management
- Authentication token management
- Mock data for development

## 🚀 Deployment

### Deploy to Lovable
1. Open [Lovable](https://lovable.dev)
2. Connect your repository
3. Click "Share → Publish"

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

## 🔮 Future Enhancements

- [ ] Real-time chat functionality
- [ ] Video interview scheduling
- [ ] Advanced AI matching algorithms
- [ ] Mobile app development
- [ ] Integration with job boards
- [ ] Advanced analytics and reporting
- [ ] Multi-language support
- [ ] Dark mode toggle

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@talenhub.com or join our Slack channel.

---

Built with ❤️ by the TalentHub team
