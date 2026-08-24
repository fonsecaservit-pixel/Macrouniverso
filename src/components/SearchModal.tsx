import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight, BookOpen, Telescope, HelpCircle, Scale } from 'lucide-react';
import { CelestialNode, Comet } from '../types/macrocosmos';

interface SearchModalProps {
  nodes: CelestialNode[];
  comets: Comet[];
  onSelectNode: (nodeId: string) => void;
  onSelectComet: (cometId: string) => void;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  nodes,
  comets,
  onSelectNode,
  onSelectComet,
  onClose,
}) => {
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();

    const results: {
      type: 'node' | 'comet' | 'question' | 'equation';
      title: string;
      subtitle: string;
      id: string;
      symbol?: string;
      color?: string;
    }[] = [];

    // Search Nodes
    nodes.forEach((node) => {
      if (
        node.name.toLowerCase().includes(q) ||
        node.shortName.toLowerCase().includes(q) ||
        node.academicDefinition.toLowerCase().includes(q) ||
        node.cosmicMetaphor.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'node',
          title: node.name,
          subtitle: node.cosmicMetaphor,
          id: node.id,
          symbol: node.symbol,
          color: node.color
        });
      }

      // Search Node Equations
      if (node.equation && node.equation.toLowerCase().includes(q)) {
        results.push({
          type: 'equation',
          title: `Fórmula: ${node.equation}`,
          subtitle: `En ${node.name}`,
          id: node.id,
          symbol: '📐',
          color: '#fbbf24'
        });
      }

      // Search Node Questions
      node.keyQuestions.forEach((kQ) => {
        if (
          kQ.question.toLowerCase().includes(q) ||
          kQ.answer.toLowerCase().includes(q) ||
          kQ.practicalExample.toLowerCase().includes(q)
        ) {
          results.push({
            type: 'question',
            title: kQ.question,
            subtitle: `Pregunta clave en ${node.name}`,
            id: node.id,
            symbol: '❓',
            color: '#38bdf8'
          });
        }
      });
    });

    // Search Comets
    comets.forEach((comet) => {
      if (
        comet.name.toLowerCase().includes(q) ||
        comet.academicConcept.toLowerCase().includes(q) ||
        comet.description.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'comet',
          title: comet.name,
          subtitle: comet.academicConcept,
          id: comet.id,
          symbol: '☄️',
          color: comet.color
        });
      }
    });

    return results.slice(0, 12);
  }, [query, nodes, comets]);

  const handleSelect = (item: { type: string; id: string }) => {
    if (item.type === 'comet') {
      onSelectComet(item.id);
    } else {
      onSelectNode(item.id);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/85 backdrop-blur-xl">
      <div className="bg-slate-950/95 border border-white/10 rounded-3xl w-full max-w-2xl shadow-[0_0_50px_rgba(6,182,212,0.2)] flex flex-col overflow-hidden text-slate-200">
        {/* Search Bar Input */}
        <div className="p-5 border-b border-white/10 bg-slate-950/80 flex items-center gap-3.5">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            autoFocus
            type="text"
            placeholder="Buscar variables (PIB, Inflación), fórmulas, preguntas o shocks..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-white text-sm placeholder:text-slate-500 font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-white text-xs px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 font-mono"
            >
              Borrar
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-2">
          {query.trim() === '' ? (
            <div className="text-center py-10 text-slate-500 text-xs">
              <p className="font-medium text-slate-400 font-outfit text-sm">Escribe cualquier término para explorar el Macrocosmos.</p>
              <p className="mt-1.5 font-mono text-[11px] text-slate-500">Ejemplos: "PIB Real", "Curva de Phillips", "Tasa de Interés", "Petróleo", "Multiplicador"</p>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="text-center py-10 text-slate-500 text-xs">
              <p>No se encontraron resultados para "{query}".</p>
            </div>
          ) : (
            searchResults.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(item)}
                className="w-full p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/50 flex items-center justify-between gap-3 text-left transition-all group hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-base border shadow-sm"
                    style={{
                      backgroundColor: `${item.color || '#38bdf8'}20`,
                      borderColor: `${item.color || '#38bdf8'}40`,
                    }}
                  >
                    {item.symbol || '🪐'}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-400 line-clamp-1">{item.subtitle}</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all shrink-0" />
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3.5 border-t border-white/10 bg-slate-950/80 text-[11px] text-slate-500 flex items-center justify-between font-mono">
          <span>{searchResults.length} resultados encontrados</span>
          <span>Presiona ESC para cerrar</span>
        </div>
      </div>
    </div>
  );
};
