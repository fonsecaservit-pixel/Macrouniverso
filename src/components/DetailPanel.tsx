import React, { useState } from 'react';
import { 
  X, 
  BookOpen, 
  HelpCircle, 
  Activity, 
  Share2, 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  TrendingUp, 
  TrendingDown, 
  Minus,
  Atom,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Scale
} from 'lucide-react';
import { CelestialNode } from '../types/macrocosmos';

interface DetailPanelProps {
  node: CelestialNode | null;
  allNodes: CelestialNode[];
  onClose: () => void;
  onSelectConnectedNode: (nodeId: string) => void;
}

type TabType = 'overview' | 'qa' | 'simulator' | 'connections';

export const DetailPanel: React.FC<DetailPanelProps> = ({
  node,
  allNodes,
  onClose,
  onSelectConnectedNode,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(null);
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState<number>(0);

  if (!node) return null;

  const connectedNodes = allNodes.filter((n) => node.connectedNodeIds.includes(n.id));

  const toggleQuestion = (qId: string) => {
    setExpandedQuestionId(expandedQuestionId === qId ? null : qId);
  };

  return (
    <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-slate-950/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl shadow-black flex flex-col transition-all duration-300 transform translate-x-0">
      {/* Drawer Header */}
      <div className="p-6 border-b border-white/10 bg-slate-950/60 relative">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-xl border"
              style={{ 
                backgroundColor: `${node.accentHex}20`, 
                borderColor: `${node.color}60`,
                boxShadow: `0 0 25px ${node.glowColor}`
              }}
            >
              {node.symbol}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-mono">
                  {node.categoryLabel}
                </span>
                <span className="text-xs text-slate-400 font-mono">Masa: {node.mass}</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-outfit mt-1">{node.name}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
            title="Cerrar panel de detalles"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cosmic Metaphor Pill */}
        <div className="mt-4 p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3 text-xs text-slate-300">
          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <p className="italic font-medium text-slate-200">{node.cosmicMetaphor}</p>
        </div>

        {/* Tabs Bar */}
        <div className="flex items-center gap-1.5 mt-4 p-1.5 rounded-2xl bg-black/40 border border-white/10 text-xs">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'overview'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Teoría & Ecuación</span>
          </button>

          <button
            onClick={() => setActiveTab('qa')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'qa'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Preguntas ({node.keyQuestions.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'simulator'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Simulador</span>
          </button>

          <button
            onClick={() => setActiveTab('connections')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl font-medium transition-all ${
              activeTab === 'connections'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold shadow-[0_0_15px_rgba(6,182,212,0.25)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Red ({connectedNodes.length})</span>
          </button>
        </div>
      </div>

      {/* Drawer Body Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-200">
        {/* TAB 1: TEORÍA & ECUACIÓN */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Academic Definition */}
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400 flex items-center gap-1.5 mb-2 font-mono">
                <Atom className="w-4 h-4" />
                Definición y Rigor Académico
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/5 shadow-inner">
                {node.academicDefinition}
              </p>
            </div>

            {/* Equation & Mathematical Formulation */}
            {node.equation && (
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 flex items-center gap-1.5 mb-2 font-mono">
                  <Scale className="w-4 h-4" />
                  Ecuación & Formulación Matemática
                </h3>
                <div className="bg-black/60 p-4 rounded-2xl border border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                  <div className="text-center font-mono font-bold text-amber-300 text-sm tracking-wider py-2.5 bg-slate-950/90 rounded-xl border border-amber-500/20">
                    {node.equation}
                  </div>

                  {node.equationBreakdown && (
                    <div className="mt-3.5 pt-3.5 border-t border-white/10 space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                        Desglose de Componentes:
                      </span>
                      {node.equationBreakdown.map((item, idx) => (
                        <div key={idx} className="flex items-baseline gap-2.5 text-xs">
                          <code className="px-2 py-0.5 rounded-lg bg-white/10 text-amber-400 font-mono font-bold border border-white/5">
                            {item.symbol}
                          </code>
                          <span className="text-slate-300">{item.meaning}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Key Determinants */}
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2 font-mono">
                Principales Determinantes
              </h3>
              <ul className="space-y-2">
                {node.keyDeterminants.map((det, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 bg-white/5 p-3 rounded-xl border border-white/5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{det}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Transmission Mechanisms */}
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2 font-mono">
                Mecanismos de Transmisión Macroeconómica
              </h3>
              <div className="space-y-2">
                {node.transmissionMechanisms.map((mech, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-300 flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center justify-center font-bold text-[10px] shrink-0 font-mono">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{mech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PREGUNTAS CLAVE & FAQ */}
        {activeTab === 'qa' && (
          <div className="space-y-4">
            <div className="p-3.5 bg-cyan-950/40 border border-cyan-500/30 rounded-2xl text-xs text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              💡 <strong>Módulo de Preguntas y Respuestas:</strong> Consultas estructuradas con explicaciones conceptuales, ejemplos prácticos reales y análisis crítico.
            </div>

            {node.keyQuestions.map((q, idx) => {
              const isExpanded = expandedQuestionId === q.id || (expandedQuestionId === null && idx === 0);
              return (
                <div 
                  key={q.id}
                  className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden transition-all hover:border-cyan-500/30"
                >
                  <button
                    onClick={() => toggleQuestion(q.id)}
                    className="w-full p-4 text-left flex items-start justify-between gap-3 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 font-mono">
                        Q{idx + 1}
                      </span>
                      <h4 className="text-sm font-semibold text-white leading-snug">{q.question}</h4>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="p-4 pt-0 border-t border-white/10 space-y-3.5 text-xs text-slate-300 mt-2">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider block mb-1 font-mono">
                          Respuesta Académica Razonada
                        </span>
                        <p className="leading-relaxed text-slate-200">{q.answer}</p>
                      </div>

                      {q.practicalExample && (
                        <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 text-slate-300">
                          <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider flex items-center gap-1 mb-1 font-mono">
                            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                            Ejemplo Práctico en la Realidad
                          </span>
                          <p className="italic leading-relaxed">{q.practicalExample}</p>
                        </div>
                      )}

                      {q.analyticalInsight && (
                        <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-purple-200">
                          <span className="text-[10px] uppercase font-bold text-purple-400 tracking-wider block mb-1 font-mono">
                            Perspectiva Analítica & Dilema
                          </span>
                          <p className="leading-relaxed">{q.analyticalInsight}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 3: SIMULADOR DE IMPACTO */}
        {activeTab === 'simulator' && (
          <div className="space-y-5">
            <div className="p-3.5 bg-purple-950/40 border border-purple-500/30 rounded-2xl text-xs text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.15)]">
              🧪 <strong>Laboratorio Causal:</strong> Selecciona un escenario de cambio exógeno para visualizar cómo se transmite el impacto hacia otras variables macroeconómicas.
            </div>

            {node.simulationScenarios.length > 0 ? (
              <div className="space-y-4">
                {/* Scenario Selector */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                    Escenario de Simulación:
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {node.simulationScenarios.map((scen, idx) => (
                      <button
                        key={scen.id}
                        onClick={() => setSelectedScenarioIndex(idx)}
                        className={`p-3.5 rounded-2xl border text-left text-xs transition-all ${
                          selectedScenarioIndex === idx
                            ? 'bg-purple-950/50 border-purple-500/80 text-white font-bold shadow-[0_0_20px_rgba(168,85,247,0.25)]'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="font-semibold text-sm text-purple-300 mb-0.5">{scen.title}</div>
                        <div className="text-slate-400 text-xs font-normal">{scen.change}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scenario Impact Flow */}
                {node.simulationScenarios[selectedScenarioIndex] && (
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3.5">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block font-mono">
                      Cadena de Impactos Estimados:
                    </span>
                    <div className="space-y-2.5">
                      {node.simulationScenarios[selectedScenarioIndex].impacts.map((imp, idx) => {
                        const targetNode = allNodes.find((n) => n.id === imp.nodeId);
                        return (
                          <div 
                            key={idx}
                            className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start justify-between gap-3 text-xs"
                          >
                            <div className="flex items-start gap-2.5">
                              <span className="text-lg">{targetNode?.symbol || '🪐'}</span>
                              <div>
                                <div className="font-bold text-slate-200">{targetNode?.name || imp.nodeId}</div>
                                <div className="text-slate-400 mt-0.5 leading-relaxed">{imp.description}</div>
                              </div>
                            </div>

                            <div className="shrink-0 flex items-center gap-1 font-bold px-2 py-1 rounded-md text-[11px]">
                              {imp.effect === 'increase' && (
                                <span className="text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded flex items-center gap-1">
                                  <TrendingUp className="w-3 h-3" /> Aumento
                                </span>
                              )}
                              {imp.effect === 'decrease' && (
                                <span className="text-rose-400 bg-rose-950/60 border border-rose-800/60 px-2 py-0.5 rounded flex items-center gap-1">
                                  <TrendingDown className="w-3 h-3" /> Caída
                                </span>
                              )}
                              {imp.effect === 'neutral' && (
                                <span className="text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded flex items-center gap-1">
                                  <Minus className="w-3 h-3" /> Neutral
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">No hay escenarios predeterminados para este cuerpo celeste.</p>
            )}
          </div>
        )}

        {/* TAB 4: RED DE RELACIONES */}
        {activeTab === 'connections' && (
          <div className="space-y-4">
            <div className="p-3.5 bg-indigo-950/40 border border-indigo-500/30 rounded-2xl text-xs text-indigo-200 shadow-[0_0_20px_rgba(99,102,241,0.15)]">
              🔗 <strong>Atracción Gravitacional Macroeconómica:</strong> Cuerpos celestes que interactúan directamente en el modelo de equilibrio general.
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {connectedNodes.map((cNode) => (
                <button
                  key={cNode.id}
                  onClick={() => onSelectConnectedNode(cNode.id)}
                  className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 flex items-center justify-between gap-3 text-left transition-all group hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
                >
                  <div className="flex items-center gap-3.5">
                    <div 
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shadow-md border"
                      style={{ 
                        backgroundColor: `${cNode.accentHex}20`, 
                        borderColor: `${cNode.color}60`
                      }}
                    >
                      {cNode.symbol}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {cNode.name}
                      </div>
                      <div className="text-[11px] text-slate-400 line-clamp-1">{cNode.cosmicMetaphor}</div>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Drawer Footer Actions */}
      <div className="p-4 border-t border-white/10 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono text-[11px]">Macrocosmos Explorer v2.4</span>
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors border border-white/10"
        >
          Cerrar
        </button>
      </div>
    </aside>
  );
};
