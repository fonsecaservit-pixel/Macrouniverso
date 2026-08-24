import React, { useState, useEffect, useCallback } from 'react';
import { 
  MACRO_NODES, 
  MACRO_LINKS, 
  COMETS, 
  SHOCK_EVENTS, 
  QUIZ_QUESTIONS 
} from './data/macroDatabase';
import { CelestialNode, Comet, ShockEvent } from './types/macrocosmos';
import { CosmicCanvas } from './components/CosmicCanvas';
import { HUDControls } from './components/HUDControls';
import { DetailPanel } from './components/DetailPanel';
import { ObservatoryModal } from './components/ObservatoryModal';
import { CosmicQuiz } from './components/CosmicQuiz';
import { ShockModal } from './components/ShockModal';
import { SearchModal } from './components/SearchModal';
import { StandaloneExporter } from './components/StandaloneExporter';
import { AudioTourPlayer } from './components/AudioTourPlayer';

export default function App() {
  // Canvas View State
  const [zoom, setZoom] = useState<number>(1.0);
  const [physicsSpeed, setPhysicsSpeed] = useState<number>(1.0);
  const [showLinks, setShowLinks] = useState<boolean>(true);
  const [showFlowParticles, setShowFlowParticles] = useState<boolean>(true);
  const [showOrbits, setShowOrbits] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Selected Entities
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedCometId, setSelectedCometId] = useState<string | null>(null);

  // Active Shock simulation
  const [activeShock, setActiveShock] = useState<ShockEvent | null>(null);

  // Modals & Drawers
  const [isAudioTourOpen, setIsAudioTourOpen] = useState<boolean>(false);
  const [isObservatoryOpen, setIsObservatoryOpen] = useState<boolean>(false);
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isShockModalOpen, setIsShockModalOpen] = useState<boolean>(false);
  const [isExporterOpen, setIsExporterOpen] = useState<boolean>(false);

  // Get selected Node & Comet objects
  const selectedNode = MACRO_NODES.find((n) => n.id === selectedNodeId) || null;

  // Handlers
  const handleSelectNode = useCallback((nodeId: string | null) => {
    setSelectedNodeId(nodeId);
    if (nodeId) {
      setSelectedCometId(null);
    }
  }, []);

  const handleSelectComet = useCallback((cometId: string | null) => {
    setSelectedCometId(cometId);
    if (cometId) {
      setSelectedNodeId(null);
      setIsObservatoryOpen(true);
    }
  }, []);

  const handleResetView = useCallback(() => {
    setZoom(1.0);
    setSelectedNodeId(null);
    setSelectedCometId(null);
  }, []);

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (isAudioTourOpen) setIsAudioTourOpen(false);
        else if (isSearchOpen) setIsSearchOpen(false);
        else if (isQuizOpen) setIsQuizOpen(false);
        else if (isObservatoryOpen) setIsObservatoryOpen(false);
        else if (isShockModalOpen) setIsShockModalOpen(false);
        else if (isExporterOpen) setIsExporterOpen(false);
        else if (selectedNodeId) setSelectedNodeId(null);
        else if (selectedCometId) setSelectedCometId(null);
      } else if (e.key === ' ' && !['input', 'textarea'].includes((e.target as HTMLElement)?.tagName?.toLowerCase())) {
        e.preventDefault();
        setPhysicsSpeed((prev) => (prev === 0 ? 1 : 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isAudioTourOpen,
    isSearchOpen, 
    isQuizOpen, 
    isObservatoryOpen, 
    isShockModalOpen, 
    isExporterOpen, 
    selectedNodeId, 
    selectedCometId
  ]);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#020617] bg-[radial-gradient(circle_at_center,_#0f172a_0%,_#020617_100%)] text-slate-100 font-sans select-none selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Subtle atmospheric coordinate grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.14] pointer-events-none cosmic-grid-overlay" 
        aria-hidden="true"
      />

      {/* Primary HTML5 Canvas Universe */}
      <CosmicCanvas
        nodes={MACRO_NODES}
        links={MACRO_LINKS}
        comets={COMETS}
        selectedNodeId={selectedNodeId}
        selectedCometId={selectedCometId}
        onSelectNode={handleSelectNode}
        onSelectComet={handleSelectComet}
        zoom={zoom}
        onZoomChange={setZoom}
        physicsSpeed={physicsSpeed}
        showLinks={showLinks}
        showFlowParticles={showFlowParticles}
        showOrbits={showOrbits}
        activeCategory={activeCategory}
        activeShock={activeShock}
      />

      {/* Floating HUD Controls & Top Navigation */}
      <HUDControls
        zoom={zoom}
        onZoomChange={setZoom}
        physicsSpeed={physicsSpeed}
        onPhysicsSpeedChange={setPhysicsSpeed}
        showLinks={showLinks}
        onToggleLinks={() => setShowLinks(!showLinks)}
        showFlowParticles={showFlowParticles}
        onToggleFlowParticles={() => setShowFlowParticles(!showFlowParticles)}
        showOrbits={showOrbits}
        onToggleOrbits={() => setShowOrbits(!showOrbits)}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onResetView={handleResetView}
        onOpenAudioTour={() => setIsAudioTourOpen(true)}
        onOpenObservatory={() => setIsObservatoryOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenShockModal={() => setIsShockModalOpen(true)}
        onOpenExporter={() => setIsExporterOpen(true)}
        activeShock={activeShock}
        onClearShock={() => setActiveShock(null)}
      />

      {/* Sliding Educational Detail Drawer */}
      <DetailPanel
        node={selectedNode}
        allNodes={MACRO_NODES}
        onClose={() => setSelectedNodeId(null)}
        onSelectConnectedNode={(nodeId) => handleSelectNode(nodeId)}
      />

      {/* Cosmic Audio Tour Player (2-Voice Tour + Synth) */}
      <AudioTourPlayer
        isOpen={isAudioTourOpen}
        onClose={() => setIsAudioTourOpen(false)}
        onSelectNode={handleSelectNode}
        onSetZoom={setZoom}
        onSetPhysicsSpeed={setPhysicsSpeed}
        onToggleLinks={setShowLinks}
        onOpenObservatory={() => setIsObservatoryOpen(true)}
      />

      {/* Observatory Modal for Comets & Shocks */}
      {isObservatoryOpen && (
        <ObservatoryModal
          comets={COMETS}
          allNodes={MACRO_NODES}
          selectedCometId={selectedCometId}
          onSelectComet={setSelectedCometId}
          onClose={() => setIsObservatoryOpen(false)}
          onFocusNode={(nodeId) => handleSelectNode(nodeId)}
        />
      )}

      {/* Cosmic Quiz Modal */}
      {isQuizOpen && (
        <CosmicQuiz
          questions={QUIZ_QUESTIONS}
          allNodes={MACRO_NODES}
          onClose={() => setIsQuizOpen(false)}
          onFocusNode={(nodeId) => handleSelectNode(nodeId)}
        />
      )}

      {/* Real-time Shock Launcher Modal */}
      {isShockModalOpen && (
        <ShockModal
          shocks={SHOCK_EVENTS}
          activeShock={activeShock}
          allNodes={MACRO_NODES}
          onTriggerShock={(shock) => setActiveShock(shock)}
          onClearShock={() => setActiveShock(null)}
          onClose={() => setIsShockModalOpen(false)}
        />
      )}

      {/* Universal Search Modal */}
      {isSearchOpen && (
        <SearchModal
          nodes={MACRO_NODES}
          comets={COMETS}
          onSelectNode={(nodeId) => handleSelectNode(nodeId)}
          onSelectComet={(cometId) => handleSelectComet(cometId)}
          onClose={() => setIsSearchOpen(false)}
        />
      )}

      {/* Standalone HTML Single-file Exporter Modal */}
      {isExporterOpen && (
        <StandaloneExporter
          onClose={() => setIsExporterOpen(false)}
        />
      )}
    </main>
  );
}
