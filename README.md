# 🎬 CineStream - Movie Streaming Web Application

A production-ready, Netflix-style movie streaming platform built with Next.js, TypeScript, and Tailwind CSS.

![CineStream Hero](public/placeholder-images/cosmic-odyssey-backdrop.jpg)

## ✨ Features

### 🎥 Core Features
- **Cinematic Hero Banner** - Auto-rotating featured movies with smooth transitions
- **Movie Catalog** - Organized by categories (Trending, Popular, Action, Drama, Sci-Fi, Comedy)
- **Custom Video Player** - Full controls with keyboard shortcuts
- **Watchlist System** - Save movies for later with localStorage persistence
- **AI Recommendations** - Personalized suggestions based on watch history
- **Search & Filter** - Live search with genre and rating filters
- **Local Video Player** - Play your own video files with drag & drop support
- **PWA Support** - Installable as a mobile app with offline capabilities

### 🎨 Design
- Dark cinematic theme inspired by Netflix
- Glassmorphism effects and smooth animations
- Responsive design for all devices
- Auto-playing trailer previews on hover
- Skeleton loading states
- Toast notifications

### ⌨️ Keyboard Shortcuts
- `Space` - Play/Pause
- `F` - Fullscreen
- `M` - Mute/Unmute
- `←/→` - Seek backward/forward 10s
- `↑/↓` - Volume up/down 10%

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd movie

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
movie/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Landing page
│   ├── movie/[id]/        # Movie detail page
│   ├── watch/[id]/        # Video player page
│   ├── watchlist/         # Watchlist page
│   ├── search/            # Search & filter page
│   └── local-player/      # Local video player
├── components/            # React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── HeroBanner.tsx
│   ├── MovieRow.tsx
│   ├── MovieCard.tsx
│   ├── VideoPlayer.tsx
│   └── ...
├── context/               # React Context providers
│   ├── WatchlistContext.tsx
│   └── RecommendationContext.tsx
├── lib/                   # Utility functions
│   ├── localStorage.ts
│   └── recommendations.ts
├── types/                 # TypeScript type definitions
├── data/                  # Mock movie data
└── public/                # Static assets
```

## 🛠️ Tech Stack

- **Framework:** Next.js 16.1.1 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **State Management:** React Context API
- **Storage:** localStorage

## 🎯 Key Features Explained

### Hero Banner
Auto-rotating featured movies with cinematic backdrop images, movie metadata, and action buttons. Changes every 8 seconds with smooth fade transitions.

### Movie Cards
Interactive cards with hover effects that reveal:
- Auto-playing muted trailer preview
- Play, Watchlist, and Info buttons
- Movie title, rating, and genres

### Custom Video Player
Full-featured video player with:
- Play/Pause, Volume, Seek controls
- Playback speed adjustment (0.5x - 2x)
- Fullscreen support
- Auto-hiding controls
- Keyboard shortcuts
- Progress tracking

### Watchlist System
Add movies to your personal watchlist:
- Persistent storage with localStorage
- Add/remove from any page
- Dedicated watchlist page
- Survives page refreshes

### AI Recommendations
Smart recommendation algorithm based on:
- Genre frequency from watch history
- Movie ratings
- Trending and popular content
- Simple collaborative filtering

### Search & Filter
Powerful search capabilities:
- Live search as you type
- Multi-select genre filters
- Minimum rating slider
- Active filter display
- Results count

### PWA Support
Progressive Web App features:
- Installable on mobile devices
- Offline fallback page
- App manifest and icons
- Service worker caching

## 📱 Responsive Design

Fully responsive across all devices:
- **Mobile:** < 640px
- **Tablet:** 640px - 1024px  
- **Desktop:** > 1024px

Features:
- Mobile-friendly navigation with hamburger menu
- Touch-optimized controls
- Adaptive movie card sizing
- Responsive video player

## 🎨 Design System

### Colors
- Background: `#0a0a0a`
- Netflix Red: `#e50914`
- Text Primary: `#ffffff`
- Text Secondary: `#b3b3b3`

### Typography
- Font: Inter (Google Fonts)
- Weights: 400, 600, 700

### Effects
- Glassmorphism backgrounds
- Smooth Framer Motion animations
- Gradient overlays
- Custom scrollbars

## 📊 Data

The application uses mock data stored in `data/movies.json` with 15 sample movies across multiple genres. Each movie includes:
- Metadata (title, description, rating, year, duration)
- Genres and cast information
- Poster and backdrop images
- Trailer and video URLs (using sample videos)

## 🔧 Configuration

### Environment Variables
No environment variables required for the basic setup. The app uses:
- Static JSON data for movies
- localStorage for user data
- Sample video URLs

### Customization
To use your own data:
1. Update `data/movies.json` with your movie data
2. Replace images in `public/placeholder-images/`
3. Update video URLs to your streaming service

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Design inspired by Netflix
- Sample videos from Google Cloud Storage
- Icons from Lucide React
- Fonts from Google Fonts

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
