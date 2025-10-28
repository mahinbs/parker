# Parkora - Smart Parking App

A modern React-based parking app with AI concierge features, built with TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🚗 Real-time parking spot availability
- 🤖 AI-powered voice concierge
- 📍 Location-based search and filtering
- 💳 Integrated payment system
- 🎨 Beautiful dark theme with glassmorphism effects
- 📱 Mobile-first responsive design

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Radix UI** for accessible components
- **Lucide React** for icons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── Parkora.tsx   # Main app component
├── lib/
│   └── utils.ts      # Utility functions
├── main.tsx          # App entry point
└── index.css         # Global styles
```

## Features Overview

### Smart Parking Discovery
- Interactive map with real-time parking spots
- Distance and pricing information
- Availability indicators
- Filter by type (EV Fast, Covered, Outdoor, etc.)

### AI Concierge
- Voice-activated booking
- Natural language processing
- Real-time assistance
- Safety tips and navigation help

### Reservation Management
- Active reservation tracking
- Time-based pricing
- Vehicle information
- QR code entry system

## Customization

The app uses a custom dark theme with teal/cyan color scheme. You can customize colors by modifying the Tailwind configuration in `tailwind.config.js`.

## License

MIT License - feel free to use this project for learning or commercial purposes.
