import { QuizQuestion, QuizBlock } from '../types/macrocosmos';
import { QUIZ_QUESTIONS_BLOCKS_1_TO_5 } from './quizDatabaseBlocks1to5';
import { QUIZ_QUESTIONS_BLOCKS_6_TO_10 } from './quizDatabaseBlocks6to10';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  ...QUIZ_QUESTIONS_BLOCKS_1_TO_5,
  ...QUIZ_QUESTIONS_BLOCKS_6_TO_10
];

export const QUIZ_BLOCK_METADATA = [
  {
    blockNumber: 1,
    title: 'Fundamentos y Escuelas del Pensamiento',
    description: 'Enfoque macroeconómico, crecimiento a largo plazo, empleo y aportes de escuelas (Clásica, Fisiócrata, Marxista, Neoclásica, Keynesiana, Austriaca, Monetarista).',
    rangeLabel: 'Preguntas 1 - 20'
  },
  {
    blockNumber: 2,
    title: 'Empleo, Balanza de Pagos y Sector Externo',
    description: 'Tasas de desempleo y empleo, PEA, Balanza Comercial, Balanza de Pagos, Deuda Externa, superávit y déficit.',
    rangeLabel: 'Preguntas 21 - 40'
  },
  {
    blockNumber: 3,
    title: 'Tipos de Cambio, Tasas, Ahorro y Consumo',
    description: 'Riesgo cambiario, valoración de activos, TIIE, UDIS, FIX, Ahorro Bruto (ITAB, IRN), consumo y teoría del ciclo de vida.',
    rangeLabel: 'Preguntas 41 - 60'
  },
  {
    blockNumber: 4,
    title: 'Ciclo de Vida, Seguridad Social e Inversión',
    description: 'Optimización intertemporal, seguridad social y pensiones, inversión vs ahorro, renta fija/variable, fondos, GAT y liquidez.',
    rangeLabel: 'Preguntas 61 - 80'
  },
  {
    blockNumber: 5,
    title: 'Mercado de Capitales, Tasas e Impuestos',
    description: 'Demanda de capital físico/humano/financiero, tasa nominal y real, impuestos directos/indirectos, sujeto pasivo, hecho imponible y devengo.',
    rangeLabel: 'Preguntas 81 - 100'
  },
  {
    blockNumber: 6,
    title: 'Política Fiscal, Deducciones y Balance Estructural',
    description: 'Deducciones y cuota líquida, deuda tributaria, política fiscal expansiva/restrictiva, restricción presupuestaria y balance estructural.',
    rangeLabel: 'Preguntas 101 - 120'
  },
  {
    blockNumber: 7,
    title: 'Ciclos Económicos, Economía Abierta y Capitales',
    description: 'Fases del ciclo económico, economía abierta vs cerrada, balance neutral, movilidad de capitales (perfecta e imperfecta) e identidades.',
    rangeLabel: 'Preguntas 121 - 140'
  },
  {
    blockNumber: 8,
    title: 'Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    description: 'Identidad Ahorro-Inversión (S = I + XN), exportaciones/importaciones, cuentas corrientes y funciones esenciales del dinero.',
    rangeLabel: 'Preguntas 141 - 160'
  },
  {
    blockNumber: 9,
    title: 'Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    description: 'Dinero físico/bancario/electrónico, teoría cuantitativa y MMT, tasa objetivo, reservas internacionales e inflación de costos.',
    rangeLabel: 'Preguntas 161 - 180'
  },
  {
    blockNumber: 10,
    title: 'Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    description: 'Curva de retorno, contratos forward, oferta y demanda agregada, crédito bancario, regímenes cambiarios (fijo vs flotante) y fases de auge/depresión.',
    rangeLabel: 'Preguntas 181 - 200'
  }
];

export const QUIZ_BLOCKS: QuizBlock[] = QUIZ_BLOCK_METADATA.map(meta => {
  const blockQuestions = QUIZ_QUESTIONS.filter(q => q.blockNumber === meta.blockNumber);
  return {
    id: `block-${meta.blockNumber}`,
    blockNumber: meta.blockNumber,
    title: meta.title,
    description: meta.description,
    rangeLabel: meta.rangeLabel,
    questions: blockQuestions
  };
});
