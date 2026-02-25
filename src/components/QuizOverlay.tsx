import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Question } from '../types';
import { CheckCircle2, XCircle, Timer, Award } from 'lucide-react';

interface QuizOverlayProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
  questionIndex: number;
  totalQuestions: number;
}

const QuizOverlay: React.FC<QuizOverlayProps> = ({ question, onAnswer, onNext, questionIndex, totalQuestions }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    onAnswer(index === question.correctAnswer);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="absolute inset-0 flex items-center justify-center p-6 z-50 pointer-events-none"
    >
      <div className="bg-slate-900/95 backdrop-blur-xl w-full max-w-2xl rounded-3xl border border-white/10 shadow-2xl p-8 pointer-events-auto overflow-hidden relative">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 h-1 bg-indigo-500 transition-all duration-300" style={{ width: `${((questionIndex + 1) / totalQuestions) * 100}%` }} />

        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 text-indigo-400 font-mono text-sm">
            <Award size={16} />
            <span>SOALAN {questionIndex + 1} / {totalQuestions}</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-8 leading-tight">
          {question.text}
        </h2>

        <div className="grid grid-cols-1 gap-3 mb-8">
          {question.options.map((option, index) => {
            const isCorrect = index === question.correctAnswer;
            const isSelected = selectedOption === index;
            
            let statusClass = "bg-white/5 border-white/10 hover:bg-white/10";
            if (isAnswered) {
              if (isCorrect) statusClass = "bg-emerald-500/20 border-emerald-500/50 text-emerald-400";
              else if (isSelected) statusClass = "bg-red-500/20 border-red-500/50 text-red-400";
              else statusClass = "bg-white/5 border-white/10 opacity-50";
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={isAnswered}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${statusClass}`}
              >
                <span className="font-medium">{option}</span>
                {isAnswered && isCorrect && <CheckCircle2 className="text-emerald-500" size={20} />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="text-red-500" size={20} />}
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="bg-indigo-500/10 border border-indigo-500/20 p-4 rounded-xl">
                <p className="text-sm text-indigo-300 italic">
                  <span className="font-bold not-italic mr-2">Info:</span>
                  {question.explanation}
                </p>
              </div>
              <button
                onClick={onNext}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
              >
                TERUSKAN PERTAHANAN
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default QuizOverlay;
