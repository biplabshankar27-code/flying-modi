# Flying Modi — Vote Chori

A browser-based Flappy Bird game built with Next.js. This project runs locally without a GitHub account, hosting account, or environment variables.

Play online: [Flying Modi on Vercel](https://flying-modi-three.vercel.app).

## Features

- 🎮 Classic Flappy Bird gameplay
- 🖼️ Custom player sprite (player.png)
- 🚧 Multiple obstacle variations (obs_1.png through obs_4.png)
- 🎵 Background music during gameplay
- 🎯 Start screen with Modi poster
- 📱 Responsive design

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the game.

## How to Play

1. Choose one of two players and one of four opponents in the character selection panel.
2. Click **Play** or press Space outside the character buttons to start.
3. Use SPACE or click to make the player jump/flap
4. Navigate through obstacles without hitting them
5. Each obstacle you pass gives you a point
6. When you hit an obstacle or the ground/ceiling, the game ends
7. Click **Play Again** to replay with the same characters, or **Change Characters** to return to the picker.

Selecting an opponent previews its track once. Each run randomly picks one of the two background tracks and loops it until a separate sound plays on game over.

## Assets

**`public/images/`**
- `player.png`, `player-1.png` - The two selectable player sprites
- `obs_1.png`, `obs_2.png`, `obs_3.png`, `obs_4.png` - Obstacle variations
- `gameplay-background.png` - Page backdrop behind the game
- `background.png` - Background inside the playfield

**`public/audio/`**
- `background_music.mp3`, `background_music_2.mp3` - Randomized gameplay music
- `gameover.mp3` - Game-over sound
- `obs_1.mp3` through `obs_4.mp3` - The corresponding opponent selection tracks

## Where to Customize

- `components/FlappyBird.tsx`: Gameplay settings, controls, canvas screens, and audio playback.
- `PLAYERS`, `OPPONENTS`, and `BACKGROUND_TRACKS` in `components/FlappyBird.tsx` configure the available characters and music. Opponent images and tracks are paired by number.
- `public/images/` and `public/audio/`: Keep the filenames when replacing assets, or update the paths in the game component or global styles.
- `app/layout.tsx`: Browser title and page description.
- `app/page.tsx` and `app/globals.css`: Page layout and global styles.

## Production Preview

```bash
npm run build
npm start
```

This serves the production build on `http://localhost:3000`.

## Live Deployments

Vercel deploys changes pushed or merged into `main` to the live site after a successful build. Other branches can be used for preview deployments.

## Project Structure

```
Flying Modi/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main page
│   └── globals.css    # Global styles
├── components/
│   └── FlappyBird.tsx  # Main game component
├── public/
│   ├── images/         # Player sprites, opponents, and backdrops
│   └── audio/          # Background music, opponent previews, and game-over sound
├── package.json
├── next.config.js
└── tsconfig.json
```

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- HTML5 Canvas API
