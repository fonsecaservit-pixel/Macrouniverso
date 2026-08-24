import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { 
  X, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  Award, 
  RotateCcw, 
  ArrowRight,
  Sparkles,
  Layers,
  ChevronRight,
  BookOpen,
  Check,
  Compass,
  Volume2,
  VolumeX,
  Volume1,
  Square,
  Play,
  Gauge
} from 'lucide-react';
import { QuizQuestion, CelestialNode, QuizBlock } from '../types/macrocosmos';
import { QUIZ_BLOCKS } from '../data/quizDatabase';

interface CosmicQuizProps {
  questions: QuizQuestion[];
  allNodes: CelestialNode[];
  onClose: () => void;
  onFocusNode: (nodeId: string) => void;
}

export const CosmicQuiz: React.FC<CosmicQuizProps> = ({
  questions: propQuestions,
  allNodes,
  onClose,
  onFocusNode,
}) => {
  // Navigation mode: 'select_block' | 'in_quiz' | 'finished_block'
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>('block-1');
  const [isExamModeAll, setIsExamModeAll] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'select_block' | 'in_quiz'>('select_block');

  // Quiz state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Voice narration states
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0); // 0.9, 1.0, 1.15
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Scores record per block: { [blockId: string]: { score: number, total: number, date: string } }
  const [blockScores, setBlockScores] = useState<Record<string, { score: number; total: number }>>({});

  // Active question set
  const currentBlock = useMemo(() => {
    return QUIZ_BLOCKS.find((b) => b.id === selectedBlockId) || QUIZ_BLOCKS[0];
  }, [selectedBlockId]);

  const activeQuestions: QuizQuestion[] = useMemo(() => {
    if (isExamModeAll) {
      return propQuestions && propQuestions.length > 0 ? propQuestions : QUIZ_BLOCKS.flatMap(b => b.questions);
    }
    return currentBlock?.questions || [];
  }, [isExamModeAll, currentBlock, propQuestions]);

  const currentQ = activeQuestions[currentIndex];

  // Helper to stop any ongoing speech
  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  // Helper to narrate text using SpeechSynthesis
  const speakText = useCallback((text: string, onEndCallback?: () => void) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    if (!text || text.trim().length === 0) {
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-MX';
    utterance.rate = speechRate;
    utterance.pitch = 1.0;

    // Search for best Spanish voice
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(v => 
      v.lang === 'es-MX' || 
      v.lang === 'es-ES' || 
      v.lang === 'es-US' || 
      v.lang.startsWith('es') ||
      v.name.toLowerCase().includes('spanish') ||
      v.name.toLowerCase().includes('español')
    );
    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      if (onEndCallback) onEndCallback();
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    currentUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [speechRate]);

  // Clean speech when closing component or navigating away
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  // Automatic question narration when navigating to a new question (if voice is enabled and not answered yet)
  useEffect(() => {
    if (viewMode === 'in_quiz' && !isFinished && !isAnswered && voiceEnabled && currentQ) {
      const letters = ['A', 'B', 'C', 'D'];
      const optionsText = currentQ.options
        .map((opt, i) => `Opción ${letters[i]}: ${opt}`)
        .join('. ');

      const script = `Pregunta ${currentIndex + 1}. ${currentQ.question}. Las opciones son: ${optionsText}`;
      speakText(script);
    } else if (!voiceEnabled) {
      stopSpeech();
    }
  }, [currentIndex, viewMode, isFinished, isAnswered, voiceEnabled, currentQ, speakText, stopSpeech]);

  const handleStartBlock = (blockId: string) => {
    stopSpeech();
    setSelectedBlockId(blockId);
    setIsExamModeAll(false);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
    setViewMode('in_quiz');
  };

  const handleStartFullExam = () => {
    stopSpeech();
    setIsExamModeAll(true);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
    setViewMode('in_quiz');
  };

  const handleSelectOption = (idx: number) => {
    if (isAnswered || !currentQ) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = idx === currentQ.correctIndex;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (voiceEnabled) {
      const letters = ['A', 'B', 'C', 'D'];
      if (isCorrect) {
        const correctPraise = [
          '¡Correcto! Excelente deducción macroeconómica.',
          '¡Respuesta correcta! Gran dominio teórico.',
          '¡Muy bien! Acertaste con precisión.'
        ][Math.floor(Math.random() * 3)];
        
        const explanationScript = `${correctPraise} Fundamentación macroeconómica: ${currentQ.explanation}`;
        speakText(explanationScript);
      } else {
        const correctLetter = letters[currentQ.correctIndex];
        const correctText = currentQ.options[currentQ.correctIndex];
        const incorrectScript = `Respuesta incorrecta. La opción acertada es la ${correctLetter}: ${correctText}. Fundamentación: ${currentQ.explanation}`;
        speakText(incorrectScript);
      }
    }
  };

  const handleNext = () => {
    stopSpeech();
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      const finalScore = score + (selectedOption === currentQ?.correctIndex && !isAnswered ? 1 : 0);
      if (selectedBlockId && !isExamModeAll) {
        setBlockScores(prev => ({
          ...prev,
          [selectedBlockId]: { score: finalScore, total: activeQuestions.length }
        }));
      }
      setIsFinished(true);

      if (voiceEnabled) {
        const percent = Math.round((finalScore / activeQuestions.length) * 100);
        const completionScript = `¡Evaluación completada! Has obtenido ${finalScore} aciertos de ${activeQuestions.length} preguntas, con una precisión del ${percent} por ciento.`;
        speakText(completionScript);
      }
    }
  };

  const handleRestartCurrent = () => {
    stopSpeech();
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  const handleNextBlock = () => {
    stopSpeech();
    if (!currentBlock) return;
    const nextBlockNum = currentBlock.blockNumber + 1;
    if (nextBlockNum <= 10) {
      const nextBlock = QUIZ_BLOCKS.find(b => b.blockNumber === nextBlockNum);
      if (nextBlock) {
        handleStartBlock(nextBlock.id);
      }
    } else {
      setViewMode('select_block');
    }
  };

  const toggleVoiceNarration = () => {
    if (voiceEnabled) {
      stopSpeech();
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);
      // If currently looking at a question, speak it immediately
      if (viewMode === 'in_quiz' && !isFinished && currentQ) {
        if (!isAnswered) {
          const letters = ['A', 'B', 'C', 'D'];
          const optionsText = currentQ.options
            .map((opt, i) => `Opción ${letters[i]}: ${opt}`)
            .join('. ');
          const script = `Pregunta ${currentIndex + 1}. ${currentQ.question}. Las opciones son: ${optionsText}`;
          speakText(script);
        } else {
          const letters = ['A', 'B', 'C', 'D'];
          const isCorrect = selectedOption === currentQ.correctIndex;
          if (isCorrect) {
            speakText(`¡Correcto! Fundamentación macroeconómica: ${currentQ.explanation}`);
          } else {
            const correctLetter = letters[currentQ.correctIndex];
            const correctText = currentQ.options[currentQ.correctIndex];
            speakText(`Respuesta incorrecta. La opción correcta es la ${correctLetter}: ${correctText}. Fundamentación: ${currentQ.explanation}`);
          }
        }
      }
    }
  };

  const handleManualReplay = () => {
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    if (!currentQ) return;

    if (!isAnswered) {
      const letters = ['A', 'B', 'C', 'D'];
      const optionsText = currentQ.options
        .map((opt, i) => `Opción ${letters[i]}: ${opt}`)
        .join('. ');
      speakText(`Pregunta ${currentIndex + 1}. ${currentQ.question}. Las opciones son: ${optionsText}`);
    } else {
      const letters = ['A', 'B', 'C', 'D'];
      const isCorrect = selectedOption === currentQ.correctIndex;
      if (isCorrect) {
        speakText(`¡Correcto! Fundamentación macroeconómica: ${currentQ.explanation}`);
      } else {
        const correctLetter = letters[currentQ.correctIndex];
        const correctText = currentQ.options[currentQ.correctIndex];
        speakText(`Respuesta incorrecta. La opción correcta es la ${correctLetter}: ${correctText}. Fundamentación: ${currentQ.explanation}`);
      }
    }
  };

  const cycleSpeed = () => {
    const nextRate = speechRate === 1.0 ? 1.2 : speechRate === 1.2 ? 0.9 : 1.0;
    setSpeechRate(nextRate);
    if (isSpeaking) {
      stopSpeech();
    }
  };

  const relatedNode = allNodes.find((n) => n.id === currentQ?.relatedNodeId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
      <div className="bg-slate-950/95 border border-emerald-500/30 rounded-3xl w-full max-w-4xl shadow-[0_0_60px_rgba(16,185,129,0.2)] flex flex-col max-h-[92vh] overflow-hidden text-slate-200">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 bg-slate-950/80 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center flex-wrap gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white font-outfit">
                  Quiz del Astrónomo Económico
                </h2>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2.5 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                  10 Bloques · 200 Reactivos
                </span>
                {isSpeaking && (
                  <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 animate-pulse">
                    <Volume2 className="w-3 h-3 text-cyan-400" />
                    <span>Narrando...</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Cuestionario clasificado en 10 bloques temáticos con narración por voz y retroalimentación pedagógica
              </p>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {/* Voice Master Toggle Button */}
            <button
              onClick={toggleVoiceNarration}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold font-mono transition-all ${
                voiceEnabled
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                  : 'bg-white/5 text-slate-400 border-white/10 hover:text-slate-200'
              }`}
              title={voiceEnabled ? 'Desactivar voz automática' : 'Activar voz automática'}
            >
              {voiceEnabled ? (
                <>
                  <Volume2 className={`w-3.5 h-3.5 ${isSpeaking ? 'text-emerald-400 animate-bounce' : ''}`} />
                  <span className="hidden sm:inline">Voz:</span>
                  <span className="text-emerald-400 font-bold">Activa</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Voz:</span>
                  <span>Muda</span>
                </>
              )}
            </button>

            {/* Voice Speed Toggle */}
            {voiceEnabled && (
              <button
                onClick={cycleSpeed}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold transition-colors"
                title="Cambiar velocidad de narración"
              >
                <Gauge className="w-3 h-3" />
                <span>{speechRate}x</span>
              </button>
            )}

            {viewMode === 'in_quiz' && (
              <button
                onClick={() => {
                  stopSpeech();
                  setViewMode('select_block');
                }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-emerald-300 border border-emerald-500/30 text-xs font-semibold font-mono transition-colors"
              >
                <Layers className="w-4 h-4" />
                <span>Ver Bloques</span>
              </button>
            )}
            <button
              onClick={() => {
                stopSpeech();
                onClose();
              }}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
              title="Cerrar Quiz"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body Container */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 custom-scrollbar">

          {/* ========================================================================= */}
          {/* VIEW 1: BLOCK SELECTOR                                                   */}
          {/* ========================================================================= */}
          {viewMode === 'select_block' && (
            <div className="space-y-6">
              {/* Introduction Banner & Marathon Mode */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-cyan-950/30 to-slate-900/60 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase font-bold tracking-wider">
                    <Compass className="w-4 h-4" />
                    <span>Selección de Módulo Temático</span>
                  </div>
                  <h3 className="text-white font-bold text-base sm:text-lg">
                    Elige un bloque de 20 reactivos para evaluar tus conocimientos
                  </h3>
                  <p className="text-xs text-slate-300 max-w-xl">
                    Cada bloque evalúa dimensiones específicas: escuelas de pensamiento, balanza de pagos, identidades ahorro-inversión, política fiscal y regímenes cambiarios.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleStartFullExam}
                    className="px-4 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold font-mono transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Maratón Completo (200 Preguntas)</span>
                  </button>
                </div>
              </div>

              {/* Grid of 10 Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {QUIZ_BLOCKS.map((block) => {
                  const savedScore = blockScores[block.id];
                  const hasCompleted = savedScore !== undefined;

                  return (
                    <div
                      key={block.id}
                      onClick={() => handleStartBlock(block.id)}
                      className="group p-4 sm:p-5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-emerald-500/50 transition-all cursor-pointer flex flex-col justify-between space-y-3 relative overflow-hidden"
                    >
                      {/* Accent highlight */}
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-emerald-500 to-cyan-500 opacity-60 group-hover:opacity-100 transition-opacity" />

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold font-mono">
                              Bloque {block.blockNumber}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">
                              {block.rangeLabel}
                            </span>
                          </div>

                          {hasCompleted && (
                            <span className="flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300">
                              <Check className="w-3 h-3" />
                              {savedScore.score} / {savedScore.total}
                            </span>
                          )}
                        </div>

                        <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-300 transition-colors font-outfit line-clamp-1">
                          {block.title}
                        </h4>

                        <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                          {block.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1 border-t border-white/5 text-slate-400 group-hover:text-emerald-300 font-mono">
                        <span>{block.questions.length} Preguntas</span>
                        <span className="flex items-center gap-1 font-bold">
                          Iniciar Bloque
                          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW 2: IN QUIZ & RESULTS                                                */}
          {/* ========================================================================= */}
          {viewMode === 'in_quiz' && (
            <div>
              {!isFinished ? (
                <div className="space-y-5">
                  {/* Top Bar: Block Header & Question Counter */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400 border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setViewMode('select_block')}
                        className="text-emerald-400 hover:text-emerald-300 font-mono text-[11px] flex items-center gap-1"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>{isExamModeAll ? 'Maratón Completo' : `Bloque ${currentBlock?.blockNumber}: ${currentBlock?.title}`}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-slate-300">
                        Reactivo <strong className="text-emerald-400">{currentIndex + 1}</strong> de {activeQuestions.length}
                      </span>
                      {relatedNode && (
                        <button
                          onClick={() => {
                            onClose();
                            onFocusNode(relatedNode.id);
                          }}
                          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-mono text-[11px] bg-cyan-950/40 px-2 py-0.5 rounded-lg border border-cyan-500/30"
                          title="Explorar nodo orbital relacionado"
                        >
                          <span>{relatedNode.symbol} {relatedNode.shortName}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                      style={{ width: `${((currentIndex + (isAnswered ? 1 : 0)) / activeQuestions.length) * 100}%` }}
                    />
                  </div>

                  {/* Question Text */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 relative group">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                        {isExamModeAll ? `Reactivo ${currentIndex + 1} de 200` : `Reactivo ${currentQ?.blockNumber ? (currentQ.blockNumber - 1) * 20 + (currentIndex + 1) : currentIndex + 1} · ${currentBlock?.title}`}
                      </span>

                      {/* Manual Audio Question Play Button */}
                      <button
                        onClick={handleManualReplay}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-mono transition-all border ${
                          isSpeaking
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse'
                            : 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                        }`}
                        title={isSpeaking ? 'Detener voz' : 'Escuchar pregunta y opciones'}
                      >
                        {isSpeaking ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span className="text-[11px] font-bold">Detener Voz</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span className="text-[11px] font-bold">Escuchar Reactivo</span>
                          </>
                        )}
                      </button>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white leading-relaxed font-outfit">
                      {currentQ?.question}
                    </h3>
                  </div>

                  {/* Options */}
                  <div className="space-y-2.5">
                    {currentQ?.options.map((opt, idx) => {
                      let style = 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08] hover:border-emerald-500/40';

                      if (isAnswered) {
                        if (idx === currentQ.correctIndex) {
                          style = 'bg-emerald-950/70 border-emerald-500 text-emerald-100 font-semibold shadow-[0_0_20px_rgba(16,185,129,0.25)] ring-1 ring-emerald-500/50';
                        } else if (idx === selectedOption) {
                          style = 'bg-rose-950/70 border-rose-500 text-rose-200 ring-1 ring-rose-500/50';
                        } else {
                          style = 'bg-white/[0.02] border-white/5 text-slate-500 opacity-40';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(idx)}
                          className={`w-full p-3.5 sm:p-4 rounded-2xl border text-left text-xs sm:text-sm transition-all flex items-start justify-between gap-3 ${style}`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="w-6 h-6 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center font-bold text-[10px] shrink-0 font-mono text-slate-200">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="leading-relaxed font-medium pt-0.5">{opt}</span>
                          </div>

                          {isAnswered && idx === currentQ.correctIndex && (
                            <div className="flex items-center gap-1 text-emerald-400 font-mono text-xs font-bold shrink-0 mt-0.5">
                              <CheckCircle2 className="w-5 h-5" />
                              <span className="hidden sm:inline">Correcta</span>
                            </div>
                          )}
                          {isAnswered && idx === selectedOption && idx !== currentQ.correctIndex && (
                            <div className="flex items-center gap-1 text-rose-400 font-mono text-xs font-bold shrink-0 mt-0.5">
                              <XCircle className="w-5 h-5" />
                              <span className="hidden sm:inline">Incorrecta</span>
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Pedagogical Explanation Card */}
                  {isAnswered && (
                    <div className={`p-4 sm:p-5 rounded-2xl border text-xs sm:text-sm space-y-2 animate-fadeIn ${
                      selectedOption === currentQ.correctIndex
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
                        : 'bg-rose-950/30 border-rose-500/40 text-slate-200 shadow-[0_0_20px_rgba(244,63,94,0.15)]'
                    }`}>
                      <div className="flex items-center justify-between gap-2 flex-wrap pb-1 border-b border-white/10">
                        <div className="flex items-center gap-2 font-mono font-bold text-xs uppercase tracking-wider">
                          {selectedOption === currentQ.correctIndex ? (
                            <span className="flex items-center gap-1.5 text-emerald-400">
                              <Sparkles className="w-4 h-4" />
                              ¡Excelente! Respuesta Correcta
                            </span>
                          ) : (
                            <span className="flex items-center gap-1.5 text-rose-400">
                              <XCircle className="w-4 h-4" />
                              Respuesta Incorrecta
                            </span>
                          )}
                        </div>

                        <button
                          onClick={handleManualReplay}
                          className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/10 hover:bg-white/20 text-cyan-300 border border-white/10 text-xs font-mono transition-colors"
                          title="Reescuchar explicación con voz"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{isSpeaking ? 'Detener Voz' : 'Reescuchar Explicación'}</span>
                        </button>
                      </div>

                      {selectedOption !== currentQ.correctIndex && (
                        <div className="p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 font-mono text-xs">
                          <strong className="text-emerald-300 font-bold">Respuesta Correcta:</strong> Opción {String.fromCharCode(65 + currentQ.correctIndex)} — {currentQ.options[currentQ.correctIndex]}
                        </div>
                      )}

                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 font-mono block mb-0.5">
                          Fundamentación Macroeconómica:
                        </span>
                        <p className="text-slate-200 leading-relaxed font-light">{currentQ?.explanation}</p>
                      </div>
                    </div>
                  )}

                  {/* Action Navigation Footer */}
                  {isAnswered && (
                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <button
                        onClick={() => setViewMode('select_block')}
                        className="text-xs text-slate-400 hover:text-slate-200 font-mono transition-colors"
                      >
                        ← Salir al menú de bloques
                      </button>

                      <button
                        onClick={handleNext}
                        className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer"
                      >
                        <span>{currentIndex < activeQuestions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados del Bloque'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                /* Results Screen */
                <div className="text-center py-6 sm:py-8 space-y-6 max-w-xl mx-auto">
                  <div className="w-20 h-20 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                    <Award className="w-10 h-10 animate-bounce" />
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white font-outfit">
                      ¡Evaluación del Bloque Completada!
                    </h3>
                    <p className="text-sm text-slate-300 mt-2">
                      Has acertado <strong className="text-emerald-400 font-bold text-base">{score}</strong> de{' '}
                      <strong className="text-white text-base">{activeQuestions.length}</strong> reactivos.
                    </p>
                    
                    {/* Score Bar */}
                    <div className="mt-4 max-w-xs mx-auto">
                      <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                        <span>Precisión Macroeconómica</span>
                        <span className="text-emerald-400 font-bold">{Math.round((score / activeQuestions.length) * 100)}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                          style={{ width: `${(score / activeQuestions.length) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-300 font-mono">
                      {score === activeQuestions.length
                        ? '🏆 Rango: Maestro del Universo Macroeconómico'
                        : score >= activeQuestions.length * 0.8
                        ? '🪐 Rango: Astrónomo Económico Sobresaliente'
                        : score >= activeQuestions.length * 0.6
                        ? '🔭 Rango: Analista Macroeconómico Calificado'
                        : '📖 Rango: Aprendiz en Formación'}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                    <button
                      onClick={handleRestartCurrent}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/10 transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Repetir este Bloque</span>
                    </button>

                    {!isExamModeAll && currentBlock && currentBlock.blockNumber < 10 && (
                      <button
                        onClick={handleNextBlock}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-semibold border border-cyan-500/40 transition-colors font-mono"
                      >
                        <span>Siguiente Bloque ({currentBlock.blockNumber + 1})</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      onClick={() => setViewMode('select_block')}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-semibold border border-emerald-500/40 transition-colors"
                    >
                      <Layers className="w-4 h-4" />
                      <span>Elegir Otro Bloque</span>
                    </button>

                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    >
                      Volver al Macrocosmos
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
