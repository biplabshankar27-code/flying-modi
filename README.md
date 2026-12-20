# Flying Modi — Vote Chori

[**Play Flying Modi**](https://flying-modi-bspx.vercel.app)

Flying Modi is a browser arcade game built with Next.js, React, TypeScript, and the Canvas API. Pick a player and an opponent, then jump through gaps to earn votes. The game runs entirely in the browser and requires no account, backend, or environment variables.

## How to play

1. Choose **Modi Modi** or **Maulana Modi** as your player.
2. Choose **Rahul**, **Mamta**, **Kejriwal**, or **Akhilesh** as your opponent. Selecting an opponent plays that character’s audio preview.
3. Select **Play**. Press **Space**, click, or tap the playfield to jump. Each obstacle pair you clear earns one vote.
4. Hitting an obstacle or flying past the top or bottom of the playfield ends the run. Choose **Play Again** to keep your selections or **Change Characters** to return to the picker.

Starting from character selection picks a random background track. The two tracks alternate until game over, when a separate sound plays. **Play Again** starts with the track that wasn’t playing when the last run ended.

## Run locally

Use a supported Node.js LTS release with npm (Node.js 22 or newer recommended).

```bash
git clone https://github.com/biplabshankar27-code/flying-modi.git
cd flying-modi
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify and serve the production build locally:

```bash
npm run build
npm start
```

## Project layout

| Path | Purpose |
| --- | --- |
| [`app/layout.tsx`](app/layout.tsx) | Root layout and browser metadata |
| [`app/page.tsx`](app/page.tsx) | Game page |
| [`app/globals.css`](app/globals.css) | Character picker, playfield, game-over card, and responsive styles |
| [`components/FlappyBird.tsx`](components/FlappyBird.tsx) | Character configuration, game loop, input, scoring, and audio |
| [`public/images/`](public/images/) | Player and opponent sprites, playfield background, and page backdrop |
| [`public/audio/`](public/audio/) | Opponent previews, background tracks, and game-over audio |

### Customize characters and assets

- **Characters:** Edit `PLAYERS` and `OPPONENTS` in `components/FlappyBird.tsx`. Opponent sprites and preview tracks are paired by number (`obs_1.png` with `obs_1.mp3`, and so on).
- **Backgrounds:** `public/images/background.png` is drawn inside the game. `public/images/gameplay-background.png` is the page backdrop behind it.
- **Music:** `BACKGROUND_TRACKS` in `components/FlappyBird.tsx` controls the tracks available during gameplay. `public/audio/gameover.mp3` plays at the end of a run.

## Deployment

The GitHub repository is connected to Vercel. A push or merge to `main` triggers a production build. After a successful deployment, the live site updates at [flying-modi-bspx.vercel.app](https://flying-modi-bspx.vercel.app). Other branches can be used for preview deployments.

Before merging a change, run `npm run build`. For gameplay or asset changes, also try a full run locally: preview an opponent, start a run, check the vote counter, and restart after game over.

## License

No license has been specified for this repository or its bundled media.

Made by Biplab.
