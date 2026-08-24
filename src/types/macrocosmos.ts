export type NodeCategory = 
  | 'core' 
  | 'aggregate' 
  | 'policy' 
  | 'external' 
  | 'factor' 
  | 'price_labor';

export interface KeyQuestion {
  id: string;
  question: string;
  answer: string;
  practicalExample: string;
  analyticalInsight: string;
}

export interface SimulationScenario {
  id: string;
  title: string;
  change: string;
  impacts: {
    nodeId: string;
    effect: 'increase' | 'decrease' | 'neutral';
    description: string;
  }[];
}

export interface CelestialNode {
  id: string;
  name: string;
  shortName: string;
  symbol: string;
  category: NodeCategory;
  categoryLabel: string;
  color: string;
  glowColor: string;
  accentHex: string;
  radius: number;
  orbitRadius: number;
  orbitSpeed: number;
  initialAngle: number;
  mass: number;
  
  // Educational content
  cosmicMetaphor: string;
  academicDefinition: string;
  equation?: string;
  equationBreakdown?: { symbol: string; meaning: string }[];
  keyDeterminants: string[];
  transmissionMechanisms: string[];
  connectedNodeIds: string[];
  
  // Interactive knowledge base
  keyQuestions: KeyQuestion[];
  simulationScenarios: SimulationScenario[];
}

export interface MacroLink {
  sourceId: string;
  targetId: string;
  label: string;
  flowDescription: string;
  strength: number; // 1 to 5
  type: 'flow' | 'policy' | 'equilibrium' | 'causal';
}

export interface Comet {
  id: string;
  name: string;
  type: 'short_period' | 'long_period';
  typeLabel: string;
  periodLabel: string;
  cosmicMetaphor: string;
  academicConcept: string;
  description: string;
  color: string;
  speed: number;
  trajectoryAngle: number;
  tailLength: number;
  
  historicalExamples: string[];
  transmissionChannels: string[];
  affectedVariables: {
    nodeId: string;
    impact: 'positive' | 'negative' | 'volatile';
    explanation: string;
  }[];
  keyQuestions: KeyQuestion[];
}

export interface ShockEvent {
  id: string;
  title: string;
  type: 'fiscal_expansion' | 'interest_hike' | 'oil_shock' | 'export_boom' | 'ai_revolution';
  description: string;
  affectedNodes: {
    nodeId: string;
    multiplier: number; // 1 is normal, >1 is high, <1 is low
    status: 'expand' | 'contract' | 'turbulent';
  }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedNodeId: string;
  blockNumber?: number;
  blockTitle?: string;
}

export interface QuizBlock {
  id: string;
  blockNumber: number;
  title: string;
  description: string;
  rangeLabel: string;
  questions: QuizQuestion[];
}

export type AudioTourSpeaker = 'narrador' | 'guia';

export interface AudioTourDialogue {
  id: string;
  speaker: AudioTourSpeaker;
  speakerTitle: string;
  text: string;
  approxDurationSeconds: number;
  actionType?: 'focus_node' | 'set_zoom' | 'set_speed' | 'toggle_links' | 'open_observatory' | 'reset_view';
  targetNodeId?: string;
  zoomLevel?: number;
  physicsSpeed?: number;
  showLinks?: boolean;
}

export interface AudioTourAct {
  id: string;
  actNumber: number;
  title: string;
  subtitle: string;
  timestampLabel: string;
  startSeconds: number;
  endSeconds: number;
  dialogues: AudioTourDialogue[];
}
