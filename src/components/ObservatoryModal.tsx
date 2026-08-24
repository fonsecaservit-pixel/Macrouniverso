import React, { useState } from 'react';
import { 
  X, 
  Telescope, 
  Flame, 
  Sparkles, 
  History, 
  GitCommit, 
  HelpCircle, 
  ArrowRight, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Lightbulb
} from 'lucide-react';
import { Comet, CelestialNode } from '../types/macrocosmos';

interface ObservatoryModalProps {
  comets: Comet[];
  allNodes: CelestialNode[];
  selectedCometId: string | null;
  onSelectComet: (cometId: string | null) => void;
  onClose: () => void;
  onFocusNode: (nodeId: string) => void;
}

export const ObservatoryModal: React.FC<ObservatoryModalProps> = ({
  comets,
  allNodes,
  selectedCometId,
  onSelectComet,
  onClose,
  onFocusNode,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'short_period' | 'long_period'>('all');
  const [activeCometId, setActiveCometId] = useState<string>(selectedCometId || comets[0].id);

  const filteredComets = comets.filter((c) => {
    if (filterType === 'all') return true;
    return c.type === filterType;
  });

  const activeComet = comets.find((c) => c.id === activeCometId) || comets[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
      <div className="bg-slate-950/95 border border-purple-500/30 rounded-3xl w-full max-w-5xl max-h-[90vh] shadow-[0_0_50px_rgba(168,85,247,0.2)] flex flex-col overflow-hidden text-slate-200">
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/40 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(168,85,247,0.3)]">
              <Telescope className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white font-outfit">Observatorio del Universo</h2>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2.5 py-0.5 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/30 font-mono">
                  Cuerpos Celestes Extremos
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Monitoreo de cometas de corto período (shocks coyunturales) y largo período (megatendencias estructurales)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="px-6 py-3 bg-black/40 border-b border-white/10 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Clasificación Astronómica:</span>
            <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-2xl border border-white/10">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 rounded-xl transition-all ${
                  filterType === 'all'
                    ? 'bg-purple-500/30 text-purple-200 border border-purple-500/50 font-bold shadow-[0_0_15px_rgba(168,85,247,0.25)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Todos los Cometas ({comets.length})
              </button>
              <button
                onClick={() => setFilterType('short_period')}
                className={`px-3 py-1 rounded-xl transition-all ${
                  filterType === 'short_period'
                    ? 'bg-amber-500/30 text-amber-200 border border-amber-500/50 font-bold shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ⚡ Corto Período (Shocks)
              </button>
              <button
                onClick={() => setFilterType('long_period')}
                className={`px-3 py-1 rounded-xl transition-all ${
                  filterType === 'long_period'
                    ? 'bg-cyan-500/30 text-cyan-200 border border-cyan-500/50 font-bold shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                🌌 Largo Período (Megatendencias)
              </button>
            </div>
          </div>

          <span className="text-purple-400 text-xs font-mono">
            {activeComet.periodLabel}
          </span>
        </div>

        {/* Modal Body: 2 Columns */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Column: List of Comets */}
          <div className="w-full md:w-80 border-r border-white/10 bg-black/30 overflow-y-auto p-4 space-y-2">
            {filteredComets.map((comet) => {
              const isSelected = comet.id === activeComet.id;
              return (
                <button
                  key={comet.id}
                  onClick={() => {
                    setActiveCometId(comet.id);
                    onSelectComet(comet.id);
                  }}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all ${
                    isSelected
                      ? 'bg-purple-950/60 border-purple-500/80 shadow-[0_0_20px_rgba(168,85,247,0.25)] text-white font-bold'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-purple-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span 
                      className="w-2.5 h-2.5 rounded-full" 
                      style={{ backgroundColor: comet.color, boxShadow: `0 0 8px ${comet.color}` }} 
                    />
                    <span className="text-[10px] uppercase font-bold tracking-wider text-purple-300 font-mono">
                      {comet.type === 'short_period' ? 'Shock Corto Plazo' : 'Megatendencia'}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold leading-tight">{comet.name.split(':')[0]}</h4>
                  <p className="text-[11px] text-slate-400 font-normal mt-1 line-clamp-1">
                    {comet.academicConcept}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep Observatory Details */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Comet Header */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span 
                  className="px-2.5 py-0.5 rounded-lg text-xs font-bold border font-mono"
                  style={{ 
                    backgroundColor: `${activeComet.color}20`,
                    borderColor: `${activeComet.color}60`,
                    color: activeComet.color
                  }}
                >
                  {activeComet.typeLabel}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Concepto: {activeComet.academicConcept}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white font-outfit mt-1">{activeComet.name}</h3>
              <p className="text-xs text-slate-300 leading-relaxed mt-2.5 bg-white/5 p-4 rounded-2xl border border-white/5">
                {activeComet.description}
              </p>
            </div>

            {/* Cosmic Metaphor */}
            <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-xs text-purple-200 flex items-start gap-3 shadow-[0_0_20px_rgba(168,85,247,0.15)]">
              <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-purple-300 block mb-0.5 font-mono text-[10px] uppercase tracking-wider">Analogía Astronómica:</span>
                <p className="italic leading-relaxed">{activeComet.cosmicMetaphor}</p>
              </div>
            </div>

            {/* Affected Variables & Vector Impacts */}
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-3 flex items-center gap-1.5 font-mono">
                <Flame className="w-4 h-4 text-amber-400" />
                Variables Gravitatorias Impactadas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeComet.affectedVariables.map((aff, idx) => {
                  const node = allNodes.find((n) => n.id === aff.nodeId);
                  return (
                    <div 
                      key={idx}
                      className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between gap-2.5 hover:border-purple-500/30 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{node?.symbol || '🪐'}</span>
                          <span className="text-xs font-bold text-white">{node?.name || aff.nodeId}</span>
                        </div>
                        {aff.impact === 'positive' && (
                          <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-lg flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> Positivo
                          </span>
                        )}
                        {aff.impact === 'negative' && (
                          <span className="text-[10px] font-bold text-rose-400 bg-rose-950/60 border border-rose-800/60 px-2 py-0.5 rounded-lg flex items-center gap-1">
                            <TrendingDown className="w-3 h-3" /> Adverso
                          </span>
                        )}
                        {aff.impact === 'volatile' && (
                          <span className="text-[10px] font-bold text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded-lg flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> Volátil
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{aff.explanation}</p>
                      {node && (
                        <button
                          onClick={() => {
                            onClose();
                            onFocusNode(node.id);
                          }}
                          className="text-[11px] text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-medium mt-1 self-start group"
                        >
                          <span>Ver en el mapa estelar</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Historical Precedents & Transmission Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2.5 flex items-center gap-1.5 font-mono">
                  <History className="w-4 h-4 text-cyan-400" />
                  Precedentes Históricos
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {activeComet.historicalExamples.map((ex, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2.5 flex items-center gap-1.5 font-mono">
                  <GitCommit className="w-4 h-4 text-purple-400" />
                  Canales de Propagación
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {activeComet.transmissionChannels.map((ch, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Key Questions & Answers for Comet */}
            {activeComet.keyQuestions && activeComet.keyQuestions.length > 0 && (
              <div className="space-y-3 pt-3 border-t border-white/10">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 flex items-center gap-1.5 font-mono">
                  <HelpCircle className="w-4 h-4" />
                  Pregunta Clave & Análisis Académico
                </h4>
                {activeComet.keyQuestions.map((q) => (
                  <div key={q.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5 text-xs">
                    <h5 className="font-bold text-white text-sm">{q.question}</h5>
                    <p className="text-slate-300 leading-relaxed">{q.answer}</p>
                    {q.practicalExample && (
                      <div className="p-3 rounded-xl bg-black/50 border border-white/10 text-slate-400 italic">
                        💡 <strong>Ejemplo:</strong> {q.practicalExample}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400">
          <span className="font-mono text-[11px]">Observatorio Astronómico-Económico</span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-purple-600/90 hover:bg-purple-500 text-white font-bold transition-all shadow-[0_0_15px_rgba(168,85,247,0.3)]"
          >
            Volver al Macrocosmos
          </button>
        </div>
      </div>
    </div>
  );
};
