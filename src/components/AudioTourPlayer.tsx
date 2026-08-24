import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  Music, 
  Radio, 
  Sparkles, 
  Maximize2, 
  Minimize2, 
  X, 
  Compass, 
  ChevronRight, 
  Mic, 
  Navigation,
  Headphones,
  Sliders
} from 'lucide-react';
import { AUDIO_TOUR_ACTS, TOTAL_TOUR_DURATION_SECONDS } from '../data/audioTourScript';
import { AudioTourDialogue, AudioTourAct } from '../types/macrocosmos';
import { cosmicSoundEngine, CosmicVoiceSynthesizer } from '../utils/audioSynth';

interface AudioTourPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNode: (nodeId: string | null) => void;
  onSetZoom: (zoom: number) => void;
  onSetPhysicsSpeed: (speed: number) => void;
  onToggleLinks: (show: boolean) => void;
  onOpenObservatory: () => void;
}

export const AudioTourPlayer: React.FC<AudioTourPlayerProps> = ({
  isOpen,
  onClose,
  onSelectNode,
  onSetZoom,
  onSetPhysicsSpeed,
  onToggleLinks,
  onOpenObservatory
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentActIndex, setCurrentActIndex] = useState<number>(0);
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isMusicEnabled, setIsMusicEnabled] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [musicVolume, setMusicVolume] = useState<number>(0.4);
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [autoDirectorEnabled, setAutoDirectorEnabled] = useState<boolean>(true);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const timerRef = useRef<number | null>(null);
  const teleprompterRef = useRef<HTMLDivElement | null>(null);

  const currentAct: AudioTourAct = AUDIO_TOUR_ACTS[currentActIndex] || AUDIO_TOUR_ACTS[0];
  const currentDialogue: AudioTourDialogue = currentAct.dialogues[currentDialogueIndex] || currentAct.dialogues[0];

  // Initialize Speech Synthesis
  useEffect(() => {
    CosmicVoiceSynthesizer.init();
  }, []);

  // Sync Director actions with Canvas
  const executeDirectorAction = useCallback((dialogue: AudioTourDialogue) => {
    if (!autoDirectorEnabled) return;

    if (dialogue.actionType === 'focus_node' && dialogue.targetNodeId) {
      onSelectNode(dialogue.targetNodeId);
      cosmicSoundEngine.playCelestialChime(580);
    } else if (dialogue.actionType === 'reset_view') {
      onSelectNode(null);
      onSetZoom(dialogue.zoomLevel || 1.0);
      onSetPhysicsSpeed(dialogue.physicsSpeed || 1.0);
    } else if (dialogue.actionType === 'open_observatory') {
      onOpenObservatory();
    }

    if (dialogue.zoomLevel !== undefined) {
      onSetZoom(dialogue.zoomLevel);
    }
    if (dialogue.physicsSpeed !== undefined) {
      onSetPhysicsSpeed(dialogue.physicsSpeed);
    }
    if (dialogue.showLinks !== undefined) {
      onToggleLinks(dialogue.showLinks);
    }
  }, [autoDirectorEnabled, onSelectNode, onSetZoom, onSetPhysicsSpeed, onToggleLinks, onOpenObservatory]);

  // Handle Dialogue Speak & Next Step
  const speakCurrentDialogue = useCallback((actIdx: number, diagIdx: number) => {
    const act = AUDIO_TOUR_ACTS[actIdx];
    if (!act) return;
    const diag = act.dialogues[diagIdx];
    if (!diag) return;

    executeDirectorAction(diag);

    CosmicVoiceSynthesizer.speakDialogue(
      diag.text,
      diag.speaker,
      playbackSpeed,
      () => {
        // onStart
      },
      () => {
        // onEnd -> advance to next dialogue or act
        if (diagIdx < act.dialogues.length - 1) {
          setCurrentDialogueIndex(diagIdx + 1);
        } else if (actIdx < AUDIO_TOUR_ACTS.length - 1) {
          setCurrentActIndex(actIdx + 1);
          setCurrentDialogueIndex(0);
        } else {
          // Completed entire tour
          setIsPlaying(false);
          cosmicSoundEngine.stopMusic();
        }
      },
      () => {
        // onError fallback
      }
    );
  }, [executeDirectorAction, playbackSpeed]);

  // Trigger speech whenever indexes change while playing
  useEffect(() => {
    if (isPlaying) {
      speakCurrentDialogue(currentActIndex, currentDialogueIndex);
    }
  }, [isPlaying, currentActIndex, currentDialogueIndex, speakCurrentDialogue]);

  // Elapsed Time Clock
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setElapsedSeconds((prev) => {
          if (prev >= TOTAL_TOUR_DURATION_SECONDS) {
            return TOTAL_TOUR_DURATION_SECONDS;
          }
          return prev + 1;
        });
      }, 1000 / playbackSpeed);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playbackSpeed]);

  // Toggle Play / Pause
  const handleTogglePlay = () => {
    if (isPlaying) {
      CosmicVoiceSynthesizer.pause();
      setIsPlaying(false);
    } else {
      if (isMusicEnabled && !isMuted) {
        cosmicSoundEngine.startSpaceAmbientMusic();
      }
      setIsPlaying(true);
      CosmicVoiceSynthesizer.resume();
    }
  };

  // Restart Tour
  const handleRestart = () => {
    CosmicVoiceSynthesizer.stop();
    setCurrentActIndex(0);
    setCurrentDialogueIndex(0);
    setElapsedSeconds(0);
    if (isMusicEnabled && !isMuted) {
      cosmicSoundEngine.startSpaceAmbientMusic();
    }
    setIsPlaying(true);
  };

  // Next / Prev Dialogues
  const handleNextDialogue = () => {
    CosmicVoiceSynthesizer.stop();
    if (currentDialogueIndex < currentAct.dialogues.length - 1) {
      setCurrentDialogueIndex((prev) => prev + 1);
    } else if (currentActIndex < AUDIO_TOUR_ACTS.length - 1) {
      setCurrentActIndex((prev) => prev + 1);
      setCurrentDialogueIndex(0);
    }
  };

  const handlePrevDialogue = () => {
    CosmicVoiceSynthesizer.stop();
    if (currentDialogueIndex > 0) {
      setCurrentDialogueIndex((prev) => prev - 1);
    } else if (currentActIndex > 0) {
      const prevAct = AUDIO_TOUR_ACTS[currentActIndex - 1];
      setCurrentActIndex((prev) => prev - 1);
      setCurrentDialogueIndex(prevAct.dialogues.length - 1);
    }
  };

  const handleJumpToAct = (actIdx: number) => {
    CosmicVoiceSynthesizer.stop();
    setCurrentActIndex(actIdx);
    setCurrentDialogueIndex(0);
    const act = AUDIO_TOUR_ACTS[actIdx];
    setElapsedSeconds(act.startSeconds);
    if (!isPlaying) {
      setIsPlaying(true);
      if (isMusicEnabled && !isMuted) {
        cosmicSoundEngine.startSpaceAmbientMusic();
      }
    }
  };

  // Handle Mute & Music Volume
  const handleToggleMute = () => {
    const muted = cosmicSoundEngine.toggleMute();
    setIsMuted(muted);
  };

  const handleToggleMusic = () => {
    setIsMusicEnabled((prev) => {
      const next = !prev;
      if (!next) {
        cosmicSoundEngine.stopMusic();
      } else if (isPlaying && !isMuted) {
        cosmicSoundEngine.startSpaceAmbientMusic();
      }
      return next;
    });
  };

  const handleClose = () => {
    CosmicVoiceSynthesizer.stop();
    cosmicSoundEngine.stopMusic();
    setIsPlaying(false);
    onClose();
  };

  // Format mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Minimized Floating Pill Player */}
      {isMinimized ? (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-slate-950/90 border border-cyan-500/40 rounded-full px-5 py-3 shadow-[0_0_30px_rgba(6,182,212,0.3)] backdrop-blur-xl flex items-center gap-4 text-white animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">
                {currentAct.timestampLabel}
              </div>
              <div className="text-xs font-bold font-outfit truncate max-w-[200px] sm:max-w-[300px]">
                {currentAct.title}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleTogglePlay}
              className="w-9 h-9 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>

            <button
              onClick={() => setIsMinimized(false)}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 transition-colors"
              title="Expandir Panel de Audio Tour"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            <button
              onClick={handleClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-rose-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Full Deck Audio Tour Modal */
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-xl animate-fadeIn">
          <div className="bg-slate-950/95 border border-cyan-500/30 rounded-3xl w-full max-w-4xl max-h-[92vh] shadow-[0_0_60px_rgba(6,182,212,0.25)] flex flex-col overflow-hidden text-slate-200">
            
            {/* Header with Space Radio Aesthetic */}
            <div className="p-5 sm:p-6 border-b border-white/10 bg-slate-950/90 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                  <Radio className="w-6 h-6 animate-pulse" />
                  {isPlaying && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-white font-outfit">Recorrido Guiado Cósmico</h2>
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2.5 py-0.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
                      Guion de 2 Voces + Synth
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Recorrido dinámico y académico con el Narrador Principal y el Guía de Navegación
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMinimized(true)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
                  title="Minimizar a reproductor flotante"
                >
                  <Minimize2 className="w-5 h-5" />
                </button>
                <button
                  onClick={handleClose}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Content: Acts Selector + Teleprompter Script */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              
              {/* Acts Horizontal Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span className="uppercase tracking-wider flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-cyan-400" />
                    Etapas de la Misión ([0:00 - 2:45])
                  </span>
                  <span>{formatTime(elapsedSeconds)} / {formatTime(TOTAL_TOUR_DURATION_SECONDS)}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {AUDIO_TOUR_ACTS.map((act, idx) => {
                    const isCurrent = idx === currentActIndex;
                    const isPassed = idx < currentActIndex;

                    return (
                      <button
                        key={act.id}
                        onClick={() => handleJumpToAct(idx)}
                        className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden ${
                          isCurrent
                            ? 'bg-cyan-950/60 border-cyan-500/80 shadow-[0_0_20px_rgba(6,182,212,0.25)] text-white'
                            : isPassed
                            ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                            : 'bg-white/5 border-white/5 text-slate-500 hover:text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded ${
                            isCurrent ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/5 text-slate-400'
                          }`}>
                            Acto {act.actNumber}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {act.timestampLabel}
                          </span>
                        </div>
                        <div className="text-xs font-bold font-outfit truncate">{act.title.split(':')[0]}</div>
                        <div className="text-[10px] text-slate-400 truncate mt-0.5">{act.subtitle}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Spoken Dialogue Stage & Teleprompter */}
              <div className="bg-slate-900/60 border border-white/10 rounded-3xl p-5 sm:p-6 space-y-4">
                
                {/* Active Speaker Card */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-lg border ${
                      currentDialogue.speaker === 'narrador'
                        ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                        : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                    }`}>
                      {currentDialogue.speaker === 'narrador' ? <Mic className="w-5 h-5" /> : <Navigation className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold font-outfit text-white flex items-center gap-2">
                        <span>{currentDialogue.speakerTitle}</span>
                        <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full ${
                          currentDialogue.speaker === 'narrador'
                            ? 'bg-indigo-500/20 text-indigo-300'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}>
                          {currentDialogue.speaker === 'narrador' ? 'Voz Académica' : 'Voz de Vuelo'}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        {currentAct.title} • Diálogo {currentDialogueIndex + 1} de {currentAct.dialogues.length}
                      </div>
                    </div>
                  </div>

                  {/* Equalizer Visualizer Waves */}
                  <div className="flex items-end gap-1 h-6 px-2">
                    {[40, 75, 55, 90, 65, 80, 45].map((h, i) => (
                      <span
                        key={i}
                        className={`w-1 rounded-full transition-all duration-200 ${
                          isPlaying 
                            ? currentDialogue.speaker === 'narrador' ? 'bg-indigo-400' : 'bg-emerald-400' 
                            : 'bg-slate-700'
                        }`}
                        style={{
                          height: isPlaying ? `${Math.max(20, Math.sin(Date.now() / 200 + i) * h)}%` : '20%'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Spoken Text Display */}
                <div className="py-2">
                  <p className="text-base sm:text-lg font-medium text-white leading-relaxed font-outfit">
                    "{currentDialogue.text}"
                  </p>
                </div>

                {/* Auto Director HUD Notification */}
                {currentDialogue.actionType && (
                  <div className="flex items-center gap-2 text-xs text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 rounded-xl p-2.5 font-mono">
                    <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>
                      <strong>Acción del Director:</strong>{' '}
                      {currentDialogue.actionType === 'focus_node' && `Enfocando planeta orbital: [${currentDialogue.targetNodeId?.toUpperCase()}]`}
                      {currentDialogue.actionType === 'reset_view' && 'Restableciendo vista de galaxia completa'}
                      {currentDialogue.actionType === 'set_zoom' && `Ajustando acercamiento a ${currentDialogue.zoomLevel}x`}
                      {currentDialogue.actionType === 'set_speed' && `Acelerando velocidad orbital a ${currentDialogue.physicsSpeed}x`}
                      {currentDialogue.actionType === 'toggle_links' && 'Proyectando árbol de interacciones macroeconómicas'}
                      {currentDialogue.actionType === 'open_observatory' && 'Abriendo Observatorio de Cometas'}
                    </span>
                  </div>
                )}
              </div>

              {/* Full Teleprompter Dialogue List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center gap-2">
                  <span>Guion Completo & Teleprompter</span>
                  <span className="text-[10px] text-slate-500">(Haz clic en cualquier diálogo para saltar)</span>
                </h4>

                <div 
                  ref={teleprompterRef}
                  className="space-y-2 max-h-56 overflow-y-auto pr-1"
                >
                  {currentAct.dialogues.map((diag, idx) => {
                    const isSelected = idx === currentDialogueIndex;

                    return (
                      <div
                        key={diag.id}
                        onClick={() => {
                          CosmicVoiceSynthesizer.stop();
                          setCurrentDialogueIndex(idx);
                          if (!isPlaying) {
                            setIsPlaying(true);
                            if (isMusicEnabled && !isMuted) {
                              cosmicSoundEngine.startSpaceAmbientMusic();
                            }
                          }
                        }}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                          isSelected
                            ? 'bg-cyan-950/50 border-cyan-500/80 shadow-[0_0_15px_rgba(6,182,212,0.2)] text-white'
                            : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                        }`}
                      >
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg shrink-0 ${
                          diag.speaker === 'narrador' ? 'bg-indigo-500/20 text-indigo-300' : 'bg-emerald-500/20 text-emerald-300'
                        }`}>
                          {diag.speaker === 'narrador' ? '🎙️ Narrador' : '🚀 Guía'}
                        </span>
                        <p className="text-xs leading-relaxed line-clamp-2">
                          {diag.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Bottom Controls Bar */}
            <div className="p-4 sm:p-5 border-t border-white/10 bg-slate-950/90 flex flex-wrap items-center justify-between gap-4">
              
              {/* Playback Transport Buttons */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={handleRestart}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                  title="Reiniciar Tour desde el Acto 1"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={handlePrevDialogue}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                  title="Diálogo Anterior"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <button
                  onClick={handleTogglePlay}
                  className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-slate-950 font-bold text-sm shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>Pausar Tour</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                      <span>{elapsedSeconds > 0 ? 'Continuar' : 'Comenzar Recorrido'}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleNextDialogue}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                  title="Siguiente Diálogo"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Speed & Director Switches */}
              <div className="flex items-center gap-3">
                
                {/* Voice Speed */}
                <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1 text-xs">
                  <span className="text-[10px] font-mono text-slate-400 px-1.5">Velocidad:</span>
                  {[0.8, 1.0, 1.2, 1.5].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      className={`px-2 py-1 rounded-lg text-xs font-mono font-bold transition-colors ${
                        playbackSpeed === spd
                          ? 'bg-cyan-500 text-slate-950'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>

                {/* Ambient Space Music Toggle */}
                <button
                  onClick={handleToggleMusic}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    isMusicEnabled
                      ? 'bg-purple-950/40 border-purple-500/50 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                      : 'bg-white/5 border-white/10 text-slate-500'
                  }`}
                  title="Activar / Desactivar música ambiental espacial synth"
                >
                  <Music className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Música Synth</span>
                </button>

                {/* Auto Director Toggle */}
                <button
                  onClick={() => setAutoDirectorEnabled((prev) => !prev)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    autoDirectorEnabled
                      ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                      : 'bg-white/5 border-white/10 text-slate-500'
                  }`}
                  title="Sincronizar movimientos de cámara y planetas automáticamente con el narrador"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Auto-Director</span>
                </button>

                {/* Mute Button */}
                <button
                  onClick={handleToggleMute}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                  title={isMuted ? 'Desmutear audio' : 'Mutear todo el audio'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </>
  );
};
