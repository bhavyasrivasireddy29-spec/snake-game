import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // Make sure food doesn't spawn on the snake
      const isOnSnake = currentSnake.some(
        segment => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const startGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;
      
      // Prevent scrolling when arrow keys are pressed
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      const currDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
          if (currDir.y === 0) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (currDir.y === 0) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (currDir.x === 0) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (currDir.x === 0) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y
        };

        // Check bounds
        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          setIsPlaying(false);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
      setDirection(directionRef.current);
    };

    const speed = Math.max(50, 150 - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, speed);
    
    return () => clearInterval(interval);
  }, [isPlaying, gameOver, food, score, generateFood]);

  return (
    <div id="snake-game-container" className="flex flex-col items-center gap-6 p-0 bg-transparent border-none shadow-none backdrop-blur-none w-full h-full justify-center relative">
      <div id="score-display" className="absolute top-6 right-6 flex text-[#00ff9d] text-[1.5rem] z-50 font-bold tracking-widest uppercase">
        SCORE: {score.toString().padStart(5, '0')}
      </div>

      <div id="game-board-container" className="relative">
        {/* Game Board grid */}
        <div id="game-grid" 
          className="grid border-2 border-[#00ff9d] relative"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, 20px)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 20px)`,
            backgroundImage: 'linear-gradient(rgba(0, 255, 157, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 157, 0.05) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
            boxShadow: '0 0 30px rgba(0, 255, 157, 0.1)',
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`
                  w-[18px] h-[18px] m-[1px]
                  ${isSnakeHead || isSnakeBody ? 'bg-[#00ff9d] shadow-[0_0_10px_#00ff9d] rounded-[2px] z-10 relative' : ''}
                  ${isFood ? 'bg-[#ff0055] shadow-[0_0_15px_rgba(255,0,85,0.6)] rounded-full z-10 relative' : ''}
                `}
              />
            );
          })}
        </div>

        {/* Overlay (Start/Game Over) */}
        {(!isPlaying) && (
          <div id="game-overlay" className="absolute inset-0 bg-[#050505]/90 flex flex-col items-center justify-center border border-[#00ff9d]/30">
            {gameOver && (
              <div className="text-center mb-6">
                <span className="block text-2xl font-bold text-[#ff0055] drop-shadow-[0_0_15px_rgba(255,0,85,0.6)] uppercase mb-2">
                  System Error
                </span>
                <span className="text-[#666666] text-sm tracking-[0.2em] uppercase">
                  Final Score: <span className="text-[#00ff9d]">{score}</span>
                </span>
              </div>
            )}
            
            <button 
              id="initialize-game-btn"
              onClick={startGame}
              className="px-6 py-3 bg-transparent text-[#00ff9d] border border-[#00ff9d] uppercase tracking-[0.2em] hover:bg-[#00ff9d]/10 transition-colors flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(0,255,157,0.2)]"
            >
              <Play className="w-4 h-4 fill-current" />
              {gameOver ? 'Reboot' : 'Initialize'}
            </button>
            <p className="mt-6 text-[#666666] text-xs tracking-widest uppercase">Use Arrow Keys</p>
          </div>
        )}
      </div>
    </div>
  );
}
