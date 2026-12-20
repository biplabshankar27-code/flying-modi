"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PLAYERS = [
  { name: "Modi Modi", image: "/images/player.png" },
  { name: "Maulana Modi", image: "/images/player-1.png" },
];

const OPPONENTS = ["Rahul", "Mamta", "Kejriwal", "Akhilesh"].map((name, index) => ({
  name,
  image: `/images/obs_${index + 1}.png`,
  music: `/audio/obs_${index + 1}.mp3`,
}));

const BACKGROUND_TRACKS = ["/audio/background_music.mp3", "/audio/background_music_2.mp3"];
const WIDTH = 800;
const HEIGHT = 600;
const PLAYER_SIZE = 50;
const PLAYER_X = (WIDTH - PLAYER_SIZE) / 2;
const OBSTACLE_WIDTH = 60;
const OBSTACLE_SPACING = 450;
const OBSTACLE_SPEED = 2;
const GAP = 200;

type Obstacle = { x: number; top: number; passed: boolean };
type Character = { name: string; image: string };
type Screen = "selection" | "playing" | "gameover";

function CharacterChoices({
  title,
  characters,
  selected,
  onSelect,
}: {
  title: string;
  characters: Character[];
  selected: number;
  onSelect: (index: number) => void;
}) {
  return (
    <fieldset className="character-group">
      <legend>{title}</legend>
      <div className="character-grid">
        {characters.map(({ name, image }, index) => (
          <button
            key={image}
            type="button"
            className="character-card"
            aria-pressed={index === selected}
            onClick={() => onSelect(index)}
          >
            {/* Game sprite; the button text provides its accessible name. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" />
            <span>{name}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function FlappyBird() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spritesRef = useRef(new Map<string, HTMLImageElement>());
  const backgroundRef = useRef<HTMLImageElement | null>(null);
  const musicRef = useRef<HTMLAudioElement>(null);
  const trackIndexRef = useRef(0);
  const clipRef = useRef<HTMLAudioElement>(null);
  const [screen, setScreen] = useState<Screen>("selection");
  const [player, setPlayer] = useState(0);
  const [opponent, setOpponent] = useState(0);
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(0);
  const playerY = useRef(HEIGHT / 2 - PLAYER_SIZE / 2);
  const velocity = useRef(0);

  useEffect(() => {
    for (const { image } of [...PLAYERS, ...OPPONENTS]) {
      const sprite = new Image();
      sprite.src = image;
      spritesRef.current.set(image, sprite);
    }
    const background = new Image();
    background.src = "/images/background.png";
    backgroundRef.current = background;
  }, []);

  const playClip = useCallback((path: string) => {
    const audio = clipRef.current;
    if (!audio) return;
    audio.src = path;
    audio.volume = 0.7;
    void audio.play().catch(() => {});
  }, []);

  const playBackgroundTrack = useCallback((index: number) => {
    const music = musicRef.current;
    if (!music) return;
    trackIndexRef.current = index;
    music.src = BACKGROUND_TRACKS[index];
    music.volume = 0.5;
    void music.play().catch(() => {});
  }, []);

  const start = useCallback(() => {
    clipRef.current?.pause();
    // With two tracks, the only way to avoid repeating the last one on retry
    // is to start with the other track.
    const track = screen === "gameover"
      ? (trackIndexRef.current + 1) % BACKGROUND_TRACKS.length
      : Math.floor(Math.random() * BACKGROUND_TRACKS.length);
    playBackgroundTrack(track);
    playerY.current = 250;
    velocity.current = 0;
    setScore(0);
    setRound((previous) => previous + 1);
    setScreen("playing");
  }, [playBackgroundTrack, screen]);

  const flap = useCallback(() => {
    velocity.current = -6;
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.repeat || event.defaultPrevented) return;
      if (event.target instanceof HTMLElement && event.target.closest("button")) return;
      if (event.code !== "Space" && !(screen === "gameover" && event.key === "Enter")) return;
      event.preventDefault();
      if (screen === "playing") flap();
      else start();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [flap, screen, start]);

  useEffect(() => {
    const context = canvasRef.current?.getContext("2d");
    if (screen !== "playing" || !context) return;

    const bird = spritesRef.current.get(PLAYERS[player].image);
    const obstacleSprite = spritesRef.current.get(OPPONENTS[opponent].image);
    const fallback = context.createLinearGradient(0, 0, 0, HEIGHT);
    fallback.addColorStop(0, "#1a1a2e");
    fallback.addColorStop(1, "#0f0f1e");
    const obstacles: Obstacle[] = [];
    let previousTime: number | undefined;
    let startedAt: number | undefined;
    let frame: number;

    const drawObstacle = (x: number, y: number, height: number) => {
      if (obstacleSprite?.naturalWidth) {
        context.drawImage(obstacleSprite, x, y, OBSTACLE_WIDTH, height);
      } else {
        context.fillStyle = "#ad542a";
        context.fillRect(x, y, OBSTACLE_WIDTH, height);
      }
    };

    const tick = (time: number) => {
      startedAt ??= time;
      const step = previousTime === undefined ? 1 : Math.min((time - previousTime) / (1000 / 60), 3);
      previousTime = time;
      velocity.current += 0.3 * step;
      playerY.current += velocity.current * step;

      const last = obstacles[obstacles.length - 1];
      if (!last || last.x < WIDTH - OBSTACLE_SPACING) {
        obstacles.push({ x: WIDTH, top: 50 + Math.random() * (HEIGHT - GAP - 100), passed: false });
      }
      if (obstacles[0].x + OBSTACLE_WIDTH < 0) obstacles.shift();

      const background = backgroundRef.current;
      if (background?.naturalWidth) {
        context.drawImage(background, 0, 0, WIDTH, HEIGHT);
      } else {
        context.fillStyle = fallback;
        context.fillRect(0, 0, WIDTH, HEIGHT);
      }
      let hit = playerY.current < -10 || playerY.current + PLAYER_SIZE > HEIGHT + 10;
      for (const obstacle of obstacles) {
        obstacle.x -= OBSTACLE_SPEED * step;
        const bottom = obstacle.top + GAP;
        drawObstacle(obstacle.x, 0, obstacle.top);
        drawObstacle(obstacle.x, bottom, HEIGHT - bottom);

        const overlaps = PLAYER_X + PLAYER_SIZE - 10 > obstacle.x &&
          PLAYER_X + 10 < obstacle.x + OBSTACLE_WIDTH;
        if (overlaps && (playerY.current + 10 < obstacle.top - 5 ||
          playerY.current + PLAYER_SIZE - 10 > bottom + 5)) {
          hit = true;
        }
        if (!obstacle.passed && obstacle.x + OBSTACLE_WIDTH < PLAYER_X) {
          obstacle.passed = true;
          setScore((previous) => previous + 1);
        }
      }

      if (bird?.naturalWidth) {
        context.drawImage(bird, PLAYER_X, playerY.current, PLAYER_SIZE, PLAYER_SIZE);
      } else {
        context.fillStyle = "#f78322";
        context.beginPath();
        context.arc(PLAYER_X + PLAYER_SIZE / 2, playerY.current + PLAYER_SIZE / 2, 20, 0, Math.PI * 2);
        context.fill();
      }

      if (hit && time - startedAt >= 1500) {
        musicRef.current?.pause();
        playClip("/audio/gameover.mp3");
        setScreen("gameover");
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [opponent, playClip, player, round, screen]);

  return (
    <main className={`flying-modi flying-modi--${screen}`}>
      <header className="game-heading">
        <h1>Flying Modi</h1>
        <p>Vote Chori</p>
        <p className="game-credit">made by biplab</p>
      </header>
      <audio
        ref={musicRef}
        onEnded={(event) => {
          if (screen === "playing" && event.currentTarget.ended) {
            playBackgroundTrack((trackIndexRef.current + 1) % BACKGROUND_TRACKS.length);
          }
        }}
      />
      <audio ref={clipRef} />

      {screen === "selection" ? (
        <section className="game-panel selection-panel" aria-labelledby="selection-title">
          <h2 id="selection-title">Character Selection</h2>
          <div className="selection-columns">
            <CharacterChoices title="Choose Player" characters={PLAYERS} selected={player} onSelect={setPlayer} />
            <CharacterChoices
              title="Choose Opponent"
              characters={OPPONENTS}
              selected={opponent}
              onSelect={(index) => {
                setOpponent(index);
                playClip(OPPONENTS[index].music);
              }}
            />
          </div>
          <button className="game-action" type="button" onClick={start}>Play</button>
        </section>
      ) : (
        <>
          <p className="game-controls"><kbd>Space</kbd> or <kbd>Tap</kbd> to Jump</p>
          <section className="playfield" aria-label="Game board">
            <canvas
              ref={canvasRef}
              width={WIDTH}
              height={HEIGHT}
              aria-label="Flying Modi playfield"
              onPointerDown={(event) => {
                if (screen === "playing" && event.isPrimary && event.button === 0) flap();
              }}
            />
            <p className="game-score">VOTES: {score}</p>
            {screen === "gameover" && (
              <section className="game-panel result-panel" aria-labelledby="result-title">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={PLAYERS[player].image} alt="" />
                <h2 id="result-title">Game Over!</h2>
                <p className="result-score">Total Vote Chori <strong>{score}</strong></p>
                <button autoFocus className="game-action" type="button" onClick={start}>Play Again</button>
                <button
                  className="change-characters"
                  type="button"
                  onClick={() => {
                    clipRef.current?.pause();
                    setScreen("selection");
                  }}
                >
                  Change Characters
                </button>
              </section>
            )}
          </section>
        </>
      )}
    </main>
  );
}
