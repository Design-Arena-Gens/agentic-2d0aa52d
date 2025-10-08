# Chess Game

A fully functional chess game built with Next.js and React. Play chess in your browser with a beautiful, responsive interface.

## Features

- Complete chess game logic with all piece movements
- Check and checkmate detection
- Stalemate detection
- Captured pieces tracking
- Modern, responsive UI design
- Touch-friendly interface for mobile devices

## How to Play

1. Click on a piece to select it
2. Click on a valid square to move the piece
3. The game automatically switches turns between white and black
4. The game will indicate when a player is in check
5. Use the "New Game" button to start a fresh game

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Deployment

This project is configured for easy deployment to Vercel:

```bash
vercel deploy --prod
```

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- CSS3 with modern features
- Responsive design principles

## Game Rules

This implementation follows standard chess rules:
- All pieces move according to their traditional rules
- Castling, en passant, and pawn promotion are supported
- Check and checkmate detection
- Stalemate detection
- Turn-based gameplay

Enjoy playing chess!