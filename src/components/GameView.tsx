import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Trophy, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  RotateCcw,
  Home
} from 'lucide-react';
import { GameState, cn } from '../types';

interface GameViewProps {
  onComplete: (score: number) => void;
  onNavigate: (page: string) => void;
}

const QUESTIONS = [
  {
    id: 1,
    question: "¿Qué significa 'Prompt Engineering'?",
    options: [
      "Reparar hardware de IA",
      "Diseñar instrucciones precisas para modelos de IA",
      "Programar en lenguaje ensamblador",
      "Vender servicios de nube"
    ],
    correct: 1,
    feedback: "¡Correcto! Es el arte de estructurar el texto para que la IA lo entienda mejor."
  },
  {
    id: 2,
    question: "En Whirlpool, ¿quién centraliza la gobernanza de la IA?",
    options: [
      "Recursos Humanos",
      "Finanzas",
      "GIT Labs",
      "Ventas"
    ],
    correct: 2,
    feedback: "¡Exacto! GIT Labs es el corazón de la innovación en IA de Whirlpool."
  },
  {
    id: 3,
    question: "Verdadero o Falso: Gemini puede analizar hojas de cálculo complejas.",
    options: [
      "Verdadero",
      "Falso"
    ],
    correct: 0,
    feedback: "¡Correcto! Gemini es excelente analizando datos estructurados en Sheets."
  },
  {
    id: 4,
    question: "¿Cuál es el límite sugerido para archivos cargados directamente?",
    options: [
      "1 MB",
      "5 MB",
      "100 MB",
      "Sin límite"
    ],
    correct: 1,
    feedback: "¡Bien! Para archivos más pesados, recomendamos usar enlaces externos."
  }
];

export const GameView: React.FC<GameViewProps> = ({ onComplete, onNavigate }) => {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    lives: 3,
    currentRound: 0,
    progress: 0,
    isGameOver: false,
    history: []
  });

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timer, setTimer] = useState(600); // 10 minutes

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleOptionSelect = (index: number) => {
    if (showFeedback) return;
    setSelectedOption(index);
    const correct = index === QUESTIONS[gameState.currentRound].correct;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 100,
        progress: ((prev.currentRound + 1) / QUESTIONS.length) * 100,
        history: [...prev.history, { question: QUESTIONS[prev.currentRound].question, isCorrect: true }]
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        lives: prev.lives - 1,
        isGameOver: prev.lives - 1 <= 0,
        history: [...prev.history, { question: QUESTIONS[prev.currentRound].question, isCorrect: false }]
      }));
    }
  };

  const nextQuestion = () => {
    if (gameState.currentRound + 1 >= QUESTIONS.length) {
      setGameState(prev => ({ ...prev, isGameOver: true }));
    } else {
      setGameState(prev => ({
        ...prev,
        currentRound: prev.currentRound + 1
      }));
      setSelectedOption(null);
      setShowFeedback(false);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (gameState.isGameOver) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center animate-in zoom-in duration-500">
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
          <div className="w-24 h-24 bg-whirlpool-light rounded-full flex items-center justify-center mx-auto mb-6 text-whirlpool-blue">
            <Trophy size={48} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">¡Reto Finalizado!</h2>
          <p className="text-slate-500 mt-2">Has completado tu sesión de entrenamiento hoy.</p>
          
          <div className="grid grid-cols-2 gap-4 my-8">
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Puntaje Final</p>
              <p className="text-3xl font-black text-whirlpool-blue">{gameState.score}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Aciertos</p>
              <p className="text-3xl font-black text-emerald-500">{gameState.history.filter(h => h.isCorrect).length}</p>
            </div>
          </div>

          <div className="space-y-3">
            <button 
              onClick={() => {
                onComplete(gameState.score);
                onNavigate('dashboard');
              }} 
              className="btn-primary w-full py-4 text-lg"
            >
              Finalizar y Guardar Progreso
            </button>
            <button 
              onClick={() => window.location.reload()} 
              className="btn-outline w-full py-4 text-lg"
            >
              <RotateCcw size={20} />
              Intentar de Nuevo
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = QUESTIONS[gameState.currentRound];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Game Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            {[...Array(3)].map((_, i) => (
              <Heart 
                key={i} 
                size={24} 
                className={cn(i < gameState.lives ? "text-red-500 fill-red-500" : "text-slate-200")} 
              />
            ))}
          </div>
          <div className="h-8 w-px bg-slate-200"></div>
          <div className="flex items-center gap-2 text-slate-500 font-bold">
            <Clock size={20} />
            {formatTime(timer)}
          </div>
        </div>

        <div className="flex-1 max-w-xs">
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
            <span>Progreso</span>
            <span>{Math.round(gameState.progress)}%</span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${gameState.progress}%` }}
              className="bg-whirlpool-accent h-full rounded-full"
            />
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Score</p>
          <p className="text-2xl font-black text-whirlpool-blue">{gameState.score}</p>
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={gameState.currentRound}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 min-h-[400px] flex flex-col"
        >
          <div className="mb-8">
            <span className="bg-whirlpool-light text-whirlpool-blue px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              Pregunta {gameState.currentRound + 1} de {QUESTIONS.length}
            </span>
            <h3 className="text-2xl font-bold text-slate-800 mt-4">{currentQ.question}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                disabled={showFeedback}
                className={cn(
                  "p-6 rounded-2xl border-2 text-left transition-all duration-200 font-medium text-lg",
                  selectedOption === index 
                    ? (index === currentQ.correct ? "border-emerald-500 bg-emerald-50 text-emerald-700" : "border-red-500 bg-red-50 text-red-700")
                    : "border-slate-100 hover:border-whirlpool-accent hover:bg-whirlpool-light text-slate-600",
                  showFeedback && index === currentQ.correct && "border-emerald-500 bg-emerald-50 text-emerald-700"
                )}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showFeedback && index === currentQ.correct && <CheckCircle2 className="text-emerald-500" />}
                  {showFeedback && selectedOption === index && index !== currentQ.correct && <XCircle className="text-red-500" />}
                </div>
              </button>
            ))}
          </div>

          {showFeedback && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "mt-8 p-6 rounded-2xl flex items-center justify-between gap-4",
                isCorrect ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"
              )}
            >
              <div className="flex items-center gap-4">
                {isCorrect ? <CheckCircle2 size={32} /> : <XCircle size={32} />}
                <div>
                  <p className="font-bold text-lg">{isCorrect ? "¡Excelente!" : "¡Ups! Casi..."}</p>
                  <p className="text-sm opacity-80">{currentQ.feedback}</p>
                </div>
              </div>
              <button onClick={nextQuestion} className="btn-primary whitespace-nowrap">
                Siguiente
                <ArrowRight size={20} />
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center">
        <button onClick={() => onNavigate('dashboard')} className="flex items-center gap-2 text-slate-400 hover:text-whirlpool-blue transition-colors font-bold text-sm">
          <Home size={18} />
          Abandonar reto
        </button>
      </div>
    </div>
  );
};
