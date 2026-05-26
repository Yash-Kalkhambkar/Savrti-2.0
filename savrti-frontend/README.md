# Savrti Plant Exchange - Frontend

A modern React application for exchanging plants between community members.

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **Lucide React** - Icons

## Features

- 🌱 Browse available plants
- ➕ Add new plant listings
- 📋 Manage your listings
- 🤝 Request plants from other users
- ✅ Approve or reject trade requests
- 📱 Fully responsive design

## Getting Started

### Prerequisites

- Node.js 16+ installed
- Backend API running (see Savrti-backend)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file (optional):
```env
VITE_API_BASE_URL=https://savrti-plant-exchange-api.onrender.com/api
```

3. Run the development server:
```bash
npm run dev
```

4. Open http://localhost:3000

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Type check with TypeScript

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── AuthContext.tsx
│   └── Layout.tsx
├── pages/           # Page components
│   ├── Browse.tsx
│   ├── PlantDetail.tsx
│   ├── MyListings.tsx
│   ├── AddPlant.tsx
│   └── Requests.tsx
├── lib/             # Utilities
│   └── api.ts       # API client
├── types.ts         # TypeScript types
├── App.tsx          # Main app component
└── main.tsx         # Entry point
```

## API Integration

The app connects to the Savrti backend API. All API calls are handled through the `apiFetch` utility in `src/lib/api.ts`.

### Environment Variables

- `VITE_API_BASE_URL` - Backend API URL (defaults to production)

## Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify

1. Build the project: `npm run build`
2. Upload the `dist/` folder to Netlify

## Design System

The app uses a custom design system with:
- Material Design 3 inspired color tokens
- Custom tactile button styles
- Herbarium-inspired typography
- Sketch-style borders and shadows

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for learning or personal use.
