import React, { useEffect, useRef, useState } from 'react';
import { GameStatus } from '../types';
import { Sword } from 'lucide-react';

interface GameCanvasProps {
  status: GameStatus;
  onEnemyReachedGate: () => void;
  onEnemyDefeated: () => void;
  onTriggerQuiz: () => void;
  triggerAttack: boolean;
  setTriggerAttack: (val: boolean) => void;
}

class Enemy {
  x: number;
  y: number;
  speed: number;
  health: number;
  maxHealth: number;
  id: number;
  radius: number = 28; // Increased from 20 for easier clicking

  constructor(x: number, y: number, speed: number, health: number) {
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.health = health;
    this.maxHealth = health;
    this.id = Math.random();
  }

  update() {
    this.x += this.speed;
  }

  draw(ctx: CanvasRenderingContext2D) {
    // Shadow body - more "iconic" look
    ctx.save();
    ctx.shadowBlur = 15;
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    // Body
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Helmet/Head detail
    ctx.fillStyle = '#333';
    ctx.beginPath();
    ctx.arc(this.x, this.y - 5, this.radius * 0.7, Math.PI, 0);
    ctx.fill();

    // Glowing eyes
    ctx.fillStyle = '#ff3333';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff0000';
    ctx.beginPath();
    ctx.arc(this.x - 10, this.y - 2, 4, 0, Math.PI * 2);
    ctx.arc(this.x + 10, this.y - 2, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Health bar
    const barWidth = 50;
    ctx.fillStyle = '#333';
    ctx.fillRect(this.x - barWidth / 2, this.y - 45, barWidth, 6);
    ctx.fillStyle = '#ff3333';
    ctx.fillRect(this.x - barWidth / 2, this.y - 45, (this.health / this.maxHealth) * barWidth, 6);
  }

  isPointInside(x: number, y: number) {
    const dx = this.x - x;
    const dy = this.y - y;
    return Math.sqrt(dx * dx + dy * dy) < this.radius + 10; // Extra padding for easier clicking
  }
}

class Projectile {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  speed: number;
  active: boolean;

  constructor(x: number, y: number, targetX: number, targetY: number) {
    this.x = x;
    this.y = y;
    this.targetX = targetX;
    this.targetY = targetY;
    this.speed = 10;
    this.active = true;
  }

  update() {
    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist < 10) {
      this.active = false;
      return;
    }

    this.x += (dx / dist) * this.speed;
    this.y += (dy / dist) * this.speed;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#00f2ff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#00f2ff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

const GameCanvas: React.FC<GameCanvasProps> = ({ status, onEnemyReachedGate, onEnemyDefeated, onTriggerQuiz, triggerAttack, setTriggerAttack }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const enemiesRef = useRef<Enemy[]>([]);
  const projectilesRef = useRef<Projectile[]>([]);
  const [enemiesCount, setEnemiesCount] = useState(0);
  const requestRef = useRef<number>();
  const lastSpawnTime = useRef<number>(0);
  const dimensions = useRef({ width: 800, height: 400 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        dimensions.current = { width, height };
        if (canvasRef.current) {
          canvasRef.current.width = width;
          canvasRef.current.height = height;
        }
      }
    });

    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (status !== GameStatus.PLAYING) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if any enemy was clicked
    const clickedEnemy = enemiesRef.current.find(enemy => enemy.isPointInside(x, y));
    if (clickedEnemy) {
      onTriggerQuiz();
    }
  };

  const spawnEnemy = () => {
    const { height } = dimensions.current;
    const newEnemy = new Enemy(-50, height * 0.75, 0.4 + Math.random() * 0.3, 100);
    enemiesRef.current.push(newEnemy);
    setEnemiesCount(enemiesRef.current.length);
  };

  const launchAttack = () => {
    if (enemiesRef.current.length > 0) {
      const { width, height } = dimensions.current;
      const target = enemiesRef.current[0];
      const newProjectile = new Projectile(width * 0.85, height * 0.75, target.x, target.y);
      projectilesRef.current.push(newProjectile);
    }
  };

