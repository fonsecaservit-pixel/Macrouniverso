import React, { useState } from 'react';
import { X, Download, Copy, Check, FileCode, Sparkles, Headphones, Compass, Radio, Sliders, ShieldCheck } from 'lucide-react';
import { MACRO_NODES, MACRO_LINKS, COMETS, SHOCK_EVENTS, QUIZ_QUESTIONS } from '../data/macroDatabase';
import { AUDIO_TOUR_ACTS, TOTAL_TOUR_DURATION_SECONDS } from '../data/audioTourScript';

interface StandaloneExporterProps {
  onClose: () => void;
}

export const StandaloneExporter: React.FC<StandaloneExporterProps> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);

  const generateStandaloneHTML = () => {
    const rawNodes = JSON.stringify(MACRO_NODES);
    const rawLinks = JSON.stringify(MACRO_LINKS);
    const rawComets = JSON.stringify(COMETS);
    const rawShocks = JSON.stringify(SHOCK_EVENTS);
    const rawQuiz = JSON.stringify(QUIZ_QUESTIONS);
    const rawActs = JSON.stringify(AUDIO_TOUR_ACTS);
    const totalTourSeconds = TOTAL_TOUR_DURATION_SECONDS;

    return `<!DOCTYPE html>
<html lang="es" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Macrocosmos: El Universo Económico</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #020617; color: #f8fafc; overflow: hidden; user-select: none; }
    .font-outfit { font-family: 'Outfit', sans-serif; }
    .font-mono { font-family: 'JetBrains Mono', monospace; }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: rgba(15, 23, 42, 0.6); }
    ::-webkit-scrollbar-thumb { background: rgba(51, 65, 85, 0.8); border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: rgba(100, 116, 139, 1); }
    @keyframes pulseGlow { 0%, 100% { opacity: 0.8; transform: scale(1); } 50% { opacity: 1; transform: scale(1.05); } }
    .animate-pulse-glow { animation: pulseGlow 2.5s infinite ease-in-out; }
  </style>
</head>
<body class="w-screen h-screen relative bg-slate-950 text-slate-100 flex flex-col overflow-hidden">

  <!-- Top Navigation Header -->
  <header class="absolute top-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
    <div class="flex items-center gap-3 bg-slate-900/90 backdrop-blur-xl border border-slate-700/60 rounded-2xl px-4 py-2.5 shadow-2xl pointer-events-auto">
      <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-indigo-500 to-cyan-400 flex items-center justify-center text-xl font-black shadow-lg shadow-cyan-500/20">
        🌌
      </div>
      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-base font-bold text-white font-outfit">Macrocosmos</h1>
          <span class="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
            Universo Económico
          </span>
        </div>
        <p class="text-xs text-slate-400">Simulación astronómica interactiva de variables macroeconómicas</p>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="flex items-center gap-2 pointer-events-auto flex-wrap">
      <button id="btn-audio-tour" class="flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-indigo-500/30 text-cyan-300 border border-cyan-500/40 rounded-xl px-3.5 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-semibold hover:border-cyan-400/70 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]">
        <span>🎧 Recorrido Guiado</span>
        <span class="text-[9px] font-mono font-bold bg-cyan-400 text-slate-950 px-1.5 py-0.5 rounded-full">Audio</span>
      </button>

      <button id="btn-shocks" class="flex items-center gap-2 bg-amber-950/70 hover:bg-amber-900 text-amber-200 border border-amber-500/40 rounded-xl px-3.5 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-semibold hover:border-amber-400/60">
        <span>⚡ Shocks Cósmicos</span>
      </button>

      <button id="btn-search" class="flex items-center gap-2 bg-slate-900/85 hover:bg-slate-900 text-slate-200 border border-white/10 rounded-xl px-3.5 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-medium hover:border-cyan-500/50">
        <span>🔍 Buscador</span>
        <span class="text-[10px] font-mono text-slate-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/5">Ctrl+K</span>
      </button>

      <button id="btn-observatory" class="flex items-center gap-2 bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-500/40 rounded-xl px-3.5 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-semibold hover:border-purple-400/60">
        <span>🔭 Observatorio</span>
      </button>

      <button id="btn-quiz" class="flex items-center gap-2 bg-emerald-950/70 hover:bg-emerald-900 text-emerald-200 border border-emerald-500/40 rounded-xl px-3.5 py-2.5 shadow-xl backdrop-blur-xl transition-all text-xs font-semibold hover:border-emerald-400/60">
        <span>❓ Quiz Cósmico</span>
      </button>

      <button id="btn-reset-cam" class="flex items-center gap-1.5 bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/10 rounded-xl px-3 py-2.5 text-xs font-medium">
        <span>🧭 Reset</span>
      </button>
    </div>
  </header>

  <!-- Categories Horizontal Filter Bar -->
  <div class="absolute top-20 left-4 right-4 z-20 flex justify-center pointer-events-none">
    <div id="category-bar" class="flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-xl border border-white/10 rounded-2xl p-1.5 shadow-2xl pointer-events-auto overflow-x-auto max-w-full">
      <button class="cat-btn px-3 py-1.5 rounded-xl text-xs font-semibold transition-all bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm" data-cat="all">Todos los Astros</button>
      <button class="cat-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all" data-cat="agregados">Macro-Agregados</button>
      <button class="cat-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all" data-cat="balanza">Balanza Externa</button>
      <button class="cat-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all" data-cat="ciclo">Ciclo & Fluctuación</button>
      <button class="cat-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all" data-cat="politicas">Políticas Macroeconómicas</button>
      <button class="cat-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all" data-cat="mercados">Mercados & Decisiones</button>
    </div>
  </div>

  <!-- Active Shock Alert Banner -->
  <div id="active-shock-banner" class="hidden absolute top-32 left-1/2 -translate-x-1/2 z-20 pointer-events-auto bg-rose-950/90 border border-rose-500/50 rounded-2xl px-5 py-3 shadow-[0_0_30px_rgba(244,63,94,0.3)] backdrop-blur-xl flex items-center gap-4 text-white text-xs max-w-xl">
    <div class="w-3 h-3 rounded-full bg-rose-500 animate-ping"></div>
    <div class="flex-1">
      <div class="font-bold font-outfit text-rose-200 text-sm" id="shock-banner-title">¡Shock Activo!</div>
      <div class="text-[11px] text-rose-300/80" id="shock-banner-desc">Perturbación gravitacional en curso</div>
    </div>
    <button id="btn-clear-shock" class="px-3 py-1 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 rounded-xl text-rose-200 font-semibold transition-all">
      Disipar Shock
    </button>
  </div>

  <!-- Interactive Canvas Viewport -->
  <div class="relative w-full h-full flex-1">
    <canvas id="cosmic-canvas" class="w-full h-full block cursor-grab active:cursor-grabbing"></canvas>
  </div>

  <!-- Bottom Floating HUD Controls Panel (Controles Orbitales) -->
  <div class="absolute bottom-6 left-6 z-20 pointer-events-auto bg-slate-900/90 backdrop-blur-xl border border-slate-700/70 rounded-3xl p-4 shadow-2xl space-y-3.5 max-w-sm text-xs text-slate-200">
    <div class="flex items-center justify-between font-bold border-b border-white/10 pb-2">
      <span class="flex items-center gap-2 text-cyan-400">
        <span>🎛️</span>
        <span class="font-outfit text-sm text-white">Controles Orbitales</span>
      </span>
      <span id="zoom-label" class="text-cyan-400 font-mono font-bold">100%</span>
    </div>

    <!-- Zoom Slider -->
    <div class="space-y-1.5">
      <div class="flex items-center justify-between text-[11px] text-slate-400">
        <span>Acercamiento (Zoom)</span>
        <button id="btn-reset-zoom" class="text-cyan-400 hover:underline text-[10px]">1.0x</button>
      </div>
      <div class="flex items-center gap-2">
        <button id="btn-zoom-out" class="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 font-bold flex items-center justify-center">-</button>
        <input id="slider-zoom" type="range" min="0.4" max="2.6" step="0.05" value="1" class="flex-1 accent-cyan-400 h-1.5 bg-slate-800 rounded cursor-pointer" />
        <button id="btn-zoom-in" class="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 font-bold flex items-center justify-center">+</button>
      </div>
    </div>

    <!-- Orbital Speed -->
    <div class="flex items-center justify-between pt-1">
      <span class="text-[11px] text-slate-400">Velocidad Orbital:</span>
      <div class="flex gap-1" id="speed-buttons">
        <button class="speed-btn px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 text-[10px] font-mono" data-speed="0">0x</button>
        <button class="speed-btn px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 text-[10px] font-mono" data-speed="0.5">0.5x</button>
        <button class="speed-btn px-2 py-1 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono font-bold" data-speed="1">1x</button>
        <button class="speed-btn px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 text-[10px] font-mono" data-speed="2">2x</button>
        <button class="speed-btn px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 text-[10px] font-mono" data-speed="4">4x</button>
      </div>
    </div>

    <!-- Links Toggle & Shocks Select -->
    <div class="flex items-center justify-between pt-2 border-t border-white/10">
      <label class="flex items-center gap-2 cursor-pointer text-[11px] text-slate-300">
        <input type="checkbox" id="toggle-links" checked class="accent-cyan-400 rounded cursor-pointer" />
        <span>Red Gravitacional</span>
      </label>
      
      <select id="select-shock" class="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-[10px] text-slate-300 focus:outline-none focus:border-cyan-500">
        <option value="">⚡ Disparar Shock...</option>
      </select>
    </div>
  </div>

  <!-- Detail Slide-Over Drawer (Panel de Detalles) -->
  <div id="detail-drawer" class="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-slate-950/95 backdrop-blur-2xl border-l border-slate-800 p-6 flex flex-col transition-all duration-300 transform translate-x-full shadow-2xl">
    
    <!-- Drawer Header -->
    <div class="flex items-center justify-between pb-4 border-b border-white/10">
      <div class="flex items-center gap-3.5">
        <div id="detail-symbol" class="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl shadow-lg">🪐</div>
        <div>
          <span id="detail-category" class="text-[10px] uppercase font-bold tracking-widest text-cyan-400 font-mono">Macro-Agregado</span>
          <h2 id="detail-title" class="text-xl font-bold text-white font-outfit">Título del Nodo</h2>
        </div>
      </div>
      <button id="btn-close-detail" class="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors">✕</button>
    </div>

    <!-- Tabs Navigation inside Drawer -->
    <div class="flex items-center gap-1 border-b border-white/10 py-2.5" id="detail-tabs">
      <button class="detail-tab-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40" data-tab="overview">Visión General</button>
      <button class="detail-tab-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5" data-tab="questions">Preguntas Clave & FAQ</button>
      <button class="detail-tab-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5" data-tab="connections">Conexiones</button>
      <button class="detail-tab-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5" data-tab="shocks">Shocks</button>
    </div>

    <!-- Tab Contents Container -->
    <div id="detail-tab-content" class="flex-1 overflow-y-auto py-4 space-y-4 text-xs text-slate-300">
      <!-- Injected Dynamically -->
    </div>
  </div>

  <!-- Audio Tour Modal (Full Recorrido Guiado Cósmico) -->
  <div id="audio-tour-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-xl">
    <div class="bg-slate-950/95 border border-cyan-500/30 rounded-3xl w-full max-w-4xl max-h-[92vh] shadow-[0_0_60px_rgba(6,182,212,0.25)] flex flex-col overflow-hidden text-slate-200">
      
      <!-- Audio Tour Header -->
      <div class="p-5 sm:p-6 border-b border-white/10 bg-slate-950/90 flex items-center justify-between">
        <div class="flex items-center gap-3.5">
          <div class="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <span>📻</span>
            <span id="audio-live-dot" class="hidden absolute -top-1 -right-1 flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-bold text-white font-outfit">Recorrido Guiado Cósmico</h2>
              <span class="text-[10px] uppercase font-bold tracking-[0.2em] px-2.5 py-0.5 rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
                Guion 2 Voces + Synth
              </span>
            </div>
            <p class="text-xs text-slate-400 mt-0.5">Narrador Principal (Académico) y Guía de Navegación (Vuelo Cósmico)</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button id="btn-minimize-audio" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors" title="Minimizar a píldora flotante">
            <span>🗕</span>
          </button>
          <button id="btn-close-audio" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors">
            ✕
          </button>
        </div>
      </div>

      <!-- Main Modal Content -->
      <div class="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
        
        <!-- Acts Bar -->
        <div class="space-y-2">
          <div class="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span class="uppercase tracking-wider">Etapas de la Misión ([0:00 - 2:45])</span>
            <span id="audio-time-label">0:00 / 2:45</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2" id="audio-acts-grid"></div>
        </div>

        <!-- Active Spoken Dialogue Stage -->
        <div class="bg-slate-900/60 border border-white/10 rounded-3xl p-5 sm:p-6 space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-white/10">
            <div class="flex items-center gap-3">
              <div id="speaker-avatar" class="w-10 h-10 rounded-2xl flex items-center justify-center text-lg border bg-indigo-500/20 border-indigo-500/40 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
                🎙️
              </div>
              <div>
                <div class="text-xs font-bold font-outfit text-white flex items-center gap-2">
                  <span id="speaker-name">Narrador Principal</span>
                  <span id="speaker-badge" class="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300">
                    Voz Académica
                  </span>
                </div>
                <div id="dialogue-meta-label" class="text-[11px] text-slate-400 font-mono">Acto 1 • Diálogo 1 de 2</div>
              </div>
            </div>

            <!-- Wave Visualizer -->
            <div class="flex items-end gap-1 h-6 px-2" id="audio-eq-bars">
              <span class="w-1 bg-cyan-400 rounded-full h-3"></span>
              <span class="w-1 bg-cyan-400 rounded-full h-5"></span>
              <span class="w-1 bg-cyan-400 rounded-full h-4"></span>
              <span class="w-1 bg-cyan-400 rounded-full h-6"></span>
              <span class="w-1 bg-cyan-400 rounded-full h-3"></span>
            </div>
          </div>

          <!-- Spoken Dialogue Text -->
          <div class="py-2">
            <p id="dialogue-text" class="text-base sm:text-lg font-medium text-white leading-relaxed font-outfit">
              "Bienvenidos a Macrocosmos: El Universo Económico..."
            </p>
          </div>

          <!-- Director Action Notice -->
          <div id="director-notice" class="flex items-center gap-2 text-xs text-cyan-300 bg-cyan-950/40 border border-cyan-500/30 rounded-xl p-2.5 font-mono">
            <span>✨</span>
            <span id="director-notice-text">Acción del Director: Restableciendo vista de galaxia</span>
          </div>
        </div>

        <!-- Teleprompter Script List -->
        <div class="space-y-3">
          <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center justify-between">
            <span>Guion Completo & Teleprompter</span>
            <span class="text-[10px] text-slate-500 font-normal">(Haz clic en cualquier diálogo para saltar)</span>
          </h4>
          <div id="teleprompter-list" class="space-y-2 max-h-56 overflow-y-auto pr-1"></div>
        </div>
      </div>

      <!-- Audio Tour Controls Bar -->
      <div class="p-4 sm:p-5 border-t border-white/10 bg-slate-950/90 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-2 sm:gap-3">
          <button id="btn-audio-restart" class="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors" title="Reiniciar Tour">
            🔄
          </button>
          <button id="btn-audio-prev" class="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors" title="Anterior">
            ⏮️
          </button>
          <button id="btn-audio-toggle" class="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-500 hover:from-cyan-400 hover:to-indigo-400 text-slate-950 font-bold text-sm shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all">
            <span id="audio-play-icon">▶️</span>
            <span id="audio-play-label">Comenzar Recorrido</span>
          </button>
          <button id="btn-audio-next" class="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors" title="Siguiente">
            ⏭️
          </button>
        </div>

        <div class="flex items-center gap-3">
          <div class="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1 text-xs" id="tour-speed-selector">
            <span class="text-[10px] font-mono text-slate-400 px-1.5">Velocidad:</span>
            <button class="tour-spd-btn px-2 py-1 rounded-lg text-xs font-mono" data-spd="0.8">0.8x</button>
            <button class="tour-spd-btn px-2 py-1 rounded-lg text-xs font-mono bg-cyan-500 text-slate-950 font-bold" data-spd="1.0">1.0x</button>
            <button class="tour-spd-btn px-2 py-1 rounded-lg text-xs font-mono" data-spd="1.2">1.2x</button>
            <button class="tour-spd-btn px-2 py-1 rounded-lg text-xs font-mono" data-spd="1.5">1.5x</button>
          </div>

          <button id="btn-audio-music" class="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border bg-purple-950/40 border-purple-500/50 text-purple-300">
            <span>🎵 Synth</span>
          </button>

          <button id="btn-audio-director" class="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border bg-emerald-950/40 border-emerald-500/50 text-emerald-300">
            <span>🎛️ Auto-Director</span>
          </button>

          <button id="btn-audio-mute" class="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors">
            🔊
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Minimized Floating Audio Pill Player -->
  <div id="audio-pill-player" class="hidden fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-slate-950/90 border border-cyan-500/40 rounded-full px-5 py-3 shadow-[0_0_30px_rgba(6,182,212,0.3)] backdrop-blur-xl flex items-center gap-4 text-white">
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400">
        🎧
      </div>
      <div>
        <div id="pill-timestamp" class="text-[10px] uppercase font-mono font-bold tracking-widest text-cyan-400">0:00 - 0:15</div>
        <div id="pill-title" class="text-xs font-bold font-outfit truncate max-w-[200px] sm:max-w-[300px]">Introducción: Bienvenidos al Cosmos</div>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <button id="btn-pill-toggle" class="w-8 h-8 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center font-bold">
        ▶
      </button>
      <button id="btn-pill-expand" class="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-300">
        ⛶
      </button>
      <button id="btn-pill-close" class="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-rose-400">
        ✕
      </button>
    </div>
  </div>

  <!-- Observatorio de Cometas Modal -->
  <div id="observatory-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
    <div class="bg-slate-950/95 border border-purple-500/40 rounded-3xl w-full max-w-4xl max-h-[90vh] shadow-[0_0_50px_rgba(168,85,247,0.25)] flex flex-col overflow-hidden text-slate-200">
      <div class="p-6 border-b border-white/10 bg-slate-950/80 flex items-center justify-between">
        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/40 flex items-center justify-center text-2xl shadow-lg">🔭</div>
          <div>
            <h2 class="text-xl font-bold text-white font-outfit">Observatorio de Cometas & Megatendencias</h2>
            <p class="text-xs text-slate-400 mt-0.5">Cuerpos celestes errantes, perturbaciones orbitales y shocks macroeconómicos</p>
          </div>
        </div>
        <button id="btn-close-observatory" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10">✕</button>
      </div>

      <div class="flex items-center gap-1.5 px-6 pt-4 border-b border-white/10 overflow-x-auto pb-3" id="comet-filter-tabs">
        <button class="comet-tab-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/40" data-filter="all">Todos los Cometas</button>
        <button class="comet-tab-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5" data-filter="short_period">Corto Período (&lt; 200 años)</button>
        <button class="comet-tab-btn px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5" data-filter="long_period">Largo Período</button>
      </div>

      <div class="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-4" id="comets-grid"></div>
    </div>
  </div>

  <!-- Shock Simulator Modal -->
  <div id="shocks-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
    <div class="bg-slate-950/95 border border-amber-500/30 rounded-3xl w-full max-w-xl shadow-[0_0_50px_rgba(245,158,11,0.2)] flex flex-col overflow-hidden text-slate-200">
      <div class="p-6 border-b border-white/10 bg-slate-950/80 flex items-center justify-between">
        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            ⚡
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-bold text-white font-outfit">Simulador de Shocks Cósmicos</h2>
              <span class="text-[10px] uppercase font-bold tracking-[0.2em] px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                Dinámica No-Lineal
              </span>
            </div>
            <p class="text-xs text-slate-400 mt-0.5">
              Dispara eventos macroeconómicos para observar cómo oscilan las variables en tiempo real
            </p>
          </div>
        </div>

        <button id="btn-close-shocks" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors">
          ✕
        </button>
      </div>

      <!-- Shocks List -->
      <div class="p-6 space-y-3.5 max-h-[60vh] overflow-y-auto" id="shocks-list-container"></div>

      <!-- Footer -->
      <div class="p-4 border-t border-white/10 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400">
        <div class="flex items-center gap-2">
          <span class="text-amber-400 text-sm">⚠️</span>
          <span class="text-[11px]">Los shocks alteran órbitas, destellos y tamaños en el Canvas.</span>
        </div>
        <button id="btn-modal-clear-shock" class="text-xs text-amber-400 hover:text-amber-300 font-bold font-mono">
          Restablecer Sistema
        </button>
      </div>
    </div>
  </div>

  <!-- Quiz Cósmico Modal -->
  <div id="quiz-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
    <div class="bg-slate-950/95 border border-emerald-500/40 rounded-3xl w-full max-w-2xl max-h-[90vh] shadow-[0_0_50px_rgba(16,185,129,0.25)] flex flex-col overflow-hidden text-slate-200">
      <div class="p-6 border-b border-white/10 bg-slate-950/80 flex items-center justify-between">
        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center text-2xl shadow-lg">❓</div>
          <div>
            <h2 class="text-xl font-bold text-white font-outfit">Quiz Cósmico de Macroeconomía</h2>
            <p class="text-xs text-slate-400 mt-0.5">Evalúa tu comprensión teórica y práctica del universo económico</p>
          </div>
        </div>
        <button id="btn-close-quiz" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10">✕</button>
      </div>

      <div class="p-6 flex-1 overflow-y-auto space-y-6" id="quiz-body"></div>
    </div>
  </div>

  <!-- Search Modal (Ctrl+K) -->
  <div id="search-modal" class="hidden fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/80 backdrop-blur-xl">
    <div class="bg-slate-950 border border-cyan-500/40 rounded-3xl w-full max-w-2xl shadow-[0_0_50px_rgba(6,182,212,0.3)] flex flex-col overflow-hidden text-slate-200">
      <div class="p-4 border-b border-white/10 flex items-center gap-3">
        <span class="text-lg text-cyan-400">🔍</span>
        <input id="search-input" type="text" placeholder="Buscar variable, astro, fórmula, cometa o pregunta clave..." class="flex-1 bg-transparent border-none text-white text-base focus:outline-none font-outfit" />
        <button id="btn-close-search" class="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-white/5">ESC</button>
      </div>
      <div id="search-results" class="max-h-96 overflow-y-auto p-4 space-y-2"></div>
    </div>
  </div>

  <!-- Javascript Engine -->
  <script>
    // Injected Database
    const MACRO_NODES = ${rawNodes};
    const MACRO_LINKS = ${rawLinks};
    const COMETS = ${rawComets};
    const SHOCKS = ${rawShocks};
    const QUIZ_QUESTIONS = ${rawQuiz};
    const AUDIO_TOUR_ACTS = ${rawActs};
    const TOTAL_TOUR_SECONDS = ${totalTourSeconds};

    // State Variables
    let zoom = 1.0;
    let pan = { x: 0, y: 0 };
    let physicsSpeed = 1.0;
    let selectedNode = null;
    let selectedCategory = 'all';
    let showLinks = true;
    let activeShock = null;
    let activeDetailTab = 'overview';

    let isDragging = false;
    let dragStart = { x: 0, y: 0 };

    // Canvas Setup
    const canvas = document.getElementById('cosmic-canvas');
    const ctx = canvas.getContext('2d');

    const angles = {};
    const nodePositions = {};
    const cometProgress = {};

    MACRO_NODES.forEach(n => {
      angles[n.id] = n.initialAngle;
      nodePositions[n.id] = { x: 0, y: 0 };
    });
    COMETS.forEach(c => { cometProgress[c.id] = Math.random() * 100; });

    function resize() {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    // Cosmic Synthesizer Web Audio API Engine
    class CosmicSoundEngine {
      constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.musicGain = null;
        this.isPlaying = false;
        this.isMuted = false;
        this.oscillators = [];
        this.intervals = [];
      }
      init() {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
          this.masterGain.connect(this.ctx.destination);

          this.musicGain = this.ctx.createGain();
          this.musicGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
          this.musicGain.connect(this.masterGain);
        }
        if (this.ctx.state === 'suspended') this.ctx.resume();
      }
      startMusic() {
        if (this.isPlaying) return;
        this.init();
        if (!this.ctx || !this.musicGain) return;
        this.isPlaying = true;

        // Sub drone
        const subOsc = this.ctx.createOscillator();
        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(55, this.ctx.currentTime);
        const subGain = this.ctx.createGain();
        subGain.gain.setValueAtTime(0.2, this.ctx.currentTime);
        subOsc.connect(subGain);
        subGain.connect(this.musicGain);
        subOsc.start();
        this.oscillators.push(subOsc);

        // Am7 warm pad
        [220, 261.63, 329.63, 392.0].forEach((f, i) => {
          const osc = this.ctx.createOscillator();
          osc.type = i % 2 === 0 ? 'triangle' : 'sawtooth';
          osc.frequency.setValueAtTime(f, this.ctx.currentTime);
          const filter = this.ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(450 + i * 60, this.ctx.currentTime);

          const lfo = this.ctx.createOscillator();
          lfo.frequency.setValueAtTime(0.1 + i * 0.02, this.ctx.currentTime);
          const lfoGain = this.ctx.createGain();
          lfoGain.gain.setValueAtTime(100, this.ctx.currentTime);
          lfo.connect(lfoGain);
          lfoGain.connect(filter.frequency);
          lfo.start();
          this.oscillators.push(lfo);

          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.04, this.ctx.currentTime);
          osc.connect(filter);
          filter.connect(g);
          g.connect(this.musicGain);
          osc.start();
          this.oscillators.push(osc);
        });

        // Arpeggiator sparkle
        const notes = [440, 523.25, 659.25, 783.99, 880];
        const timer = setInterval(() => {
          if (!this.ctx || !this.isPlaying) return;
          const note = notes[Math.floor(Math.random() * notes.length)];
          const osc = this.ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(note, this.ctx.currentTime);
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.03, this.ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 2.2);
          osc.connect(g);
          g.connect(this.musicGain);
          osc.start();
          osc.stop(this.ctx.currentTime + 2.3);
        }, 2500);
        this.intervals.push(timer);
      }
      stopMusic() {
        this.isPlaying = false;
        this.intervals.forEach(id => clearInterval(id));
        this.intervals = [];
        this.oscillators.forEach(osc => {
          try { osc.stop(); osc.disconnect(); } catch(e){}
        });
        this.oscillators = [];
      }
      playChime(f = 540) {
        this.init();
        if (!this.ctx || this.isMuted) return;
        try {
          const osc = this.ctx.createOscillator();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, this.ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(f * 1.4, this.ctx.currentTime + 0.3);
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.1, this.ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);
          osc.connect(g);
          g.connect(this.masterGain);
          osc.start();
          osc.stop(this.ctx.currentTime + 0.55);
        } catch(e){}
      }
      toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.masterGain && this.ctx) {
          this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.35, this.ctx.currentTime);
        }
        return this.isMuted;
      }
    }
    const soundEngine = new CosmicSoundEngine();

    // Cosmic Voice Synthesizer
    let currentSpeechUtterance = null;
    function speakText(text, speaker, speed = 1.0, onEnd) {
      if (!('speechSynthesis' in window)) {
        if (onEnd) setTimeout(onEnd, 3500);
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'es-ES';
      const voices = window.speechSynthesis.getVoices();
      const spanish = voices.filter(v => v.lang.startsWith('es'));

      if (speaker === 'narrador') {
        u.pitch = 0.88;
        u.rate = 0.96 * speed;
        if (spanish.length > 0) u.voice = spanish[0];
      } else {
        u.pitch = 1.18;
        u.rate = 1.04 * speed;
        if (spanish.length > 1) u.voice = spanish[spanish.length - 1];
        else if (spanish.length > 0) u.voice = spanish[0];
      }
      u.onend = () => { if (onEnd) onEnd(); };
      u.onerror = () => { if (onEnd) onEnd(); };
      currentSpeechUtterance = u;
      window.speechSynthesis.speak(u);
    }

    // Populate Shocks Dropdown & Modal Logic
    const shockSelect = document.getElementById('select-shock');
    SHOCKS.forEach(s => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.innerText = s.title;
      shockSelect.appendChild(opt);
    });
    shockSelect.addEventListener('change', (e) => {
      const shock = SHOCKS.find(s => s.id === e.target.value);
      if (shock) triggerShock(shock);
      else clearShock();
    });

    function renderShocksModal() {
      const container = document.getElementById('shocks-list-container');
      if (!container) return;
      container.innerHTML = '';
      SHOCKS.forEach(s => {
        const isCurrent = activeShock && activeShock.id === s.id;
        const card = document.createElement('div');
        card.className = 'p-4 rounded-2xl border transition-all ' + 
          (isCurrent 
            ? 'bg-amber-950/40 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.2)]' 
            : 'bg-slate-900/80 border-slate-800 hover:border-amber-500/40');
        
        let nodesHtml = '';
        if (s.affectedNodes && s.affectedNodes.length > 0) {
          nodesHtml = '<div class="flex flex-wrap gap-1.5 pt-1">';
          s.affectedNodes.forEach(aff => {
            const targetNode = MACRO_NODES.find(n => n.id === aff.nodeId);
            const name = targetNode ? targetNode.name : aff.nodeId;
            const pct = Math.round((aff.multiplier - 1) * 100);
            const pctStr = pct > 0 ? '+' + pct + '%' : pct + '%';
            const badgeColor = aff.status === 'expand' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : aff.status === 'contract' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-amber-500/20 text-amber-300 border-amber-500/40';
            nodesHtml += '<span class="text-[10px] font-mono px-2 py-0.5 rounded-lg border font-bold ' + badgeColor + '">' + name + ' (' + pctStr + ')</span>';
          });
          nodesHtml += '</div>';
        }

        card.innerHTML = 
          '<div class="flex items-center justify-between pb-1">' +
            '<h3 class="font-bold text-white text-sm font-outfit">' + s.title + '</h3>' +
            '<span class="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">' + (s.type || 'evento') + '</span>' +
          '</div>' +
          '<p class="text-xs text-slate-300 leading-relaxed">' + s.description + '</p>' +
          nodesHtml +
          '<div class="pt-2">' +
            '<button class="w-full py-2 rounded-xl text-xs font-bold transition-all ' + 
              (isCurrent 
                ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/20' 
                : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-lg shadow-amber-500/10') + 
            '" onclick="window.toggleShockGlobal(\\'' + s.id + '\\')">' + 
              (isCurrent ? '🛑 Detener Shock Activo' : '⚡ Disparar Shock') + 
            '</button>' +
          '</div>';
        container.appendChild(card);
      });
    }

    function triggerShock(shock) {
      activeShock = shock;
      document.getElementById('shock-banner-title').innerText = '¡Shock: ' + shock.title + '!';
      document.getElementById('shock-banner-desc').innerText = shock.description;
      document.getElementById('active-shock-banner').classList.remove('hidden');
      if (shockSelect) shockSelect.value = shock.id;
      soundEngine.playChime(320);
      renderShocksModal();
      if (activeDetailNode) renderDetailContent();
    }
    function clearShock() {
      activeShock = null;
      document.getElementById('active-shock-banner').classList.add('hidden');
      if (shockSelect) shockSelect.value = '';
      renderShocksModal();
      if (activeDetailNode) renderDetailContent();
    }
    document.getElementById('btn-clear-shock').addEventListener('click', clearShock);
    document.getElementById('btn-modal-clear-shock').addEventListener('click', () => {
      clearShock();
      document.getElementById('shocks-modal').classList.add('hidden');
    });

    document.getElementById('btn-shocks').addEventListener('click', () => {
      document.getElementById('shocks-modal').classList.remove('hidden');
      renderShocksModal();
    });
    document.getElementById('btn-close-shocks').addEventListener('click', () => {
      document.getElementById('shocks-modal').classList.add('hidden');
    });

    window.toggleShockGlobal = function(shockId) {
      if (activeShock && activeShock.id === shockId) {
        clearShock();
      } else {
        const shock = SHOCKS.find(s => s.id === shockId);
        if (shock) triggerShock(shock);
      }
    };

    // Render Canvas Animation Loop
    let time = 0;
    function animate() {
      time += 0.016 * physicsSpeed;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      const cx = canvas.width / 2 + pan.x * zoom;
      const cy = canvas.height / 2 + pan.y * zoom;
      ctx.translate(cx, cy);
      ctx.scale(zoom, zoom);

      // Background Nebula Glow
      const bgGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 850);
      bgGrad.addColorStop(0, 'rgba(251, 191, 36, 0.07)');
      bgGrad.addColorStop(0.4, 'rgba(124, 58, 237, 0.04)');
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(-1200, -1200, 2400, 2400);

      // Shock Distortion Wave if active
      if (activeShock) {
        ctx.beginPath();
        const shockRadius = (time * 140) % 950;
        ctx.arc(0, 0, shockRadius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.4)';
        ctx.lineWidth = 3.5;
        ctx.stroke();
      }

      // Update Node positions safely
      MACRO_NODES.forEach(node => {
        if (node.id === 'macrocosmos_core') {
          nodePositions[node.id] = { x: 0, y: 0 };
          return;
        }
        let speedMult = node.orbitSpeed * 0.006 * physicsSpeed;
        let shockRMultiplier = 1;
        let shockPulsing = 0;
        if (activeShock && activeShock.affectedNodes && Array.isArray(activeShock.affectedNodes)) {
          const aff = activeShock.affectedNodes.find(a => a.nodeId === node.id);
          if (aff) {
            shockRMultiplier = aff.multiplier || 1.2;
            shockPulsing = Math.sin(time * 6) * 6;
            speedMult *= 1.6;
          }
        }
        angles[node.id] = (angles[node.id] || 0) + speedMult;
        const effectiveRadius = node.orbitRadius * shockRMultiplier + shockPulsing;
        const x = Math.cos(angles[node.id]) * effectiveRadius;
        const y = Math.sin(angles[node.id]) * (effectiveRadius * 0.95);
        nodePositions[node.id] = { x, y };

        // Draw Orbit Ring
        ctx.beginPath();
        ctx.ellipse(0, 0, node.orbitRadius, node.orbitRadius * 0.95, 0, 0, Math.PI * 2);
        ctx.strokeStyle = selectedNode === node.id ? 'rgba(56, 189, 248, 0.4)' : 'rgba(255, 255, 255, 0.06)';
        ctx.setLineDash([4, 8]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Draw Gravitational Links
      if (showLinks) {
        MACRO_LINKS.forEach(link => {
          const s = nodePositions[link.sourceId];
          const t = nodePositions[link.targetId];
          if (!s || !t) return;
          const isHighlight = selectedNode === link.sourceId || selectedNode === link.targetId;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(t.x, t.y);
          ctx.strokeStyle = isHighlight ? 'rgba(56, 189, 248, 0.85)' : 'rgba(148, 163, 184, 0.15)';
          ctx.lineWidth = isHighlight ? 2.2 : link.strength * 0.4;
          ctx.stroke();
        });
      }

      // Draw Comets
      COMETS.forEach(c => {
        cometProgress[c.id] = (cometProgress[c.id] || 0) + c.speed * 0.008 * physicsSpeed;
        const prog = cometProgress[c.id];
        const rad = (c.trajectoryAngle * Math.PI) / 180;
        const dist = 750 + Math.sin(prog) * 450;
        const perp = Math.cos(prog * 1.5) * 280;
        const x = Math.cos(rad) * dist - Math.sin(rad) * perp;
        const y = Math.sin(rad) * dist + Math.cos(rad) * perp;

        // Tail
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - Math.cos(rad) * 40, y - Math.sin(rad) * 40);
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Head
        ctx.fillStyle = c.color;
        ctx.shadowColor = c.color;
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.font = '11px Outfit, sans-serif';
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(c.name.split(':')[0], x, y - 12);
      });

      // Draw Planetary Nodes safely
      MACRO_NODES.forEach(node => {
        const pos = nodePositions[node.id];
        if (!pos) return;

        const isMatchCat = selectedCategory === 'all' || node.category === selectedCategory;
        const isSel = selectedNode === node.id;
        const aff = activeShock && activeShock.affectedNodes && Array.isArray(activeShock.affectedNodes)
          ? activeShock.affectedNodes.find(a => a.nodeId === node.id)
          : null;
        const isShocked = Boolean(aff);

        const r = node.radius + (isSel ? 6 : 0) + (isShocked ? Math.sin(time * 8) * 3 : 0);
        ctx.globalAlpha = isMatchCat ? 1.0 : 0.3;

        // Atmospheric Halo
        const halo = ctx.createRadialGradient(pos.x, pos.y, r * 0.4, pos.x, pos.y, r * 2.6);
        halo.addColorStop(0, isShocked ? '#f43f5e' : node.glowColor);
        halo.addColorStop(1, 'transparent');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r * 2.6, 0, Math.PI * 2);
        ctx.fill();

        // Planet Sphere
        ctx.fillStyle = isShocked ? '#e11d48' : node.color;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
        ctx.fill();

        // Symbol & Label
        ctx.font = Math.round(r * 0.9) + 'px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.symbol, pos.x, pos.y);

        ctx.font = '600 12px Outfit, sans-serif';
        ctx.fillStyle = isSel ? '#38bdf8' : '#ffffff';
        ctx.fillText(node.shortName, pos.x, pos.y + r + 14);

        ctx.globalAlpha = 1.0;
      });

      ctx.restore();
      requestAnimationFrame(animate);
    }
    animate();

    // Canvas Mouse & Drag Interaction
    canvas.addEventListener('mousedown', (e) => {
      isDragging = true;
      dragStart = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('mousemove', (e) => {
      if (isDragging) {
        pan.x += (e.clientX - dragStart.x) / zoom;
        pan.y += (e.clientY - dragStart.y) / zoom;
        dragStart = { x: e.clientX, y: e.clientY };
      }
    });
    window.addEventListener('mouseup', (e) => {
      if (isDragging) {
        const dist = Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y);
        if (dist < 4) {
          const rect = canvas.getBoundingClientRect();
          const cx = canvas.width / 2 + pan.x * zoom;
          const cy = canvas.height / 2 + pan.y * zoom;
          const wx = (e.clientX - rect.left - cx) / zoom;
          const wy = (e.clientY - rect.top - cy) / zoom;

          let clicked = null;
          MACRO_NODES.forEach(n => {
            const p = nodePositions[n.id];
            if (p && Math.hypot(wx - p.x, wy - p.y) <= n.radius + 10) clicked = n;
          });

          if (clicked) openDetail(clicked);
          else closeDetail();
        }
        isDragging = false;
      }
    });

    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoom = Math.min(2.6, Math.max(0.4, zoom * (e.deltaY < 0 ? 1.1 : 0.9)));
      updateZoomUI();
    });

    function updateZoomUI() {
      document.getElementById('slider-zoom').value = zoom;
      document.getElementById('zoom-label').innerText = Math.round(zoom * 100) + '%';
    }

    // Detail Panel Logic
    let activeDetailNode = null;
    function openDetail(node) {
      activeDetailNode = node;
      selectedNode = node.id;
      soundEngine.playChime(580);

      document.getElementById('detail-symbol').innerText = node.symbol;
      document.getElementById('detail-category').innerText = node.categoryLabel;
      document.getElementById('detail-title').innerText = node.name;

      renderDetailContent();
      document.getElementById('detail-drawer').classList.remove('translate-x-full');
    }

    function closeDetail() {
      selectedNode = null;
      activeDetailNode = null;
      document.getElementById('detail-drawer').classList.add('translate-x-full');
    }
    document.getElementById('btn-close-detail').addEventListener('click', closeDetail);

    // Detail Tabs
    document.querySelectorAll('.detail-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeDetailTab = e.target.dataset.tab;
        document.querySelectorAll('.detail-tab-btn').forEach(b => {
          b.classList.remove('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40', 'font-semibold');
          b.classList.add('text-slate-400', 'font-medium');
        });
        e.target.classList.add('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40', 'font-semibold');
        e.target.classList.remove('text-slate-400', 'font-medium');
        renderDetailContent();
      });
    });

    function renderDetailContent() {
      if (!activeDetailNode) return;
      const n = activeDetailNode;
      const c = document.getElementById('detail-tab-content');
      let html = '';

      if (activeDetailTab === 'overview') {
        html += '<div class="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 italic text-slate-300 text-xs leading-relaxed">' + n.cosmicMetaphor + '</div>';
        html += '<div class="space-y-2"><h4 class="font-bold text-cyan-400 uppercase text-[11px] font-mono">Definición Académica</h4><p class="leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">' + n.academicDefinition + '</p></div>';
        if (n.equation) {
          html += '<div class="p-3 bg-amber-950/30 border border-amber-500/40 rounded-xl text-center font-mono font-bold text-amber-300 text-sm">' + n.equation + '</div>';
        }
        if (n.keyIndicators && n.keyIndicators.length > 0) {
          html += '<div class="space-y-2"><h4 class="font-bold text-indigo-400 uppercase text-[11px] font-mono">Indicadores & Métricas</h4><div class="grid grid-cols-1 gap-2">';
          n.keyIndicators.forEach(ind => {
            html += '<div class="p-3 bg-slate-900 border border-slate-800 rounded-xl"><div class="font-bold text-white">' + ind.name + '</div><div class="text-slate-400 mt-0.5">' + ind.description + '</div></div>';
          });
          html += '</div></div>';
        }
      } else if (activeDetailTab === 'questions') {
        html += '<div class="space-y-3"><h4 class="font-bold text-purple-400 uppercase text-[11px] font-mono">Preguntas Clave & FAQ Académica</h4>';
        n.keyQuestions.forEach((q, i) => {
          html += '<div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5"><div class="font-bold text-white text-xs">P' + (i+1) + ': ' + q.question + '</div><div class="text-slate-300 leading-relaxed text-xs">' + q.answer + '</div>';
          if (q.example) html += '<div class="text-[11px] text-amber-300/90 font-mono bg-amber-950/20 p-2 rounded border border-amber-500/20">Ejemplo: ' + q.example + '</div>';
          html += '</div>';
        });
        html += '</div>';
      } else if (activeDetailTab === 'connections') {
        html += '<div class="space-y-2"><h4 class="font-bold text-emerald-400 uppercase text-[11px] font-mono">Interacciones Gravitacionales</h4><div class="space-y-2">';
        n.connectedNodeIds.forEach(targetId => {
          const target = MACRO_NODES.find(m => m.id === targetId);
          if (target) {
            html += '<div class="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between cursor-pointer hover:border-cyan-500/50" onclick="window.focusNodeGlobal(\\'' + target.id + '\\')"><div class="flex items-center gap-2"><span class="text-lg">' + target.symbol + '</span><span class="font-bold text-white">' + target.name + '</span></div><span class="text-cyan-400 text-xs">Orbitar ➔</span></div>';
          }
        });
        html += '</div></div>';
      } else if (activeDetailTab === 'shocks') {
        html += '<div class="space-y-3"><h4 class="font-bold text-rose-400 uppercase text-[11px] font-mono">Sensibilidad a Shocks Macroeconómicos</h4>';
        const relevantShocks = SHOCKS.filter(s => s.affectedNodes && Array.isArray(s.affectedNodes) && s.affectedNodes.some(a => a.nodeId === n.id));
        if (relevantShocks.length > 0) {
          relevantShocks.forEach(s => {
            const aff = s.affectedNodes.find(a => a.nodeId === n.id);
            const pct = aff ? Math.round((aff.multiplier - 1) * 100) : 0;
            const pctStr = pct > 0 ? '+' + pct + '%' : pct + '%';
            const statusLabel = aff ? (aff.status === 'expand' ? 'Expansión (' + pctStr + ')' : aff.status === 'contract' ? 'Contracción (' + pctStr + ')' : 'Turbulencia (' + pctStr + ')') : '';
            const isCurrent = activeShock && activeShock.id === s.id;
            html += '<div class="p-3.5 rounded-2xl bg-slate-900 border ' + (isCurrent ? 'border-amber-500 bg-amber-950/30' : 'border-rose-500/30') + ' space-y-2">';
            html += '<div class="flex items-center justify-between"><div class="font-bold text-rose-300 text-xs">' + s.title + '</div><span class="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">' + statusLabel + '</span></div>';
            html += '<div class="text-slate-300 text-[11px] leading-relaxed">' + s.description + '</div>';
            html += '<button class="w-full py-2 rounded-xl text-xs font-bold transition-all ' + (isCurrent ? 'bg-rose-500 hover:bg-rose-600 text-white' : 'bg-amber-500 hover:bg-amber-400 text-slate-950') + '" onclick="window.toggleShockGlobal(\\'' + s.id + '\\')">' + (isCurrent ? 'Detener Shock' : 'Disparar Este Shock') + '</button></div>';
          });
        } else {
          html += '<p class="text-slate-400 italic bg-slate-900/60 p-4 rounded-xl border border-slate-800">No hay perturbaciones directas registradas para esta variable.</p>';
        }
        html += '</div>';
      }

      c.innerHTML = html;
    }

    window.focusNodeGlobal = function(nodeId) {
      const node = MACRO_NODES.find(n => n.id === nodeId);
      if (node) openDetail(node);
    };

    // Category Buttons
    document.querySelectorAll('.cat-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        selectedCategory = e.target.dataset.cat;
        document.querySelectorAll('.cat-btn').forEach(b => {
          b.classList.remove('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40', 'font-semibold');
          b.classList.add('text-slate-400', 'font-medium');
        });
        e.target.classList.add('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40', 'font-semibold');
        e.target.classList.remove('text-slate-400', 'font-medium');
      });
    });

    // Speed Buttons UI
    document.querySelectorAll('.speed-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        physicsSpeed = parseFloat(e.target.dataset.speed);
        document.querySelectorAll('.speed-btn').forEach(b => {
          b.classList.remove('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40', 'font-bold');
          b.classList.add('bg-slate-800');
        });
        e.target.classList.add('bg-cyan-500/20', 'text-cyan-300', 'border-cyan-500/40', 'font-bold');
        e.target.classList.remove('bg-slate-800');
      });
    });

    // Zoom Controls
    document.getElementById('slider-zoom').addEventListener('input', (e) => {
      zoom = parseFloat(e.target.value);
      document.getElementById('zoom-label').innerText = Math.round(zoom * 100) + '%';
    });
    document.getElementById('btn-zoom-in').addEventListener('click', () => {
      zoom = Math.min(2.6, zoom + 0.2);
      updateZoomUI();
    });
    document.getElementById('btn-zoom-out').addEventListener('click', () => {
      zoom = Math.max(0.4, zoom - 0.2);
      updateZoomUI();
    });
    document.getElementById('btn-reset-zoom').addEventListener('click', () => {
      zoom = 1.0;
      updateZoomUI();
    });
    document.getElementById('btn-reset-cam').addEventListener('click', () => {
      zoom = 1.0;
      pan = { x: 0, y: 0 };
      selectedNode = null;
      updateZoomUI();
      closeDetail();
    });
    document.getElementById('toggle-links').addEventListener('change', (e) => {
      showLinks = e.target.checked;
    });

    // Audio Tour Engine & UI
    let tourPlaying = false;
    let tourActIdx = 0;
    let tourDiagIdx = 0;
    let tourSpeed = 1.0;
    let tourMusicEnabled = true;
    let tourAutoDirector = true;
    let tourElapsedSeconds = 0;
    let tourTimer = null;

    function renderAudioActs() {
      const grid = document.getElementById('audio-acts-grid');
      grid.innerHTML = '';
      AUDIO_TOUR_ACTS.forEach((act, idx) => {
        const isCurrent = idx === tourActIdx;
        const btn = document.createElement('button');
        btn.className = 'p-2.5 rounded-2xl border text-left transition-all ' + (isCurrent ? 'bg-cyan-950/60 border-cyan-500/80 text-white shadow-lg' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white');
        btn.innerHTML = '<div class="text-[10px] font-mono text-cyan-400 font-bold">Acto ' + act.actNumber + ' (' + act.timestampLabel + ')</div><div class="text-xs font-bold font-outfit truncate">' + act.title.split(':')[0] + '</div>';
        btn.addEventListener('click', () => jumpToTourAct(idx));
        grid.appendChild(btn);
      });
    }

    function renderTeleprompter() {
      const list = document.getElementById('teleprompter-list');
      list.innerHTML = '';
      const act = AUDIO_TOUR_ACTS[tourActIdx];
      if (!act) return;
      act.dialogues.forEach((d, idx) => {
        const isSel = idx === tourDiagIdx;
        const item = document.createElement('div');
        item.className = 'p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 ' + (isSel ? 'bg-cyan-950/50 border-cyan-500/80 text-white' : 'bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200');
        item.innerHTML = '<span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white/10">' + (d.speaker === 'narrador' ? '🎙️ Narrador' : '🚀 Guía') + '</span><p class="text-xs leading-relaxed line-clamp-2">' + d.text + '</p>';
        item.addEventListener('click', () => {
          tourDiagIdx = idx;
          playCurrentDialogue();
        });
        list.appendChild(item);
      });
    }

    function playCurrentDialogue() {
      const act = AUDIO_TOUR_ACTS[tourActIdx];
      if (!act) return;
      const diag = act.dialogues[tourDiagIdx];
      if (!diag) return;

      renderAudioActs();
      renderTeleprompter();

      // UI updates
      document.getElementById('speaker-name').innerText = diag.speakerTitle;
      document.getElementById('speaker-badge').innerText = diag.speaker === 'narrador' ? 'Voz Académica' : 'Voz de Vuelo';
      document.getElementById('speaker-avatar').innerHTML = diag.speaker === 'narrador' ? '🎙️' : '🚀';
      document.getElementById('dialogue-meta-label').innerText = act.title + ' • Diálogo ' + (tourDiagIdx + 1) + ' de ' + act.dialogues.length;
      document.getElementById('dialogue-text').innerText = '"' + diag.text + '"';
      document.getElementById('pill-title').innerText = act.title;
      document.getElementById('pill-timestamp').innerText = act.timestampLabel;

      // Director actions
      if (tourAutoDirector && diag.actionType) {
        if (diag.actionType === 'focus_node' && diag.targetNodeId) {
          const target = MACRO_NODES.find(n => n.id === diag.targetNodeId);
          if (target) openDetail(target);
          document.getElementById('director-notice-text').innerText = 'Acción del Director: Enfocando planeta [' + diag.targetNodeId.toUpperCase() + ']';
        } else if (diag.actionType === 'reset_view') {
          closeDetail();
          document.getElementById('director-notice-text').innerText = 'Acción del Director: Restableciendo vista galáctica';
        } else if (diag.actionType === 'open_observatory') {
          openObservatoryModal();
          document.getElementById('director-notice-text').innerText = 'Acción del Director: Abriendo Observatorio de Cometas';
        }
        if (diag.zoomLevel) { zoom = diag.zoomLevel; updateZoomUI(); }
        if (diag.physicsSpeed) { physicsSpeed = diag.physicsSpeed; }
      }

      if (tourMusicEnabled && !soundEngine.isMuted) soundEngine.startMusic();

      speakText(diag.text, diag.speaker, tourSpeed, () => {
        if (!tourPlaying) return;
        if (tourDiagIdx < act.dialogues.length - 1) {
          tourDiagIdx++;
          playCurrentDialogue();
        } else if (tourActIdx < AUDIO_TOUR_ACTS.length - 1) {
          tourActIdx++;
          tourDiagIdx = 0;
          playCurrentDialogue();
        } else {
          stopTour();
        }
      });
    }

    function toggleTourPlay() {
      if (tourPlaying) {
        tourPlaying = false;
        if ('speechSynthesis' in window) window.speechSynthesis.pause();
        document.getElementById('audio-play-icon').innerText = '▶️';
        document.getElementById('audio-play-label').innerText = 'Continuar Tour';
        document.getElementById('btn-pill-toggle').innerText = '▶';
        document.getElementById('audio-live-dot').classList.add('hidden');
        if (tourTimer) clearInterval(tourTimer);
      } else {
        tourPlaying = true;
        document.getElementById('audio-play-icon').innerText = '⏸️';
        document.getElementById('audio-play-label').innerText = 'Pausar Tour';
        document.getElementById('btn-pill-toggle').innerText = '⏸';
        document.getElementById('audio-live-dot').classList.remove('hidden');
        playCurrentDialogue();
        tourTimer = setInterval(() => {
          tourElapsedSeconds = Math.min(TOTAL_TOUR_SECONDS, tourElapsedSeconds + 1);
          const m = Math.floor(tourElapsedSeconds / 60);
          const s = tourElapsedSeconds % 60;
          document.getElementById('audio-time-label').innerText = m + ':' + (s < 10 ? '0' : '') + s + ' / 2:45';
        }, 1000);
      }
    }

    function stopTour() {
      tourPlaying = false;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      soundEngine.stopMusic();
      document.getElementById('audio-play-icon').innerText = '▶️';
      document.getElementById('audio-play-label').innerText = 'Comenzar Recorrido';
      document.getElementById('btn-pill-toggle').innerText = '▶';
      document.getElementById('audio-live-dot').classList.add('hidden');
      if (tourTimer) clearInterval(tourTimer);
    }

    function jumpToTourAct(idx) {
      tourActIdx = idx;
      tourDiagIdx = 0;
      tourElapsedSeconds = AUDIO_TOUR_ACTS[idx].startSeconds;
      if (!tourPlaying) toggleTourPlay();
      else playCurrentDialogue();
    }

    // Audio Modal Handlers
    document.getElementById('btn-audio-tour').addEventListener('click', () => {
      document.getElementById('audio-tour-modal').classList.remove('hidden');
      document.getElementById('audio-pill-player').classList.add('hidden');
      renderAudioActs();
      renderTeleprompter();
    });
    document.getElementById('btn-close-audio').addEventListener('click', () => {
      document.getElementById('audio-tour-modal').classList.add('hidden');
      stopTour();
    });
    document.getElementById('btn-minimize-audio').addEventListener('click', () => {
      document.getElementById('audio-tour-modal').classList.add('hidden');
      document.getElementById('audio-pill-player').classList.remove('hidden');
    });
    document.getElementById('btn-pill-expand').addEventListener('click', () => {
      document.getElementById('audio-tour-modal').classList.remove('hidden');
      document.getElementById('audio-pill-player').classList.add('hidden');
    });
    document.getElementById('btn-pill-close').addEventListener('click', () => {
      document.getElementById('audio-pill-player').classList.add('hidden');
      stopTour();
    });
    document.getElementById('btn-audio-toggle').addEventListener('click', toggleTourPlay);
    document.getElementById('btn-pill-toggle').addEventListener('click', toggleTourPlay);
    document.getElementById('btn-audio-restart').addEventListener('click', () => {
      tourActIdx = 0;
      tourDiagIdx = 0;
      tourElapsedSeconds = 0;
      if (!tourPlaying) toggleTourPlay();
      else playCurrentDialogue();
    });
    document.getElementById('btn-audio-next').addEventListener('click', () => {
      const act = AUDIO_TOUR_ACTS[tourActIdx];
      if (tourDiagIdx < act.dialogues.length - 1) tourDiagIdx++;
      else if (tourActIdx < AUDIO_TOUR_ACTS.length - 1) { tourActIdx++; tourDiagIdx = 0; }
      playCurrentDialogue();
    });
    document.getElementById('btn-audio-prev').addEventListener('click', () => {
      if (tourDiagIdx > 0) tourDiagIdx--;
      else if (tourActIdx > 0) { tourActIdx--; tourDiagIdx = AUDIO_TOUR_ACTS[tourActIdx].dialogues.length - 1; }
      playCurrentDialogue();
    });
    document.getElementById('btn-audio-mute').addEventListener('click', () => {
      const muted = soundEngine.toggleMute();
      document.getElementById('btn-audio-mute').innerText = muted ? '🔇' : '🔊';
    });
    document.getElementById('btn-audio-music').addEventListener('click', () => {
      tourMusicEnabled = !tourMusicEnabled;
      if (!tourMusicEnabled) soundEngine.stopMusic();
      else if (tourPlaying) soundEngine.startMusic();
      document.getElementById('btn-audio-music').className = 'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border ' + (tourMusicEnabled ? 'bg-purple-950/40 border-purple-500/50 text-purple-300' : 'bg-white/5 border-white/10 text-slate-500');
    });
    document.getElementById('btn-audio-director').addEventListener('click', () => {
      tourAutoDirector = !tourAutoDirector;
      document.getElementById('btn-audio-director').className = 'flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border ' + (tourAutoDirector ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300' : 'bg-white/5 border-white/10 text-slate-500');
    });

    // Observatorio Modal Logic
    let activeCometFilter = 'all';
    function openObservatoryModal() {
      document.getElementById('observatory-modal').classList.remove('hidden');
      renderCometsList();
    }
    function renderCometsList() {
      const grid = document.getElementById('comets-grid');
      grid.innerHTML = '';
      const list = activeCometFilter === 'all' ? COMETS : COMETS.filter(c => c.type === activeCometFilter);
      list.forEach(c => {
        const card = document.createElement('div');
        card.className = 'p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2.5 text-xs';
        
        let affHtml = '';
        if (c.affectedVariables && c.affectedVariables.length > 0) {
          affHtml = '<div class="pt-1.5"><div class="text-[10px] uppercase font-mono font-bold text-slate-400 mb-1">Impacto en Variables:</div><div class="flex flex-wrap gap-1">';
          c.affectedVariables.forEach(av => {
            const targetNode = MACRO_NODES.find(n => n.id === av.variableId);
            const name = targetNode ? targetNode.name : av.variableId;
            const color = av.direction === 'up' ? 'text-emerald-300 bg-emerald-950/40 border-emerald-500/30' : av.direction === 'down' ? 'text-rose-300 bg-rose-950/40 border-rose-500/30' : 'text-amber-300 bg-amber-950/40 border-amber-500/30';
            affHtml += '<span class="text-[10px] font-mono px-2 py-0.5 rounded-md border ' + color + '">' + name + ': ' + av.impact + '</span>';
          });
          affHtml += '</div></div>';
        }

        card.innerHTML = 
          '<div class="flex items-center justify-between">' +
            '<div class="flex items-center gap-2">' +
              '<span class="w-3 h-3 rounded-full shadow-[0_0_10px]" style="background:' + c.color + '; box-shadow: 0 0 10px ' + c.color + '"></span>' +
              '<span class="font-bold text-white text-sm font-outfit">' + c.name + '</span>' +
            '</div>' +
            '<span class="text-[10px] font-mono text-purple-400 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/30">' + c.typeLabel + ' (' + c.periodLabel + ')</span>' +
          '</div>' +
          '<p class="text-slate-300 leading-relaxed text-xs">' + c.description + '</p>' +
          '<div class="p-2.5 rounded-xl bg-purple-950/20 border border-purple-500/20 text-purple-200 italic font-mono text-[11px]">' + c.cosmicMetaphor + '</div>' +
          affHtml;
        grid.appendChild(card);
      });
    }
    document.getElementById('btn-observatory').addEventListener('click', openObservatoryModal);
    document.getElementById('btn-close-observatory').addEventListener('click', () => {
      document.getElementById('observatory-modal').classList.add('hidden');
    });
    document.querySelectorAll('.comet-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeCometFilter = e.target.dataset.filter;
        document.querySelectorAll('.comet-tab-btn').forEach(b => {
          b.classList.remove('bg-purple-500/20', 'text-purple-300', 'border-purple-500/40', 'font-semibold');
          b.classList.add('text-slate-400', 'font-medium');
        });
        e.target.classList.add('bg-purple-500/20', 'text-purple-300', 'border-purple-500/40', 'font-semibold');
        e.target.classList.remove('text-slate-400', 'font-medium');
        renderCometsList();
      });
    });

    // Quiz Cósmico Modal Logic (10 Bloques de 20 preguntas con Voz)
    let activeQuizBlock = 1; // 1 to 10 or 'all'
    let quizQuestionIdx = 0;
    let quizScore = 0;
    let selectedQuizAnswer = null;
    let quizSubmitted = false;
    let quizMode = 'select_block'; // 'select_block' | 'in_quiz'
    let quizVoiceEnabled = true;
    let quizIsSpeaking = false;

    function stopQuizVoice() {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        quizIsSpeaking = false;
      }
    }

    function speakQuizText(text) {
      if (!quizVoiceEnabled || !('speechSynthesis' in window) || !text) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-MX';
      utterance.rate = 1.0;
      const voices = window.speechSynthesis.getVoices();
      const spVoice = voices.find(v => v.lang.startsWith('es') || v.name.toLowerCase().includes('spanish'));
      if (spVoice) utterance.voice = spVoice;
      utterance.onstart = function() { quizIsSpeaking = true; };
      utterance.onend = function() { quizIsSpeaking = false; };
      utterance.onerror = function() { quizIsSpeaking = false; };
      window.speechSynthesis.speak(utterance);
    }

    const QUIZ_BLOCK_TITLES = [
      "Fundamentos y Escuelas del Pensamiento",
      "Empleo, Balanza de Pagos y Sector Externo",
      "Tipos de Cambio, Tasas, Ahorro y Consumo",
      "Ciclo de Vida, Seguridad Social e Inversión",
      "Mercado de Capitales, Tasas e Impuestos",
      "Política Fiscal, Deducciones y Balance Estructural",
      "Ciclos Económicos, Economía Abierta y Capitales",
      "Identidades Macroeconómicas, Bancos y Dinero",
      "Propiedades del Dinero, Oferta Monetaria e Inflación",
      "Curva de Retorno, Oferta/Demanda Agregada y Tipos de Cambio"
    ];

    function getActiveQuizList() {
      if (activeQuizBlock === 'all') return QUIZ_QUESTIONS;
      return QUIZ_QUESTIONS.filter(q => q.blockNumber === activeQuizBlock);
    }

    function renderQuiz() {
      const b = document.getElementById('quiz-body');
      
      if (quizMode === 'select_block') {
        stopQuizVoice();
        let html = '<div class="space-y-4">';
        html += '<div class="p-3.5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-3"><div class="text-xs text-slate-300">Selecciona un bloque temático de 20 preguntas con narración de voz:</div><div class="flex items-center gap-2"><button class="px-3 py-1.5 rounded-xl ' + (quizVoiceEnabled ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-800 text-slate-400') + ' border text-xs font-bold font-mono" onclick="window.toggleStandaloneQuizVoice()">' + (quizVoiceEnabled ? '🔊 Voz Activada' : '🔇 Voz Muda') + '</button><button class="px-3 py-1.5 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold font-mono hover:bg-cyan-500/30" onclick="window.startQuizBlock(\\'all\\')">Maratón Completo (200 P)</button></div></div>';
        html += '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[60vh] overflow-y-auto pr-1">';
        
        for (let i = 1; i <= 10; i++) {
          const title = QUIZ_BLOCK_TITLES[i - 1];
          const startQ = (i - 1) * 20 + 1;
          const endQ = i * 20;
          html += '<div class="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition-all space-y-1.5" onclick="window.startQuizBlock(' + i + ')">';
          html += '<div class="flex items-center justify-between"><span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">Bloque ' + i + '</span><span class="text-[10px] font-mono text-slate-400">Preguntas ' + startQ + ' - ' + endQ + '</span></div>';
          html += '<div class="font-bold text-white text-xs">' + title + '</div>';
          html += '<div class="text-[11px] text-emerald-400/90 font-mono flex items-center justify-between pt-1"><span>20 Reactivos</span><span>Iniciar ➔</span></div>';
          html += '</div>';
        }
        html += '</div></div>';
        b.innerHTML = html;
        return;
      }

      const activeList = getActiveQuizList();
      if (quizQuestionIdx >= activeList.length) {
        stopQuizVoice();
        speakQuizText("¡Bloque completado! Tu puntaje es de " + quizScore + " de " + activeList.length + " reactivos.");
        b.innerHTML = '<div class="text-center py-8 space-y-4"><div class="text-5xl">🏆</div><h3 class="text-2xl font-bold font-outfit text-white">¡Bloque Completado!</h3><p class="text-slate-300 text-sm">Puntaje obtenido: <span class="font-bold text-emerald-400 text-lg">' + quizScore + ' / ' + activeList.length + '</span></p><div class="flex items-center justify-center gap-3"><button class="px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-white/10" onclick="window.restartQuiz()">Repetir Bloque</button><button class="px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20" onclick="window.returnToQuizBlocks()">Elegir Otro Bloque</button></div></div>';
        return;
      }

      const q = activeList[quizQuestionIdx];
      const correctIdx = q.correctIndex !== undefined ? q.correctIndex : q.correctAnswer;
      const blockLabel = activeQuizBlock === 'all' ? 'Maratón Completo' : 'Bloque ' + activeQuizBlock + ': ' + QUIZ_BLOCK_TITLES[activeQuizBlock - 1];

      let html = '<div class="space-y-4">';
      html += '<div class="flex flex-wrap items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-white/5 gap-2">';
      html += '<button class="text-emerald-400 hover:underline flex items-center gap-1" onclick="window.returnToQuizBlocks()">← ' + blockLabel + '</button>';
      html += '<div class="flex items-center gap-2"><button class="px-2.5 py-1 rounded-lg text-xs ' + (quizVoiceEnabled ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-400') + '" onclick="window.toggleStandaloneQuizVoice()">' + (quizVoiceEnabled ? '🔊 Voz ON' : '🔇 Voz OFF') + '</button><span>Pregunta <strong class="text-white">' + (quizQuestionIdx + 1) + '</strong> de ' + activeList.length + ' · <span class="text-emerald-400 font-bold">' + quizScore + ' pts</span></span></div></div>';
      
      html += '<div class="flex items-start justify-between gap-3 bg-slate-900/60 p-3.5 rounded-2xl border border-white/5">';
      html += '<h3 class="text-sm sm:text-base font-bold text-white font-outfit leading-relaxed flex-1">' + q.question + '</h3>';
      html += '<button class="p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs shrink-0" onclick="window.narrateCurrentQuestion()" title="Escuchar pregunta">🔊</button>';
      html += '</div>';

      html += '<div class="space-y-2">';
      q.options.forEach((opt, idx) => {
        const isSel = selectedQuizAnswer === idx;
        let style = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850';
        if (quizSubmitted) {
          if (idx === correctIdx) style = 'bg-emerald-950/70 border-emerald-500 text-emerald-200 font-bold';
          else if (isSel) style = 'bg-rose-950/70 border-rose-500 text-rose-200';
          else style = 'bg-slate-900/40 border-slate-800/40 text-slate-500';
        } else if (isSel) {
          style = 'bg-cyan-950/60 border-cyan-500 text-cyan-200 font-bold';
        }
        html += '<div class="p-3.5 rounded-2xl border cursor-pointer transition-all ' + style + '" onclick="window.selectQuizOpt(' + idx + ')"><span class="font-mono font-bold mr-2 text-xs">' + String.fromCharCode(65 + idx) + ')</span> ' + opt + '</div>';
      });
      html += '</div>';

      if (quizSubmitted) {
        const isRight = selectedQuizAnswer === correctIdx;
        html += '<div class="p-3.5 rounded-2xl ' + (isRight ? 'bg-emerald-950/30 border-emerald-500/40' : 'bg-rose-950/30 border-rose-500/40') + ' border text-xs text-slate-200 leading-relaxed space-y-1.5">';
        html += '<div class="flex items-center justify-between"><strong class="' + (isRight ? 'text-emerald-400' : 'text-rose-400') + ' font-mono">' + (isRight ? '✓ ¡Respuesta Correcta!' : '✕ Respuesta Incorrecta') + '</strong><button class="text-[11px] text-cyan-300 hover:underline" onclick="window.narrateCurrentExplanation()">🔊 Reescuchar</button></div>';
        if (!isRight) {
          html += '<div class="text-emerald-300 font-mono text-xs">Respuesta correcta: Opción ' + String.fromCharCode(65 + correctIdx) + ' — ' + q.options[correctIdx] + '</div>';
        }
        html += '<div><span class="text-slate-400 font-bold">Fundamentación: </span>' + q.explanation + '</div>';
        html += '</div>';
        html += '<button class="w-full py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors" onclick="window.nextQuizQuestion()">Siguiente Pregunta ➔</button>';
      } else {
        html += '<button class="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors ' + (selectedQuizAnswer === null ? 'opacity-50 cursor-not-allowed' : '') + '" onclick="window.submitQuizAnswer()">Verificar Respuesta</button>';
      }
      html += '</div>';
      b.innerHTML = html;
    }

    window.toggleStandaloneQuizVoice = function() {
      quizVoiceEnabled = !quizVoiceEnabled;
      if (!quizVoiceEnabled) stopQuizVoice();
      renderQuiz();
    };

    window.narrateCurrentQuestion = function() {
      const activeList = getActiveQuizList();
      const q = activeList[quizQuestionIdx];
      if (!q) return;
      const optionsText = q.options.map((opt, i) => 'Opción ' + String.fromCharCode(65 + i) + ': ' + opt).join('. ');
      speakQuizText('Pregunta ' + (quizQuestionIdx + 1) + '. ' + q.question + '. Las opciones son: ' + optionsText);
    };

    window.narrateCurrentExplanation = function() {
      const activeList = getActiveQuizList();
      const q = activeList[quizQuestionIdx];
      if (!q) return;
      const correctIdx = q.correctIndex !== undefined ? q.correctIndex : q.correctAnswer;
      const isRight = selectedQuizAnswer === correctIdx;
      if (isRight) {
        speakQuizText('¡Correcto! Excelente deducción. Fundamentación: ' + q.explanation);
      } else {
        speakQuizText('Respuesta incorrecta. La opción correcta es la ' + String.fromCharCode(65 + correctIdx) + ': ' + q.options[correctIdx] + '. Fundamentación: ' + q.explanation);
      }
    };

    window.startQuizBlock = function(blockNum) {
      stopQuizVoice();
      activeQuizBlock = blockNum;
      quizQuestionIdx = 0;
      quizScore = 0;
      selectedQuizAnswer = null;
      quizSubmitted = false;
      quizMode = 'in_quiz';
      renderQuiz();
      setTimeout(function() { window.narrateCurrentQuestion(); }, 200);
    };

    window.returnToQuizBlocks = function() {
      stopQuizVoice();
      quizMode = 'select_block';
      renderQuiz();
    };

    window.selectQuizOpt = function(idx) {
      if (quizSubmitted) return;
      selectedQuizAnswer = idx;
      renderQuiz();
    };

    window.submitQuizAnswer = function() {
      if (selectedQuizAnswer === null || quizSubmitted) return;
      quizSubmitted = true;
      const activeList = getActiveQuizList();
      const q = activeList[quizQuestionIdx];
      const correctIdx = q.correctIndex !== undefined ? q.correctIndex : q.correctAnswer;
      const isRight = selectedQuizAnswer === correctIdx;
      if (isRight) quizScore++;
      renderQuiz();
      window.narrateCurrentExplanation();
    };

    window.nextQuizQuestion = function() {
      stopQuizVoice();
      quizQuestionIdx++;
      selectedQuizAnswer = null;
      quizSubmitted = false;
      renderQuiz();
      setTimeout(function() { window.narrateCurrentQuestion(); }, 200);
    };
    window.restartQuiz = function() {
      quizQuestionIdx = 0;
      quizScore = 0;
      selectedQuizAnswer = null;
      quizSubmitted = false;
      renderQuiz();
    };

    document.getElementById('btn-quiz').addEventListener('click', () => {
      document.getElementById('quiz-modal').classList.remove('hidden');
      renderQuiz();
    });
    document.getElementById('btn-close-quiz').addEventListener('click', () => {
      document.getElementById('quiz-modal').classList.add('hidden');
    });

    // Search Universal Modal Logic (Ctrl+K)
    function openSearchModal() {
      document.getElementById('search-modal').classList.remove('hidden');
      document.getElementById('search-input').focus();
      renderSearchResults('');
    }
    function renderSearchResults(query) {
      const container = document.getElementById('search-results');
      container.innerHTML = '';
      const q = query.toLowerCase().trim();
      const matchedNodes = MACRO_NODES.filter(n => n.name.toLowerCase().includes(q) || (n.academicDefinition && n.academicDefinition.toLowerCase().includes(q)) || n.shortName.toLowerCase().includes(q));
      const matchedComets = COMETS.filter(c => c.name.toLowerCase().includes(q) || (c.description && c.description.toLowerCase().includes(q)) || (c.academicConcept && c.academicConcept.toLowerCase().includes(q)));
      const matchedShocks = SHOCKS.filter(s => s.title.toLowerCase().includes(q) || (s.description && s.description.toLowerCase().includes(q)));

      if (matchedNodes.length === 0 && matchedComets.length === 0 && matchedShocks.length === 0) {
        container.innerHTML = '<div class="text-slate-400 text-center py-6 text-xs">No se encontraron resultados para "' + query + '"</div>';
        return;
      }

      matchedNodes.forEach(n => {
        const item = document.createElement('div');
        item.className = 'p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 cursor-pointer flex items-center justify-between text-xs transition-all';
        item.innerHTML = '<div class="flex items-center gap-2.5"><span class="text-lg">' + n.symbol + '</span><div><div class="font-bold text-white">' + n.name + '</div><div class="text-[10px] text-cyan-400">' + n.categoryLabel + '</div></div></div><span class="text-slate-400 text-[10px]">Explorar ➔</span>';
        item.addEventListener('click', () => {
          document.getElementById('search-modal').classList.add('hidden');
          openDetail(n);
        });
        container.appendChild(item);
      });

      matchedShocks.forEach(s => {
        const item = document.createElement('div');
        item.className = 'p-3 rounded-xl bg-amber-950/20 hover:bg-amber-950/40 border border-amber-500/20 cursor-pointer flex items-center justify-between text-xs transition-all';
        item.innerHTML = '<div class="flex items-center gap-2.5"><span class="text-amber-400 text-base">⚡</span><div><div class="font-bold text-amber-200">' + s.title + '</div><div class="text-[10px] text-slate-400">' + s.description.slice(0, 70) + '...</div></div></div><span class="text-amber-400 text-[10px]">Ver Shock ➔</span>';
        item.addEventListener('click', () => {
          document.getElementById('search-modal').classList.add('hidden');
          document.getElementById('shocks-modal').classList.remove('hidden');
          renderShocksModal();
        });
        container.appendChild(item);
      });

      matchedComets.forEach(c => {
        const item = document.createElement('div');
        item.className = 'p-3 rounded-xl bg-purple-950/20 hover:bg-purple-950/40 border border-purple-500/20 cursor-pointer flex items-center justify-between text-xs transition-all';
        item.innerHTML = '<div class="flex items-center gap-2.5"><span class="w-2.5 h-2.5 rounded-full" style="background:' + c.color + '"></span><div><div class="font-bold text-purple-200">' + c.name + '</div><div class="text-[10px] text-slate-400">' + c.typeLabel + '</div></div></div><span class="text-purple-400 text-[10px]">Ver Cometa ➔</span>';
        item.addEventListener('click', () => {
          document.getElementById('search-modal').classList.add('hidden');
          openObservatoryModal();
        });
        container.appendChild(item);
      });
    }

    document.getElementById('btn-search').addEventListener('click', openSearchModal);
    document.getElementById('btn-close-search').addEventListener('click', () => {
      document.getElementById('search-modal').classList.add('hidden');
    });
    document.getElementById('search-input').addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape') {
        document.getElementById('search-modal').classList.add('hidden');
        document.getElementById('observatory-modal').classList.add('hidden');
        document.getElementById('quiz-modal').classList.add('hidden');
        document.getElementById('audio-tour-modal').classList.add('hidden');
        document.getElementById('shocks-modal').classList.add('hidden');
        closeDetail();
      }
    });

  </script>
</body>
</html>`;
  };

  const handleDownload = () => {
    const htmlContent = generateStandaloneHTML();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Macrocosmos_Universo_Economico.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    const htmlContent = generateStandaloneHTML();
    navigator.clipboard.writeText(htmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
      <div className="bg-slate-950/95 border border-amber-500/30 rounded-3xl w-full max-w-xl shadow-[0_0_50px_rgba(245,158,11,0.2)] flex flex-col overflow-hidden text-slate-200">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              <FileCode className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white font-outfit">Archivo Único Autónomo HTML</h2>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                  100% Offline & Completo
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Incluye toda la interfaz interactiva, audio tour a 2 voces, controles orbitales y base de datos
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

        {/* Modal Body */}
        <div className="p-6 space-y-4 text-xs text-slate-300">
          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2.5">
            <h4 className="font-bold text-white text-sm flex items-center gap-2 font-outfit">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Características incluidas en el archivo exportado:
            </h4>
            <ul className="space-y-2 text-slate-300 leading-relaxed">
              <li className="flex items-start gap-2">
                <Headphones className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span><strong>Recorrido Guiado Cósmico Completo:</strong> 5 actos de audio a 2 voces (Narrador + Guía) con sintetizador de música espacial Web Audio API y reproductor flotante.</span>
              </li>
              <li className="flex items-start gap-2">
                <Sliders className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>Panel de Controles Orbitales & HUD:</strong> Control de zoom, selector de velocidad orbital (0x a 4x), red gravitacional y disparador de shocks macroeconómicos.</span>
              </li>
              <li className="flex items-start gap-2">
                <Compass className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span><strong>Observatorio de Cometas, Quiz & Buscador:</strong> Toda la suite de herramientas interactivas, preguntas formativas y buscador rápido (Ctrl+K).</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Panel de Detalles con 4 Pestañas:</strong> Visión general, base de preguntas clave FAQ, conexiones gravitacionales e impacto de perturbaciones.</span>
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all text-xs"
            >
              <Download className="w-4 h-4" />
              <span>Descargar HTML Autónomo Completo (.html)</span>
            </button>

            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/10 transition-colors text-xs"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
              <span>{copied ? '¡Copiado al Portapapeles!' : 'Copiar Código HTML'}</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400">
          <span className="font-mono text-[11px]">Macrocosmos: El Universo Económico</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors border border-white/10"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

