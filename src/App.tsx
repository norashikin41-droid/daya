/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sword, 
  Shield, 
  Trophy, 
  Skull, 
  Play, 
  RotateCcw, 
  ChevronRight, 
  Info,
  Heart,
  Coins,
  Target,
  Volume2,
  VolumeX
} from 'lucide-react';
import { GameStatus, GameState } from './types';
import { LEVELS } from './data/questions';
import GameCanvas from './components/GameCanvas';
import QuizOverlay from './components/QuizOverlay';

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    status: GameStatus.MENU,
    currentLevel: 0,
    score: 0,
    lives: 5,
    correctAnswers: 0,
    totalQuestionsAsked: 0,
    points: 0,
  });

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [triggerAttack, setTriggerAttack] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audio] = useState(new Audio('https://assets.mixkit.co/music/preview/mixkit-suspense-mystery-678.mp3'));

  useEffect(() => {
    audio.loop = true;
    audio.volume = 0.4;
    
    if (gameState.status === GameStatus.PLAYING || gameState.status === GameStatus.QUIZ) {
      if (!isMuted) {
        audio.play().catch(e => console.log("Autoplay blocked:", e));
      }
    } else {
      audio.pause();
    }

    return () => {
      audio.pause();
    };
  }, [gameState.status, isMuted, audio]);

  const toggleMute = () => {
    if (isMuted) {
      audio.play().catch(e => console.log("Audio play failed:", e));
    } else {
      audio.pause();
    }
    setIsMuted(!isMuted);
  };

  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      status: GameStatus.STORY,
      currentLevel: 0,
      score: 0,
      lives: 5,
      correctAnswers: 0,
      totalQuestionsAsked: 0,
      points: 0
    }));
  };

  const startLevel = () => {
    setGameState(prev => ({ ...prev, status: GameStatus.PLAYING, correctAnswers: 0, totalQuestionsAsked: 0 }));
    setCurrentQuestionIndex(0);
  };

  const handleEnemyReachedGate = useCallback(() => {
    setGameState(prev => {
      const newLives = prev.lives - 1;
      if (newLives <= 0) {
        return { ...prev, lives: 0, status: GameStatus.GAME_OVER };
      }
      return { ...prev, lives: newLives };
    });
  }, []);

  const handleEnemyDefeated = useCallback(() => {
    setGameState(prev => ({ ...prev, points: prev.points + 10, score: prev.score + 5 }));
  }, []);

  const triggerQuiz = () => {
    if (gameState.status === GameStatus.PLAYING) {
      setGameState(prev => ({ ...prev, status: GameStatus.QUIZ }));
    }
  };

  // Trigger quiz every 10 seconds during play
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (gameState.status === GameStatus.PLAYING) {
      interval = setInterval(triggerQuiz, 8000);
    }
    return () => clearInterval(interval);
  }, [gameState.status]);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setTriggerAttack(true);
      setGameState(prev => ({
        ...prev,
        correctAnswers: prev.correctAnswers + 1,
        points: prev.points + 20,
        score: prev.score + 10
      }));
    } else {
      // Penalty: enemy speed or just no attack
      setGameState(prev => ({ ...prev, score: Math.max(0, prev.score - 5) }));
    }
    setGameState(prev => ({ ...prev, totalQuestionsAsked: prev.totalQuestionsAsked + 1 }));
  };

  const nextQuestion = () => {
    const level = LEVELS[gameState.currentLevel];
    if (currentQuestionIndex + 1 < level.questions.length && gameState.totalQuestionsAsked < 10) {
      setCurrentQuestionIndex(prev => prev + 1);
      setGameState(prev => ({ ...prev, status: GameStatus.PLAYING }));
    } else {
      // End of level check
      if (gameState.correctAnswers >= level.minScore) {
        setGameState(prev => ({ ...prev, status: GameStatus.LEVEL_COMPLETE }));
      } else {
        setGameState(prev => ({ ...prev, status: GameStatus.GAME_OVER }));
      }
    }
  };

  const proceedToNextLevel = () => {
    if (gameState.currentLevel + 1 < LEVELS.length) {
      setGameState(prev => ({
        ...prev,
        currentLevel: prev.currentLevel + 1,
        status: GameStatus.STORY
      }));
    } else {
      setGameState(prev => ({ ...prev, status: GameStatus.VICTORY }));
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-indigo-500/30">
      <AnimatePresence mode="wait">
        {/* MENU */}
        {gameState.status === GameStatus.MENU && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
          >
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mb-8 md:mb-12"
            >
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-none mb-4">
                <span className="block text-indigo-500">Pertahanan</span>
                <span className="block">Fizik</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-400 font-medium tracking-widest uppercase">
                ⚔️ Benteng Ilmu ⚔️
              </p>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startGame}
              className="group relative px-8 py-4 md:px-12 md:py-6 bg-white text-black font-black text-lg md:text-2xl rounded-full overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              <span className="relative z-10 flex items-center gap-3">
                MULAKAN PERJUANGAN <Play fill="currentColor" />
              </span>
            </motion.button>

            <button 
              onClick={toggleMute}
              className="mt-8 p-4 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors"
            >
              {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
            </button>

            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl w-full">
              <div className="p-6 border border-white/10 rounded-2xl bg-white/5">
                <Target className="text-indigo-400 mb-4 mx-auto" size={32} />
                <h3 className="font-bold mb-2">3 Peringkat</h3>
                <p className="text-sm text-slate-400">Kuasai Inersia hingga Graviti dalam 3 cabaran epik.</p>
              </div>
              <div className="p-6 border border-white/10 rounded-2xl bg-white/5">
                <Sword className="text-indigo-400 mb-4 mx-auto" size={32} />
                <h3 className="font-bold mb-2">Serangan Fizik</h3>
                <p className="text-sm text-slate-400">Jawab betul untuk melancarkan serangan tenaga.</p>
              </div>
              <div className="p-6 border border-white/10 rounded-2xl bg-white/5">
                <Shield className="text-indigo-400 mb-4 mx-auto" size={32} />
                <h3 className="font-bold mb-2">Pertahankan Kampung</h3>
                <p className="text-sm text-slate-400">Halang tentera bayangan daripada menceroboh.</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* STORY / LEVEL INTRO */}
        {gameState.status === GameStatus.STORY && (
          <motion.div
            key="story"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 max-w-2xl mx-auto"
          >
            <div className="text-indigo-500 mb-8">
              <Info size={64} />
            </div>
            <h2 className="text-4xl font-black mb-6 uppercase tracking-tight text-center">
              Peringkat {gameState.currentLevel + 1}: {LEVELS[gameState.currentLevel].title}
            </h2>
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl mb-12 w-full">
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                Kampung Harmoni dalam bahaya! Tentera bayangan sedang mara. Gunakan pengetahuan anda tentang:
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {LEVELS[gameState.currentLevel].focus.map(f => (
                  <span key={f} className="px-4 py-2 bg-indigo-500/20 text-indigo-400 rounded-full text-sm font-bold border border-indigo-500/30">
                    {f}
                  </span>
                ))}
              </div>
              <p className="mt-8 text-sm text-slate-500 text-center italic">
                * Anda perlu menjawab sekurang-kurangnya 8/10 soalan dengan betul untuk lulus.
              </p>
            </div>
            <button
              onClick={startLevel}
              className="flex items-center gap-2 bg-white text-black px-10 py-4 rounded-full font-black text-xl hover:bg-slate-200 transition-colors"
            >
              SAYA SEDIA <ChevronRight />
            </button>
          </motion.div>
        )}

        {/* PLAYING / QUIZ */}
        {(gameState.status === GameStatus.PLAYING || gameState.status === GameStatus.QUIZ) && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 max-w-6xl mx-auto"
          >
            {/* Header Stats */}
            <div className="flex flex-wrap justify-between items-center mb-4 md:mb-8 gap-4">
              <div className="flex items-center gap-4 md:gap-6">
                <button 
                  onClick={toggleMute}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors"
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <div className="flex items-center gap-2">
                  <Heart className="text-red-500" fill="currentColor" size={18} />
                  <div className="h-3 w-20 md:h-4 md:w-32 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-red-500"
                      initial={{ width: '100%' }}
                      animate={{ width: `${(gameState.lives / 5) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-1 md:gap-2 text-amber-400 font-bold text-sm md:text-base">
                  <Coins size={16} />
                  <span>{gameState.points}</span>
                </div>
              </div>
              
              <div className="bg-white/5 border border-white/10 px-4 py-1.5 md:px-6 md:py-2 rounded-full flex gap-4 md:gap-8 font-mono text-[10px] md:text-sm">
                <div>SKOR: <span className="text-indigo-400">{gameState.score}</span></div>
                <div>BETUL: <span className="text-emerald-400">{gameState.correctAnswers}/10</span></div>
              </div>
            </div>

            <div className="relative">
              <GameCanvas 
                status={gameState.status} 
                onEnemyReachedGate={handleEnemyReachedGate}
                onEnemyDefeated={handleEnemyDefeated}
                onTriggerQuiz={triggerQuiz}
                triggerAttack={triggerAttack}
                setTriggerAttack={setTriggerAttack}
              />
              
              <AnimatePresence>
                {gameState.status === GameStatus.QUIZ && (
                  <QuizOverlay 
                    question={LEVELS[gameState.currentLevel].questions[currentQuestionIndex]}
                    onAnswer={handleAnswer}
                    onNext={nextQuestion}
                    questionIndex={gameState.totalQuestionsAsked}
                    totalQuestions={10}
                  />
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400">
                <Info size={24} />
              </div>
              <div>
                <h4 className="font-bold text-indigo-400 uppercase text-xs tracking-widest mb-1">Misi Semasa</h4>
                <p className="text-slate-400 text-sm">Jawab soalan fizik yang muncul untuk mengaktifkan menara pertahanan!</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* LEVEL COMPLETE */}
        {gameState.status === GameStatus.LEVEL_COMPLETE && (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
          >
            <div className="w-24 h-24 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mb-8 border border-emerald-500/30">
              <Trophy size={48} />
            </div>
            <h2 className="text-5xl font-black mb-4 uppercase tracking-tighter">Peringkat Selesai!</h2>
            <p className="text-xl text-slate-400 mb-12">Anda telah berjaya mempertahankan Kampung Harmoni.</p>
            
            <div className="grid grid-cols-2 gap-4 w-full max-w-md mb-12">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="text-xs text-slate-500 uppercase font-bold mb-1">Ketepatan</div>
                <div className="text-3xl font-black text-emerald-400">{gameState.correctAnswers * 10}%</div>
              </div>
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <div className="text-xs text-slate-500 uppercase font-bold mb-1">Mata Bonus</div>
                <div className="text-3xl font-black text-amber-400">+{gameState.points}</div>
              </div>
            </div>

            <button
              onClick={proceedToNextLevel}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-12 py-5 rounded-full font-black text-xl shadow-xl shadow-indigo-500/20 transition-all"
            >
              KE PERINGKAT SETERUSNYA
            </button>
          </motion.div>
        )}

        {/* GAME OVER */}
        {gameState.status === GameStatus.GAME_OVER && (
          <motion.div
            key="gameover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
          >
            <div className="w-24 h-24 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mb-8 border border-red-500/30">
              <Skull size={48} />
            </div>
            <h2 className="text-5xl font-black mb-4 uppercase tracking-tighter">Kampung Musnah!</h2>
            <p className="text-xl text-slate-400 mb-12">Tentera bayangan telah menembusi pertahanan anda.</p>
            
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl mb-12 w-full max-w-md">
              <h4 className="font-bold text-indigo-400 mb-4 uppercase text-sm tracking-widest">Analisis Prestasi</h4>
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Skor Akhir:</span>
                  <span className="font-bold">{gameState.score}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Jawapan Betul:</span>
                  <span className="font-bold text-red-400">{gameState.correctAnswers}/10</span>
                </div>
                <p className="text-xs text-slate-500 mt-4 leading-relaxed">
                  Tip: Ulang kaji topik <span className="text-indigo-400 font-bold">{LEVELS[gameState.currentLevel].focus.join(", ")}</span> untuk memperkukuhkan benteng ilmu anda.
                </p>
              </div>
            </div>

            <button
              onClick={startGame}
              className="flex items-center gap-2 bg-white text-black px-12 py-5 rounded-full font-black text-xl hover:bg-slate-200 transition-all"
            >
              CUBA LAGI <RotateCcw size={20} />
            </button>
          </motion.div>
        )}

        {/* VICTORY */}
        {gameState.status === GameStatus.VICTORY && (
          <motion.div
            key="victory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center min-h-screen p-6 text-center"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-32 h-32 bg-amber-500/20 text-amber-500 rounded-full flex items-center justify-center mb-8 border border-amber-500/30 shadow-[0_0_50px_rgba(245,158,11,0.2)]"
            >
              <Trophy size={64} />
            </motion.div>
            <h2 className="text-6xl font-black mb-4 uppercase tracking-tighter">Wira Fizik!</h2>
            <p className="text-2xl text-slate-400 mb-12">Kampung Harmoni kini selamat selamanya.</p>
            
            <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] mb-12 w-full max-w-2xl">
              <h3 className="text-2xl font-bold mb-8 text-indigo-400">Sijil Pencapaian</h3>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-xs text-slate-500 uppercase mb-1">Jumlah Skor</div>
                  <div className="text-4xl font-black">{gameState.score}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-500 uppercase mb-1">Peringkat</div>
                  <div className="text-4xl font-black text-amber-400">S+</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-slate-500 uppercase mb-1">Mata Ilmu</div>
                  <div className="text-4xl font-black text-indigo-400">{gameState.points}</div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setGameState(prev => ({ ...prev, status: GameStatus.MENU }))}
              className="bg-white text-black px-12 py-5 rounded-full font-black text-xl hover:bg-slate-200 transition-all"
            >
              KEMBALI KE MENU
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
