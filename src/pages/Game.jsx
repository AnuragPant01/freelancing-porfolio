import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Gamepad2, Home, RotateCcw } from 'lucide-react';

const GRID_SIZE = 18;
const CELL_SIZE = 20;
const INITIAL_SPEED = 150;

const getRandomCell = () => ({
  x: Math.floor(Math.random() * GRID_SIZE),
  y: Math.floor(Math.random() * GRID_SIZE),
});

const createInitialSnake = () => [
  { x: Math.floor(GRID_SIZE / 2), y: Math.floor(GRID_SIZE / 2) },
  { x: Math.floor(GRID_SIZE / 2) - 1, y: Math.floor(GRID_SIZE / 2) },
  { x: Math.floor(GRID_SIZE / 2) - 2, y: Math.floor(GRID_SIZE / 2) },
];

const Game = () => {
  const [snake, setSnake] = useState(createInitialSnake);
  const [food, setFood] = useState(() => {
    const initial = createInitialSnake();
    let pos;
    do {
      pos = getRandomCell();
    } while (initial.some((s) => s.x === pos.x && s.y === pos.y));
    return pos;
  });
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const resetGame = useCallback(() => {
    setSnake(createInitialSnake);
    setFood(getRandomCell());
    setDirection({ x: 1, y: 0 });
    setGameOver(false);
    setScore(0);
    setStarted(true);
    setSpeed(INITIAL_SPEED);
  }, []);

  // Spawn food not on snake
  const spawnFood = useCallback((currentSnake) => {
    let newFood;
    do {
      newFood = getRandomCell();
    } while (currentSnake.some((s) => s.x === newFood.x && s.y === newFood.y));
    return newFood;
  }, []);

  // Game loop
  useEffect(() => {
    if (!started || gameOver) return;

    const moveSnake = () => {
      setSnake((prev) => {
        const head = { x: prev[0].x + direction.x, y: prev[0].y + direction.y };

        // Wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
          setGameOver(true);
          return prev;
        }
        // Self collision
        if (prev.some((s) => s.x === head.x && s.y === head.y)) {
          setGameOver(true);
          return prev;
        }

        const newSnake = [head, ...prev];

        // Eat food
        if (head.x === food.x && head.y === food.y) {
          setScore((s) => s + 10);
          setFood(spawnFood(newSnake));
          setSpeed((sp) => Math.max(80, sp - 3));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const id = setInterval(moveSnake, speed);
    return () => clearInterval(id);
  }, [started, gameOver, direction, food, speed, spawnFood]);

  // Keyboard
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver) {
        if (e.key === ' ') {
          e.preventDefault();
          resetGame();
        }
        return;
      }
      if (!started && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        setStarted(true);
      }
      switch (e.key) {
        case 'ArrowUp':
          e.preventDefault();
          setDirection((d) => (d.y === 1 ? d : { x: 0, y: -1 }));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setDirection((d) => (d.y === -1 ? d : { x: 0, y: 1 }));
          break;
        case 'ArrowLeft':
          e.preventDefault();
          setDirection((d) => (d.x === 1 ? d : { x: -1, y: 0 }));
          break;
        case 'ArrowRight':
          e.preventDefault();
          setDirection((d) => (d.x === -1 ? d : { x: 1, y: 0 }));
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, started, resetGame]);

  const isSnake = (x, y) => snake.some((s) => s.x === x && s.y === y);
  const isHead = (x, y) => snake[0].x === x && snake[0].y === y;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-orange-950/30 to-pink-950/30 flex flex-col items-center justify-center p-4">
      <div className="flex items-center justify-between w-full max-w-[400px] mb-4">
        <Button asChild variant="ghost" size="sm" className="text-white/90 hover:text-white">
          <Link to="/">
            <Home className="h-4 w-4 mr-2" /> Back
          </Link>
        </Button>
        <div className="flex items-center gap-2 text-white">
          <Gamepad2 className="h-5 w-5 text-orange-400" />
          <span className="font-bold">Score: {score}</span>
        </div>
      </div>

      <div
        className="relative rounded-xl border-2 border-orange-500/50 shadow-2xl overflow-hidden bg-gray-900/80"
        style={{
          width: GRID_SIZE * CELL_SIZE + 4,
          height: GRID_SIZE * CELL_SIZE + 4,
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnakeCell = isSnake(x, y);
          const isFood = food.x === x && food.y === y;
          return (
            <div
              key={i}
              className="absolute border border-gray-800/50"
              style={{
                left: x * CELL_SIZE + 2,
                top: y * CELL_SIZE + 2,
                width: CELL_SIZE - 2,
                height: CELL_SIZE - 2,
                backgroundColor: isHead(x, y)
                  ? 'linear-gradient(135deg, #f97316, #ec4899)'
                  : isSnakeCell
                  ? '#22c55e'
                  : isFood
                  ? '#f97316'
                  : 'transparent',
                background: isHead(x, y)
                  ? 'linear-gradient(135deg, #f97316, #ec4899)'
                  : isSnakeCell
                  ? '#22c55e'
                  : isFood
                  ? 'radial-gradient(circle, #f97316 0%, #ea580c 100%)'
                  : undefined,
                borderRadius: isHead(x, y) ? 4 : isSnakeCell ? 2 : 0,
              }}
            />
          );
        })}
      </div>

      <div className="mt-4 text-center text-white/80 text-sm max-w-[360px]">
        Use <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-orange-300">↑↓←→</kbd> arrow keys to move. Eat the orange dots to grow!
      </div>

      {!started && !gameOver && (
        <p className="mt-2 text-orange-300 text-sm">Press any arrow key to start</p>
      )}

      {gameOver && (
        <div className="mt-6 flex flex-col items-center gap-3">
          <p className="text-xl font-bold text-white">Game Over!</p>
          <p className="text-orange-300">Final score: {score}</p>
          <Button
            onClick={resetGame}
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white"
          >
            <RotateCcw className="h-4 w-4 mr-2" /> Play Again
          </Button>
        </div>
      )}

      <Button asChild variant="outline" size="sm" className="mt-6 border-orange-500/50 text-orange-300 hover:bg-orange-500/20">
        <Link to="/">Back to Portfolio</Link>
      </Button>
    </div>
  );
};

export default Game;
