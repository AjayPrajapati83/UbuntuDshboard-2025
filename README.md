# Ubuntu 2025 Events Dashboard

A comprehensive React TypeScript application for managing college fest events, tracking points, and displaying real-time leaderboards.

## 🚀 Features

### 🔐 Authentication System
- **Secure Login**: Credentials are provided directly by festival organizers
- **Role-based Access**: Different dashboard views for users and administrators
- **No Credential Exposure**: Login page requires manual credential entry for security

### 📊 Event Management
- **29 Events** categorized into Flagship, Large, and Small events
- **Day-wise organization** (Day 1 & Day 2)
- **Multiple categories**: Performing Arts, Fine Arts, Online Games, Sports, etc.
- **Participation tracking**: Solo and Group events with capacity limits

### 🏆 Points System
- **Participation Points**:
  - Flagship Events: 250 points
  - Large Events: 150 points
  - Small Events: 50 points

- **Winner Points**:
  - Flagship: 1st(1000), 2nd(850), 3rd(700)
  - Large: 1st(800), 2nd(600), 3rd(400)
  - Small: 1st(400), 2nd(300), 3rd(200)

### 🎯 User Dashboard
- **Event Discovery**: Browse all 29 events with detailed information
- **Advanced Filtering**: Filter by event type, day, category, and search
- **Real-time Leaderboard**: Live college rankings
- **Event Details**: Participation requirements, points breakdown

### ⚙️ Admin Dashboard
- **Points Management**: Award points to colleges for event participation
- **Event Selection**: Dropdown with all 29 events and their details
- **Position Selection**: Participant, 1st, 2nd, 3rd place options
- **Analytics**: Overview of total events, colleges, and points awarded
- **Recent Activity**: Track latest point awards and participation

### 🎨 Modern UI/UX
- **Ubuntu 2025 Theme**: Custom color palette with Ubuntu orange and cosmic blue
- **Glass Morphism**: Modern frosted glass card designs
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Real-time Updates**: Instant leaderboard updates when points are awarded

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom Ubuntu theme
- **State Management**: Zustand with persistence
- **Icons**: Lucide React
- **Data Storage**: Local storage (demo purposes)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ubuntu-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎮 Usage

### For Students (User Role)
1. Login with credentials provided by festival organizers
2. Browse events using filters and search
3. View college rankings in real-time
4. Explore event details and point structures

### For Administrators (Admin Role)
1. Login with admin credentials provided by festival organizers
2. Navigate to "Award Points" tab
3. Select event from dropdown (shows all 29 events)
4. Choose college and position/achievement
5. Award points and see real-time leaderboard updates

## 📋 Event Categories

### Flagship Events (7 events)
- BGMI, Mr & Mrs Ubuntu, Fashion Show, Mock Stock, Treasure Hunt, Human Ludo, Dance (Group)

### Large Events (12 events)
- Singing, Instrumental, Canva, Chess, Best Out of Waste, Escape Room, Photography, Dance (Solo), Nail Art, Tote Bag Painting, Creative Writing, Badminton

### Small Events (10 events)
- Mono Act, Rangoli, Face Beauty, Slam Poetry, E-Football, Reel Making, Mehandi, Stumble Guys, Clash Royale

## 🏗️ Project Structure

```
src/
├── components/
│   ├── auth/           # Login components
│   ├── dashboard/      # User and Admin dashboards
│   ├── events/         # Event-related components
│   ├── layout/         # Layout components
│   ├── leaderboard/    # Ranking components
│   └── admin/          # Admin-specific components
├── data/               # Event data and utilities
├── store/              # Zustand state management
├── types/              # TypeScript type definitions
└── utils/              # Utility functions
```

## 🎯 Key Features Implementation

### Real-time Points Calculation
- Automatic point calculation based on event type and position
- Instant leaderboard updates when points are awarded
- Persistent storage of all point awards and participations

### Advanced Event Filtering
- Filter by event type (Flagship/Large/Small)
- Filter by day (Day 1/Day 2/All)
- Filter by category (Performing Arts, Sports, etc.)
- Real-time search across event names and categories

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Glass morphism design with Ubuntu 2025 theming
- Smooth animations and hover effects
- Optimized for all screen sizes

## 🚀 Deployment

The application is ready for deployment to platforms like:
- Netlify
- Vercel
- GitHub Pages

Build the project:
```bash
npm run build
```

## 📝 License

This project is created for Ubuntu 2025 College Fest event management.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

**Ubuntu 2025 Events Dashboard** - Bringing college fest management into the digital age! 🎉
