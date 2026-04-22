import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const lastUpdateRef = useRef(0);
  const nextDirectionRef = useRef(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: {x: number, y: number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setIsGameOver(false);
    setIsPlaying(true);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || !isPlaying) return;

    setSnake(prevSnake => {
      const currentDir = nextDirectionRef.current;
      setDirection(currentDir);
      
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + currentDir.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + currentDir.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        setIsPlaying(false);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, isGameOver, isPlaying, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) nextDirectionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (direction.y === 0) nextDirectionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (direction.x === 0) nextDirectionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (direction.x === 0) nextDirectionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (isPlaying && !isGameOver) {
      const speed = Math.max(150 - Math.floor(score / 50) * 10, 60);
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPlaying, isGameOver, score]);

  return (
    <div id="game-container" className="flex flex-col items-center gap-6 p-4">
      <div className="flex justify-between w-full max-w-[400px] mb-2 px-2">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-white/50">Score</span>
          <span className="text-2xl font-mono font-bold text-neon-cyan neon-text-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-white/50">Best</span>
          <span className="text-2xl font-mono font-bold text-neon-pink neon-text-pink">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative glass-panel rounded-xl overflow-hidden p-1 shadow-2xl">
        <div 
          className="grid gap-[1px] bg-white/5" 
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            width: 'min(80vw, 400px)',
            height: 'min(80vw, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.slice(1).some(s => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div key={i} className="relative aspect-square">
                {isFood && (
                  <motion.div 
                    layoutId="food"
                    className="absolute inset-[20%] rounded-full bg-neon-pink neon-glow-pink"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
                {isSnakeHead && (
                  <motion.div 
                    layoutId="snake-head"
                    className="absolute inset-[10%] rounded-sm bg-neon-cyan neon-glow-cyan z-10"
                  />
                )}
                {isSnakeBody && (
                  <div className="absolute inset-[10%] rounded-sm bg-neon-cyan/40" />
                )}
              </div>
            );
          })}
        </div>

        <AnimatePresence>
          {!isPlaying && !isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-8 text-center"
            >
              <div className="border border-neon-cyan px-3 py-1 mb-2">
                <span className="text-[10px] font-mono font-bold text-neon-cyan uppercase tracking-[0.2em] neon-text-cyan">
                  Snakegame
                </span>
              </div>
              <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white mb-2">Neon Snake</h2>
              <p className="text-white/60 mb-8 text-sm">Use arrow keys to navigate the grid. Collect items to increase your pulse.</p>
              <button 
                onClick={() => setIsPlaying(true)}
                className="group relative flex items-center justify-center w-20 h-20 rounded-full border-2 border-neon-cyan transition-all hover:scale-110 active:scale-95"
              >
                <Play className="w-8 h-8 text-neon-cyan fill-neon-cyan group-hover:scale-110 transition-transform" />
                <div className="absolute inset-0 rounded-full animate-ping border border-neon-cyan opacity-20" />
              </button>
            </motion.div>
          )}

          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-8 text-center"
            >
              <Trophy className="w-16 h-16 text-neon-pink mb-4 opacity-50" />
              <h2 className="text-4xl font-black italic uppercase tracking-tighter text-neon-pink neon-text-pink mb-2">System Failure</h2>
              <p className="text-white/60 mb-8">Final Score: {score}</p>
              <button 
                onClick={resetGame}
                className="flex items-center gap-2 px-8 py-3 rounded-full bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-neon-cyan hover:text-black transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]"
              >
                <RotateCcw className="w-4 h-4" />
                Retry Matrix
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4 items-center text-xs text-white/40 uppercase tracking-[0.2em]">
        <span>Arrows to move</span>
        <div className="w-1 h-1 rounded-full bg-white/20" />
        <span>Don't hit the wall</span>
      </div>
    </div>
  );
}