  useEffect(() => {
    if (triggerAttack) {
      launchAttack();
      setTriggerAttack(false);
    }
  }, [triggerAttack]);

  const animate = (time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = dimensions.current;
    ctx.clearRect(0, 0, width, height);

    // Draw Background (Kampung Path)
    ctx.fillStyle = '#2d5a27'; // Grass
    ctx.fillRect(0, 0, width, height);
    
    ctx.fillStyle = '#8b4513'; // Path
    ctx.fillRect(0, height * 0.625, width, height * 0.25);

    // Draw Village Gate
    ctx.fillStyle = '#deb887';
    ctx.fillRect(width * 0.93, height * 0.5, width * 0.07, height * 0.5);
    ctx.strokeStyle = '#5d4037';
    ctx.lineWidth = 2;
    ctx.strokeRect(width * 0.93, height * 0.5, width * 0.07, height * 0.5);

    // Draw Tower
    ctx.fillStyle = '#455a64';
    ctx.fillRect(width * 0.85, height * 0.55, width * 0.05, height * 0.15);
    ctx.fillStyle = '#263238';
    ctx.beginPath();
    ctx.moveTo(width * 0.83, height * 0.55);
    ctx.lineTo(width * 0.92, height * 0.55);
    ctx.lineTo(width * 0.875, height * 0.45);
    ctx.fill();

    if (status === GameStatus.PLAYING || status === GameStatus.QUIZ) {
      // Spawn logic
      if (time - lastSpawnTime.current > 3000 && status === GameStatus.PLAYING) {
        spawnEnemy();
        lastSpawnTime.current = time;
      }

      // Update Enemies
      const enemies = enemiesRef.current;
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        if (status === GameStatus.PLAYING) e.update();
        
        if (e.x > width * 0.93) {
          enemies.splice(i, 1);
          setEnemiesCount(enemies.length);
          setTimeout(() => onEnemyReachedGate(), 0);
        }
      }

      // Update Projectiles
      const projectiles = projectilesRef.current;
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        p.update();

        if (!p.active) {
          projectiles.splice(i, 1);
          continue;
        }

        // Collision detection
        for (let j = enemies.length - 1; j >= 0; j--) {
          const e = enemies[j];
          const dx = p.x - e.x;
          const dy = p.y - e.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < e.radius) {
            e.health -= 50;
            p.active = false;
            if (e.health <= 0) {
              enemies.splice(j, 1);
              setEnemiesCount(enemies.length);
              setTimeout(() => onEnemyDefeated(), 0);
            }
            break;
          }
        }
      }
    }

    enemiesRef.current.forEach(e => e.draw(ctx));
    projectilesRef.current.forEach(p => p.draw(ctx));

    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [status]);

  return (
    <div ref={containerRef} className="relative w-full h-[300px] md:h-[400px] bg-black rounded-xl overflow-hidden shadow-2xl border-4 border-slate-800 group">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="w-full h-full block cursor-crosshair"
      />
      
      {/* HUD Overlay */}
      <div className="absolute top-4 left-4 flex flex-col gap-3">
        <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-white flex items-center gap-3 shadow-lg">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-xs font-black tracking-widest uppercase">Musuh: {enemiesCount}</span>
        </div>

        {status === GameStatus.PLAYING && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTriggerQuiz();
            }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-2xl border border-indigo-400/50 shadow-xl shadow-indigo-500/20 transition-all flex items-center gap-3 active:scale-95 group/btn"
          >
            <div className="bg-white/20 p-2 rounded-lg group-hover/btn:rotate-12 transition-transform">
              <Sword size={20} />
            </div>
            <span className="font-black text-sm tracking-tighter uppercase">Serang Sekarang!</span>
          </button>
        )}
      </div>

      {/* Click Hint */}
      {status === GameStatus.PLAYING && enemiesCount > 0 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-black/40 backdrop-blur-sm px-4 py-1 rounded-full border border-white/10 text-[10px] text-slate-400 uppercase tracking-widest">
            Klik pada musuh untuk menyerang
          </div>
        </div>
      )}
    </div>
  );
};

export default GameCanvas;
