import React from 'react';
import { X, Zap, ArrowRight, AlertTriangle, ShieldCheck } from 'lucide-react';
import { ShockEvent, CelestialNode } from '../types/macrocosmos';

interface ShockModalProps {
  shocks: ShockEvent[];
  activeShock: ShockEvent | null;
  allNodes: CelestialNode[];
  onTriggerShock: (shock: ShockEvent) => void;
  onClearShock: () => void;
  onClose: () => void;
}

export const ShockModal: React.FC<ShockModalProps> = ({
  shocks,
  activeShock,
  allNodes,
  onTriggerShock,
  onClearShock,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
      <div className="bg-slate-950/95 border border-amber-500/30 rounded-3xl w-full max-w-xl shadow-[0_0_50px_rgba(245,158,11,0.2)] flex flex-col overflow-hidden text-slate-200">
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white font-outfit">Simulador de Shocks Cósmicos</h2>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                  Dinámica No-Lineal
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Dispara eventos macroeconómicos para observar cómo oscilan las variables en tiempo real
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

        {/* Shock List */}
        <div className="p-6 space-y-3.5 max-h-[60vh] overflow-y-auto">
          {shocks.map((shock) => {
            const isActive = activeShock?.id === shock.id;
            return (
              <div
                key={shock.id}
                className={`p-4 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-amber-950/50 border-amber-500/80 shadow-[0_0_25px_rgba(245,158,11,0.25)]'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2 font-outfit">
                      {shock.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{shock.description}</p>
                  </div>

                  <button
                    onClick={() => {
                      if (isActive) {
                        onClearShock();
                      } else {
                        onTriggerShock(shock);
                        onClose();
                      }
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                      isActive
                        ? 'bg-rose-500/90 hover:bg-rose-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                    }`}
                  >
                    {isActive ? 'Detener Shock' : 'Disparar Shock'}
                  </button>
                </div>

                {/* Affected Nodes Pills */}
                <div className="mt-3.5 pt-3.5 border-t border-white/10 flex flex-wrap gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider self-center font-mono">Impactos:</span>
                  {shock.affectedNodes.map((aff, idx) => {
                    const node = allNodes.find((n) => n.id === aff.nodeId);
                    return (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold px-2.5 py-1 rounded-xl bg-black/40 border border-white/10 text-slate-300 flex items-center gap-1.5 font-mono"
                      >
                        <span>{node?.symbol || '🪐'}</span>
                        <span>{node?.shortName || aff.nodeId}</span>
                        <span className={aff.status === 'expand' ? 'text-emerald-400' : aff.status === 'contract' ? 'text-rose-400' : 'text-amber-400'}>
                          ({aff.multiplier > 1 ? `+${Math.round((aff.multiplier - 1) * 100)}%` : `${Math.round((aff.multiplier - 1) * 100)}%`})
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span className="text-[11px]">Los shocks alteran órbitas, destellos y tamaños en el Canvas.</span>
          </div>

          {activeShock && (
            <button
              onClick={() => {
                onClearShock();
                onClose();
              }}
              className="text-xs text-amber-400 hover:text-amber-300 font-bold font-mono"
            >
              Restablecer Sistema
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
