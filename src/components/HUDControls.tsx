import React, { useState } from 'react';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Play, 
  Pause, 
  Share2, 
  CircleDot, 
  Sparkles, 
  Layers, 
  Zap, 
  Sliders,
  Compass,
  Telescope,
  HelpCircle,
  Search,
  Download,
  Info,
  Headphones,
  Radio
} from 'lucide-react';
import { ShockEvent } from '../types/macrocosmos';

interface HUDControlsProps {
  zoom: number;
  onZoomChange: (newZoom: number) => void;
  physicsSpeed: number;
  onPhysicsSpeedChange: (speed: number) => void;
  showLinks: boolean;
  onToggleLinks: () => void;
  showFlowParticles: boolean;
  onToggleFlowParticles: () => void;
  showOrbits: boolean;
  onToggleOrbits: () => void;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  onResetView: () => void;
  onOpenAudioTour: () => void;
  onOpenObservatory: () => void;
  onOpenQuiz: () => void;
  onOpenSearch: () => void;
  onOpenShockModal: () => void;
  onOpenExporter: () => void;
  activeShock: ShockEvent | null;
  onClearShock: () => void;
}

export const HUDControls: React.FC<HUDControlsProps> = ({
  zoom,
  onZoomChange,
  physicsSpeed,
  onPhysicsSpeedChange,
  showLinks,
  onToggleLinks,
  showFlowParticles,
  onToggleFlowParticles,
  showOrbits,
  onToggleOrbits,
  activeCategory,
  onSelectCategory,
  onResetView,
  onOpenAudioTour,
  onOpenObservatory,
  onOpenQuiz,
  onOpenSearch,
  onOpenShockModal,
  onOpenExporter,
  activeShock,
  onClearShock,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const categories = [
    { id: 'all', label: 'Todo el Macrocosmos' },
    { id: 'aggregate', label: 'Macro-Agregados' },
    { id: 'policy', label: 'Políticas de Estado' },
    { id: 'factor', label: 'Mercado & Factores' },
    { id: 'external', label: 'Sector Exterior' }
  ];

  return (
    <>
      {/* Top Header & Navigation Bar */}
      <header className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3.5 bg-slate-950/85 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 shadow-2xl shadow-black/80 pointer-events-auto">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-lg shadow-[0_0_20px_rgba(6,182,212,0.35)]">
            🌌
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-400 font-mono">
                Observatorio
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
              <span className="text-[10px] font-medium text-slate-400">v2.4 Estelar</span>
            </div>
            <h1 className="text-base font-bold tracking-tight text-white font-outfit leading-tight">
              Macrocosmos: <span className="font-light text-slate-300">El Universo Económico</span>
            </h1>
          </div>
        </div>

        {/* Global Action Tools */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Audio Tour Trigger */}
          <button
            onClick={onOpenAudioTour}
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-indigo-500/30 text-cyan-300 border border-cyan-500/40 rounded-xl px-3.5 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-semibold hover:border-cyan-400/70 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] group"
            title="Recorrido guiado de 2 voces (Narrador + Guía) con música espacial"
          >
            <Headphones className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform animate-pulse" />
            <span className="hidden sm:inline">Recorrido Guiado</span>
            <span className="text-[9px] font-mono font-bold bg-cyan-400 text-slate-950 px-1.5 py-0.5 rounded-full">
              Audio
            </span>
          </button>

          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 bg-slate-950/85 hover:bg-slate-900 text-slate-200 border border-white/10 rounded-xl px-3.5 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-medium hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] group"
            title="Buscar variables, fórmulas o preguntas (Ctrl+K)"
          >
            <Search className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="hidden md:inline">Búsqueda Universal</span>
            <kbd className="hidden lg:inline text-[10px] bg-white/10 px-1.5 py-0.5 rounded border border-white/10 text-slate-300 font-mono">⌘K</kbd>
          </button>

          <button
            onClick={onOpenObservatory}
            className="flex items-center gap-2 bg-purple-950/40 hover:bg-purple-900/50 text-purple-200 border border-purple-500/30 rounded-xl px-3.5 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-medium hover:border-purple-400/60 hover:shadow-[0_0_25px_rgba(168,85,247,0.25)] group"
            title="Observatorio de Cometas y Shocks Económicos"
          >
            <Telescope className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Observatorio de Cometas</span>
          </button>

          <button
            onClick={onOpenQuiz}
            className="flex items-center gap-2 bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-200 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-medium hover:border-emerald-400/60 hover:shadow-[0_0_25px_rgba(16,185,129,0.25)] group"
            title="Poner a prueba tus conocimientos macroeconómicos"
          >
            <HelpCircle className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Quiz Cósmico</span>
          </button>

          <button
            onClick={onOpenExporter}
            className="flex items-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-xl px-3 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-semibold hover:border-amber-400/50 hover:shadow-[0_0_20px_rgba(245,158,11,0.2)] group"
            title="Ver / Descargar archivo autónomo único HTML"
          >
            <Download className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
            <span className="hidden md:inline">HTML Autónomo</span>
          </button>
        </div>
      </header>

      {/* Active Shock Banner if Triggered */}
      {activeShock && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-30 flex items-center gap-3.5 bg-amber-950/90 border border-amber-500/60 rounded-2xl px-5 py-3 shadow-[0_0_40px_rgba(245,158,11,0.35)] backdrop-blur-xl text-white pointer-events-auto">
          <div className="p-2 rounded-xl bg-amber-500/20 border border-amber-500/40">
            <Zap className="w-5 h-5 text-amber-400 animate-pulse" />
          </div>
          <div className="text-left">
            <div className="text-[10px] uppercase font-bold tracking-widest text-amber-300 font-mono">¡Shock Económico Activo!</div>
            <div className="text-xs text-slate-200 font-medium">{activeShock.title}</div>
          </div>
          <button
            onClick={onClearShock}
            className="ml-2 text-xs bg-amber-500/20 hover:bg-amber-500/40 text-amber-200 px-3 py-1.5 rounded-xl border border-amber-400/40 transition-all font-semibold"
          >
            Restablecer Equilibrio
          </button>
        </div>
      )}

      {/* Bottom Category Filter Chips */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-20 hidden md:flex items-center gap-1 bg-slate-950/85 backdrop-blur-xl border border-white/10 p-1.5 rounded-2xl shadow-2xl shadow-black/80 pointer-events-auto">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeCategory === cat.id
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Main Collapsible HUD Control Dock (Left / Bottom-Left) */}
      <div className="absolute bottom-6 left-6 z-20 pointer-events-auto">
        <div className="bg-slate-950/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden transition-all duration-300 max-w-xs">
          {/* Header Toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white/5 hover:bg-white/10 transition-colors border-b border-white/10 text-xs font-semibold text-slate-200"
          >
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Panel de Control Orbital</span>
            </div>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-md text-slate-300 font-mono">
              {isExpanded ? 'Ocultar' : 'Ajustes'}
            </span>
          </button>

          {isExpanded && (
            <div className="p-4 space-y-4 text-xs text-slate-300">
              {/* Zoom Controls */}
              <div>
                <div className="flex items-center justify-between mb-2 font-medium">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <Compass className="w-3.5 h-3.5 text-cyan-400" />
                    Zoom Cósmico
                  </span>
                  <span className="text-cyan-400 font-mono font-bold">{Math.round(zoom * 100)}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onZoomChange(Math.max(0.35, zoom - 0.2))}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                    title="Alejar"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <input
                    type="range"
                    min="0.35"
                    max="2.8"
                    step="0.05"
                    value={zoom}
                    onChange={(e) => onZoomChange(parseFloat(e.target.value))}
                    className="flex-1 accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                  />
                  <button
                    onClick={() => onZoomChange(Math.min(2.8, zoom + 0.2))}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                    title="Acercar"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={onResetView}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                    title="Centrar y reajustar vista"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Physics Speed Multiplier */}
              <div>
                <div className="flex items-center justify-between mb-2 font-medium">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <CircleDot className="w-3.5 h-3.5 text-amber-400" />
                    Velocidad Orbital
                  </span>
                  <span className="text-amber-400 font-mono font-bold">
                    {physicsSpeed === 0 ? 'Pausado' : `${physicsSpeed}x`}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { val: 0, label: '0x' },
                    { val: 0.5, label: '0.5x' },
                    { val: 1, label: '1x' },
                    { val: 2, label: '2x' }
                  ].map((speed) => (
                    <button
                      key={speed.val}
                      onClick={() => onPhysicsSpeedChange(speed.val)}
                      className={`py-1.5 rounded-xl border text-center font-medium transition-all ${
                        physicsSpeed === speed.val
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                          : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-slate-200'
                      }`}
                    >
                      {speed.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Visualization Layers */}
              <div className="space-y-2 pt-3 border-t border-white/10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1 font-mono">
                  Capas de Visualización
                </span>

                <label className="flex items-center justify-between cursor-pointer group py-0.5">
                  <span className="flex items-center gap-2 text-slate-300 group-hover:text-cyan-300 transition-colors">
                    <Share2 className="w-3.5 h-3.5 text-cyan-400" />
                    Red de Conexiones
                  </span>
                  <input
                    type="checkbox"
                    checked={showLinks}
                    onChange={onToggleLinks}
                    className="w-4 h-4 accent-cyan-400 rounded bg-slate-900 border-slate-700"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer group py-0.5">
                  <span className="flex items-center gap-2 text-slate-300 group-hover:text-blue-300 transition-colors">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    Partículas de Flujo
                  </span>
                  <input
                    type="checkbox"
                    checked={showFlowParticles}
                    onChange={onToggleFlowParticles}
                    className="w-4 h-4 accent-cyan-400 rounded bg-slate-900 border-slate-700"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer group py-0.5">
                  <span className="flex items-center gap-2 text-slate-300 group-hover:text-purple-300 transition-colors">
                    <Layers className="w-3.5 h-3.5 text-purple-400" />
                    Guías Gravitacionales
                  </span>
                  <input
                    type="checkbox"
                    checked={showOrbits}
                    onChange={onToggleOrbits}
                    className="w-4 h-4 accent-cyan-400 rounded bg-slate-900 border-slate-700"
                  />
                </label>
              </div>

              {/* Trigger Cosmic Shock */}
              <div className="pt-3 border-t border-white/10">
                <button
                  onClick={onOpenShockModal}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-bold py-2.5 px-3 rounded-xl shadow-[0_0_25px_rgba(6,182,212,0.25)] transition-all text-xs"
                >
                  <Zap className="w-4 h-4 text-cyan-200" />
                  <span>Simular Shock Económico</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
