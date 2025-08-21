# Exercise App

A React Native application that displays an exercise library with detailed information about various exercises, including instructions, muscle groups, and video links.

## Features

- **Exercise List**: Clean, scrollable list of exercises with avatar images
- **Exercise Details**: Detailed view with full exercise images, step-by-step instructions, and muscle group information
- **Video Integration**: Links to exercise videos from Lyfta
- **Modern UI**: Clean, modern design with smooth navigation

## Exercises Included

1. **Barbell Bench Press** - Chest and triceps focused exercise
2. **Front and Back Lunges** - Lower body compound movement
3. **Barbell Push and Press** - Shoulder and triceps exercise
4. **Overhead Shoulder Press** - Shoulder strength exercise
5. **Donkey Calf Raise** - Calf isolation exercise

## Project Structure

```
src/
├── components/
│   └── ExerciseCard.tsx          # Reusable exercise card component
├── screens/
│   ├── ExerciseListScreen.tsx    # Main exercise list screen
│   └── ExerciseDetailScreen.tsx  # Exercise detail screen
├── types/
│   └── index.ts                  # TypeScript type definitions
├── data/
│   └── exercises.ts              # Exercise data and information
└── assets/                       # Exercise images (placeholders)
```

## Setup Instructions

### Prerequisites

1. **Node.js** (v16 or higher)
2. **Expo CLI** (`npm install -g @expo/cli`)
3. **Expo Go app** on your mobile device (for testing)

### Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd exercise-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Scan the QR code with Expo Go app on your mobile device


### 4. Video Integration
- Visit https://www.lyfta.app/ko
- Create an account and navigate to exercises
- Use browser inspect element to extract video URLs for each exercise
- Update the `videoUrl` field in `src/data/exercises.ts`

## Current Status

✅ **Completed:**
- Project structure and navigation setup
- Exercise list screen with clean UI
- Exercise detail screen with comprehensive information
- TypeScript type definitions
- Placeholder image system

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **React Navigation** - Screen navigation
- **Expo AV** - Video playback support

## Development Commands

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on web
npm run web
```

