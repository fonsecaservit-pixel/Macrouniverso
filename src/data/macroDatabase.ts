import { CelestialNode, MacroLink, Comet, ShockEvent, QuizQuestion } from '../types/macrocosmos';

export const MACRO_NODES: CelestialNode[] = [
  {
    id: 'macrocosmos_core',
    name: 'Macrocosmos: El Sistema Económico Integral',
    shortName: 'Macrocosmos',
    symbol: '🌌',
    category: 'core',
    categoryLabel: 'Núcleo Cósmico',
    color: '#fbbf24',
    glowColor: 'rgba(251, 191, 36, 0.4)',
    accentHex: '#f59e0b',
    radius: 38,
    orbitRadius: 0,
    orbitSpeed: 0,
    initialAngle: 0,
    mass: 100,
    cosmicMetaphor: 'La Gran Estrella Central del Universo Económico: la fuerza gravitacional que mantiene en equilibrio y continuo movimiento el flujo circular del ingreso, la producción agregada y el bienestar social.',
    academicDefinition: 'El sistema macroeconómico integral estudia el comportamiento de la economía en su conjunto mediante el análisis de agregados macroeconómicos interdependientes. Su objetivo fundamental es comprender y optimizar el crecimiento económico sostenible, la estabilidad de precios, el pleno empleo y el equilibrio externo.',
    equation: 'Flujo Circular = \\sum Y_i = \\sum C_i + I + G + (X - M)',
    equationBreakdown: [
      { symbol: 'Y', meaning: 'Ingreso Nacional y Producción Total Agregada' },
      { symbol: 'C', meaning: 'Gasto en Consumo Final de los Hogares' },
      { symbol: 'I', meaning: 'Inversión Bruta en Capital Fijo y Existencias' },
      { symbol: 'G', meaning: 'Gasto Público del Gobierno en Bienes y Servicios' },
      { symbol: 'X - M', meaning: 'Exportaciones Netas (Sector Exterior)' }
    ],
    keyDeterminants: [
      'Equilibrio simultáneo en el mercado de bienes (Curva IS) y mercado monetario (Curva LM)',
      'Interacción dinámica entre Oferta Agregada (OA) y Demanda Agregada (DA)',
      'Expectativas racionales y adaptativas de los agentes económicos (Hogares, Empresas, Gobierno y Sector Externo)',
      'Restricción presupuestaria intertemporal del Estado y sostenibilidad de la deuda'
    ],
    transmissionMechanisms: [
      'Canal del Flujo Circular: El gasto de un agente constituye el ingreso de otro agente económico.',
      'Canal de Precios Relativos y Tasa de Interés: Arbitraje entre consumo presente vs. ahorro/inversión futura.',
      'Canal de Confianza y Expectativas: Propagación de certidumbre o aversión al riesgo en los mercados.'
    ],
    connectedNodeIds: ['pib', 'balanza', 'ciclo', 'fiscal', 'monetaria', 'consumo', 'inversion', 'impuestos', 'inflacion', 'empleo'],
    keyQuestions: [
      {
        id: 'core_q1',
        question: '¿Por qué la macroeconomía no es simplemente la suma lineal de decisiones microeconómicas individuales?',
        answer: 'Por la llamada "Falacia de Composición" o paradojas agregadas (como la Paradoja de la Frugalidad de Keynes). Si una familia individual ahorra más, mejora su situación financiera; pero si toda la sociedad intenta ahorrar más simultáneamente sin que aumente la inversión, la demanda agregada se desploma, la producción cae y el ingreso total disminuye, dejando a todos con menor capacidad de ahorro.',
        practicalExample: 'Durante una recesión, si todas las empresas reducen salarios para bajar costos individuales, destruyen la masa salarial global, secando el consumo agregado y agravando la caída de sus propias ventas.',
        analyticalInsight: 'La macroeconomía analiza externalidades de red, equilibrios generales y desfases temporales que son invisibles bajo el lente microeconómico estricto.'
      },
      {
        id: 'core_q2',
        question: '¿Cuáles son los 4 objetivos cardinales de la política macroeconómica moderna?',
        answer: '1) Crecimiento económico sostenido del PIB per cápita; 2) Estabilidad en el nivel general de precios (baja inflación predecible); 3) Alto nivel de empleo formal (cercanía a la tasa natural de desempleo); 4) Sostenibilidad de las cuentas externas y fiscales en el largo plazo.',
        practicalExample: 'El "Trilema de la Política Económica" o las metas de inflación de los bancos centrales que calibran tasas para buscar el máximo empleo sin desatar presiones inflacionarias.',
        analyticalInsight: 'Estos objetivos a menudo presentan "trade-offs" o disyuntivas a corto plazo (e.g., Curva de Phillips tradicional entre inflación y desempleo), requiriendo calibración fina de políticas.'
      }
    ],
    simulationScenarios: [
      {
        id: 'core_scen1',
        title: 'Expansión de la Demanda Global Agregada',
        change: 'Aumento simultáneo del optimismo en inversión y consumo mundial',
        impacts: [
          { nodeId: 'pib', effect: 'increase', description: 'Crecimiento acelerado del producto por encima del potencial.' },
          { nodeId: 'inflacion', effect: 'increase', description: 'Tensiones sobre la capacidad instalada elevan la inflación de demanda.' },
          { nodeId: 'monetaria', effect: 'increase', description: 'El banco central reacciona subiendo la tasa de interés para enfriar la economía.' }
        ]
      }
    ]
  },
  {
    id: 'pib',
    name: 'Producto Interno Bruto (PIB)',
    shortName: 'PIB',
    symbol: '⭐',
    category: 'aggregate',
    categoryLabel: 'Macro-Agregado',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    accentHex: '#0284c7',
    radius: 30,
    orbitRadius: 155,
    orbitSpeed: 0.7,
    initialAngle: 0,
    mass: 55,
    cosmicMetaphor: 'La Estrella Polar de la Producción: el cuerpo celeste que mide la masa total de bienes y servicios finales generados por una economía en un período determinado.',
    academicDefinition: 'El Producto Interno Bruto (PIB) es el valor monetario a precios de mercado de todos los bienes y servicios finales producidos dentro de las fronteras geográficas de un país durante un período determinado (generalmente un trimestre o un año). Puede calcularse por el método del gasto, del ingreso o del valor agregado.',
    equation: 'PIB (Y) = C + I + G + (X - M)',
    equationBreakdown: [
      { symbol: 'C', meaning: 'Consumo privado de las familias y hogares' },
      { symbol: 'I', meaning: 'Inversión privada bruta (formación de capital fijo y variación de existencias)' },
      { symbol: 'G', meaning: 'Gasto corriente y de inversión del gobierno' },
      { symbol: 'X', meaning: 'Exportaciones brutas al resto del mundo' },
      { symbol: 'M', meaning: 'Importaciones de bienes y servicios' }
    ],
    keyDeterminants: [
      'Productividad Total de los Factores (PTF) y acumulación de capital físico y humano',
      'Nivel de utilización de la capacidad instalada y tasa de empleo',
      'Estabilidad macroeconómica, seguridad jurídica y calidad institucional',
      'Condiciones de demanda interna (consumo e inversión) y demanda externa neta'
    ],
    transmissionMechanisms: [
      'Un mayor PIB eleva la recaudación tributaria natural del Estado sin necesidad de subir tarifas impositivas.',
      'El crecimiento del PIB impulsa la contratación laboral, reduciendo el desempleo cíclico.',
      'Si el PIB supera su nivel potencial (Brecha de Producto positiva), se generan presiones alcistas en precios y salarios.'
    ],
    connectedNodeIds: ['macrocosmos_core', 'consumo', 'inversion', 'fiscal', 'balanza', 'empleo', 'ciclo'],
    keyQuestions: [
      {
        id: 'pib_q1',
        question: '¿Cuál es la diferencia crítica entre PIB Nominal y PIB Real?',
        answer: 'El PIB Nominal valora la producción a los precios corrientes del año en que se produce, por lo que puede aumentar simplemente porque los precios subieron (inflación). El PIB Real valora la producción a precios constantes de un año base de referencia, eliminando el efecto de la inflación y reflejando el incremento físico genuino en la cantidad de bienes y servicios.',
        practicalExample: 'Si un país produce 100 automóviles a $10,000 en 2024 (PIB = $1,000,000) y en 2025 produce los mismos 100 autos pero a $12,000 por inflación, el PIB Nominal subió 20%, pero el PIB Real creció 0%.',
        analyticalInsight: 'Para comparar el poder adquisitivo real entre épocas o entre países, siempre se debe emplear el PIB Real o el PIB ajustado por Paridad de Poder Adquisitivo (PPA).'
      },
      {
        id: 'pib_q2',
        question: '¿Cuáles son las principales limitaciones del PIB como medida de bienestar social?',
        answer: 'El PIB no contabiliza la economía informal ni el trabajo doméstico no remunerado; no descuenta la degradación ambiental ni el agotamiento de recursos naturales; no refleja la desigualdad en la distribución del ingreso (un PIB alto puede estar concentrado en el 1%); y no mide la salud mental, el ocio o las libertades civiles.',
        practicalExample: 'Un desastre ecológico como un derrame de petróleo puede incrementar el PIB debido al gasto masivo en cuadrillas de limpieza y reparaciones, a pesar de que el bienestar social se destruyó.',
        analyticalInsight: 'Los economistas complementan el PIB con métricas como el Índice de Desarrollo Humano (IDH), el Índice de Progreso Real (GPI) y el coeficiente de Gini.'
      },
      {
        id: 'pib_q3',
        question: '¿Qué es la "Brecha del Producto" (Output Gap) y por qué los bancos centrales la vigilan minuciosamente?',
        answer: 'Es la diferencia porcentual entre el PIB Real observado y el PIB Potencial (el nivel máximo sostenible de producción sin generar presiones inflacionarias). Una brecha positiva (PIB > Potencial) indica recalentamiento e inflación inminente; una brecha negativa (PIB < Potencial) indica desempleo de recursos y riesgo de recesión o deflación.',
        practicalExample: 'Tras la reactivación pospandemia, una demanda sobreestimulada creó una brecha positiva que agotó inventarios y aceleró la inflación global a niveles de doble dígito.',
        analyticalInsight: 'La brecha del producto es la variable directriz en la "Regla de Taylor" para fijar tasas de interés.'
      }
    ],
    simulationScenarios: [
      {
        id: 'pib_scen1',
        title: 'Auge de Exportaciones Minero-Energéticas / Tecnológicas',
        change: 'Aumento del 25% en la demanda externa por productos nacionales',
        impacts: [
          { nodeId: 'balanza', effect: 'increase', description: 'Superávit comercial y mayor entrada neta de divisas.' },
          { nodeId: 'impuestos', effect: 'increase', description: 'Mayor recaudación por renta de empresas exportadoras.' },
          { nodeId: 'empleo', effect: 'increase', description: 'Mayor dinamismo en sectores encadenados a la exportación.' }
        ]
      }
    ]
  },
  {
    id: 'balanza',
    name: 'Balanza Comercial y de Pagos',
    shortName: 'Balanza Externa',
    symbol: '🪐',
    category: 'external',
    categoryLabel: 'Sector Exterior',
    color: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    accentHex: '#059669',
    radius: 26,
    orbitRadius: 215,
    orbitSpeed: 0.52,
    initialAngle: 0.6,
    mass: 42,
    cosmicMetaphor: 'Los Vientos Solares del Comercio Exterior: las corrientes de intercambio que conectan la atmósfera económica local con el cosmos global de divisas y bienes.',
    academicDefinition: 'La Balanza de Pagos es un registro contable sistemático de todas las transacciones económicas realizadas entre los residentes de un país y el resto del mundo durante un período. Se desagrega en: Cuenta Corriente (balanza comercial de bienes, servicios, rentas y transferencias), Cuenta de Capital y Cuenta Financiera (inversión extranjera directa, inversión de cartera y reservas internacionales).',
    equation: 'Cuenta Corriente (CC) + Cuenta Financiera (CF) + \\Delta Reservas = 0',
    equationBreakdown: [
      { symbol: 'X - M', meaning: 'Balanza Comercial de Bienes y Servicios' },
      { symbol: 'Renta Primaria', meaning: 'Intereses, dividendos y utilidades giradas al/desde el exterior' },
      { symbol: 'Renta Secundaria', meaning: 'Remesas de trabajadores y donaciones internacionales' },
      { symbol: 'CF', meaning: 'Flujos netos de capital (IED, deuda externa y activos financieros)' }
    ],
    keyDeterminants: [
      'Tipo de cambio real y términos de intercambio (precios de exportación vs. importación)',
      'Nivel de ingreso interno (que absorbe importaciones) vs. ingreso mundial (que demanda exportaciones)',
      'Diferencial de tasas de interés locales vs. internacionales (apetito de capitales extranjeros)',
      'Aranceles, acuerdos comerciales y barreras no arancelarias'
    ],
    transmissionMechanisms: [
      'Un déficit crónico en cuenta corriente requiere financiamiento externo o provoca depreciación de la moneda local.',
      'La depreciación abarata las exportaciones y encarece las importaciones (Condición Marshall-Lerner).',
      'El encarecimiento de bienes importados transmite inflación de costos al índice de precios doméstico (Pass-Through).'
    ],
    connectedNodeIds: ['macrocosmos_core', 'pib', 'monetaria', 'inflacion', 'inversion'],
    keyQuestions: [
      {
        id: 'bal_q1',
        question: '¿Un déficit en la Balanza Comercial siempre es una señal de crisis económica?',
        answer: 'No necesariamente. Un déficit comercial (importaciones > exportaciones) puede reflejar que un país en desarrollo está importando intensivamente maquinaria, tecnología y bienes de capital para modernizar su aparato productivo. Si este déficit se financia con Inversión Extranjera Directa (IED) de largo plazo, aumenta la capacidad futura de pago.',
        practicalExample: 'Estados Unidos ha mantenido déficits comerciales estructurales durante décadas gracias a que el dólar actúa como moneda de reserva global y atrae constante ahorro extranjero a sus bonos del Tesoro.',
        analyticalInsight: 'El peligro surge cuando el déficit comercial es financiado con capitales especulativos de corto plazo ("capitales golondrina") que pueden huir ante cualquier shock, desatando una crisis cambiaria.'
      },
      {
        id: 'bal_q2',
        question: '¿Qué es la "Condición Marshall-Lerner" y el efecto "Curva J"?',
        answer: 'La condición Marshall-Lerner estipula que una devaluación mejorará la balanza comercial solo si la suma de las elasticidades precio de la demanda de exportaciones e importaciones es mayor a 1. A corto plazo ocurre la "Curva J": la balanza primero empeora porque los contratos ya fijados se encarecen inmediatamente, pero a mediano plazo mejora cuando las cantidades se ajustan.',
        practicalExample: 'Tras una devaluación del 30%, la factura de importaciones de insumos sube de inmediato en moneda local, pero toma 6-12 meses para que los exportadores locales abran nuevos mercados en el exterior.',
        analyticalInsight: 'La elasticidad de sustitución de insumos determina qué tan rápido y eficiente es el ajuste cambiario.'
      }
    ],
    simulationScenarios: [
      {
        id: 'bal_scen1',
        title: 'Depreciación Cambiaria Acelerada',
        change: 'Caída del 20% en el valor de la divisa local frente a monedas de reserva',
        impacts: [
          { nodeId: 'inflacion', effect: 'increase', description: 'Efecto pass-through encarece alimentos y bienes transables importados.' },
          { nodeId: 'pib', effect: 'increase', description: 'Ganancia de competitividad de las exportaciones no tradicionales.' },
          { nodeId: 'consumo', effect: 'decrease', description: 'Pérdida de poder adquisitivo en canasta de bienes importados.' }
        ]
      }
    ]
  },
  {
    id: 'ciclo',
    name: 'Ciclo Económico',
    shortName: 'Ciclo Económico',
    symbol: '🔄',
    category: 'aggregate',
    categoryLabel: 'Dinámica Temporal',
    color: '#fbbf24',
    glowColor: 'rgba(251, 191, 36, 0.4)',
    accentHex: '#d97706',
    radius: 27,
    orbitRadius: 270,
    orbitSpeed: 0.42,
    initialAngle: 1.3,
    mass: 48,
    cosmicMetaphor: 'La Órbita Elíptica de Fases y Estaciones: el periplo periódico de aceleración, auge cenital, enfriamiento y renacimiento que experimentan todas las economías.',
    academicDefinition: 'El Ciclo Económico comprende las fluctuaciones periódicas pero irregulares de la actividad económica agregada (PIB, empleo, inversión y ventas) alrededor de su senda de crecimiento potencial a largo plazo. Se compone de cuatro fases: Expansión, Auge (Pico), Recesión (Contracción) y Recuperación (Fondo o Valle).',
    equation: 'Y_t = Y_{tendencia} + Y_{ciclo}',
    equationBreakdown: [
      { symbol: 'Y_t', meaning: 'Nivel del PIB observado en el momento t' },
      { symbol: 'Y_{tendencia}', meaning: 'Crecimiento potencial a largo plazo (tecnología, demografía, capital)' },
      { symbol: 'Y_{ciclo}', meaning: 'Componente transitorio o cíclico generado por shocks de demanda y oferta' }
    ],
    keyDeterminants: [
      'Ciclos de crédito y apalancamiento financiero (Hipótesis de Inestabilidad Financiera de Minsky)',
      'Variaciones en la confianza de consumidores e inversores ("Animal Spirits")',
      'Shocks exógenos tecnológicos, geopolíticos o climáticos',
      'Desfases temporales en la transmisión de las políticas monetaria y fiscal'
    ],
    transmissionMechanisms: [
      'En la fase de auge, el sobreapalancamiento y la especulación incuban vulnerabilidades que conducen al punto de inflexión.',
      'En recesión, el desapalancamiento contrae la demanda, elevando el desempleo y reduciendo la inversión.',
      'Los estabilizadores automáticos (subsidios de desempleo e impuestos progresivos) amortiguan naturalmente la amplitud del ciclo.'
    ],
    connectedNodeIds: ['macrocosmos_core', 'pib', 'empleo', 'inversion', 'consumo', 'fiscal', 'monetaria'],
    keyQuestions: [
      {
        id: 'ciclo_q1',
        question: '¿Qué diferencia una "Recesión Técnica" de una "Depresión Económica"?',
        answer: 'Una Recesión Técnica se define convencionalmente como dos trimestres consecutivos de caída del PIB Real ajustado por estacionalidad. Una Depresión Económica es una contracción mucho más severa y prolongada (generalmente una caída del PIB superior al 10% o una recesión que dura más de tres años), acompañada de quiebras bancarias masivas, deflación y desempleo estructural extremo.',
        practicalExample: 'La Gran Recesión de 2008-2009 fue una recesión severa con pronta recuperación gracias al estímulo cuantitativo; la Gran Depresión de 1929 duró una década con un colapso del 30% del PIB estadounidense.',
        analyticalInsight: 'La efectividad de las instituciones y las redes de seguridad bancaria determinan si una recesión se transforma o no en depresión.'
      },
      {
        id: 'ciclo_q2',
        question: '¿Qué son las políticas contracíclicas y por qué son cruciales para suavizar el ciclo?',
        answer: 'Son intervenciones públicas diseñadas para actuar en sentido opuesto a la fase del ciclo: en recesión, el Estado aumenta el gasto y el banco central baja tasas (estímulo); en auge desmedido, el Estado ahorra superávits y el banco central sube tasas para evitar burbujas e inflación.',
        practicalExample: 'Fondos soberanos como el Fondo de Estabilización Económica y Social de Chile, que ahorra en épocas de bonanza del cobre para financiar gasto social durante crisis.',
        analyticalInsight: 'Las políticas procíclicas (gastar en bonanza y recortar en crisis) amplifican peligrosamente la volatilidad económica.'
      }
    ],
    simulationScenarios: [
      {
        id: 'ciclo_scen1',
        title: 'Entrada en Fase de Recesión Global',
        change: 'Caída generalizada en los pedidos manufactureros e inversión',
        impacts: [
          { nodeId: 'empleo', effect: 'decrease', description: 'Aumento del desempleo cíclico en sectores productivos.' },
          { nodeId: 'fiscal', effect: 'increase', description: 'Activación de estabilizadores automáticos incrementa el déficit fiscal.' },
          { nodeId: 'monetaria', effect: 'decrease', description: 'Presión para recortar tasas de interés y proveer liquidez al mercado.' }
        ]
      }
    ]
  },
  {
    id: 'fiscal',
    name: 'Política Fiscal',
    shortName: 'Política Fiscal',
    symbol: '🏛️',
    category: 'policy',
    categoryLabel: 'Políticas de Estado',
    color: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    accentHex: '#9333ea',
    radius: 28,
    orbitRadius: 325,
    orbitSpeed: 0.35,
    initialAngle: 2.1,
    mass: 50,
    cosmicMetaphor: 'El Escudo Gravitacional del Estado: el instrumento de gasto público, transferencias y endeudamiento soberano para estabilizar la economía y proveer bienes públicos.',
    academicDefinition: 'La Política Fiscal es la rama de la política económica que utiliza el presupuesto del sector público —específicamente el Gasto Público (G), las Transferencias (Tr) y la estructura de Impuestos (T)— para influir en el nivel de demanda agregada, redistribuir el ingreso y garantizar la provisión de infraestructura y servicios esenciales.',
    equation: 'Déficit Fiscal = Gasto Público (G) + Transferencias (Tr) - Ingresos Tributarios (T)',
    equationBreakdown: [
      { symbol: 'G', meaning: 'Gasto corriente en salud, educación, defensa e infraestructura' },
      { symbol: 'Tr', meaning: 'Transferencias sociales directas a hogares vulnerables y pensiones' },
      { symbol: 'T', meaning: 'Recaudación total de impuestos directos e indirectos' },
      { symbol: 'Deuda / PIB', meaning: 'Ratio de sostenibilidad intertemporal del endeudamiento público' }
    ],
    keyDeterminants: [
      'Espacio fiscal y calificación crediticia soberana ante mercados internacionales',
      'Multiplicador keynesiano del gasto público frente a la propensión al consumo',
      'Reglas fiscales institucionales (techos de deuda y límites al déficit estructural)',
      'Estructura de la deuda (denominada en moneda local vs. moneda extranjera)'
    ],
    transmissionMechanisms: [
      'El aumento en G inyecta demanda agregada directa e inmediata en la economía.',
      'Un déficit fiscal excesivo financiado con deuda interna puede presionar al alza las tasas de interés locales.',
      'Efecto Expulsión (Crowding-Out): Altas tasas soberanas encarecen el crédito privado, desplazando la inversión empresarial.'
    ],
    connectedNodeIds: ['macrocosmos_core', 'pib', 'impuestos', 'inversion', 'monetaria', 'ciclo'],
    keyQuestions: [
      {
        id: 'fisc_q1',
        question: '¿Qué es el "Multiplicador del Gasto Público" y de qué depende su tamaño?',
        answer: 'Es el coeficiente que mide cuánto se incrementa el PIB total ante un aumento de 1 unidad monetaria en el gasto público. Su valor teórico básico es $k = 1 / (1 - c(1 - t) + m)$, donde "c" es la propensión marginal a consumir, "t" la tasa impositiva y "m" la propensión marginal a importar. El multiplicador es mayor cuando hay desempleo de recursos y bajo cuando la economía está en pleno empleo.',
        practicalExample: 'Si el multiplicador es 1.5, una inversión gubernamental de $1,000 millones en carreteras generará $1,500 millones en actividad económica agregada inducida.',
        analyticalInsight: 'En economías muy abiertas con alta propensión a importar, parte del estímulo fiscal se fuga al exterior beneficiando a productores foráneos.'
      },
      {
        id: 'fisc_q2',
        question: '¿Qué postula la "Equivalencia Ricardiana" de Barro?',
        answer: 'Postula que un recorte de impuestos financiado con deuda no incrementa el consumo agregado, porque las familias racionales prevén que el gobierno tendrá que subir impuestos en el futuro para pagar la deuda. Por tanto, en lugar de gastar el dinero extra hoy, los hogares deciden ahorrarlo íntegramente.',
        practicalExample: 'Si el gobierno entrega un cheque de estímulo pero los ciudadanos temen una reforma tributaria inminente, depositan el cheque en cuentas de ahorro en lugar de consumir.',
        analyticalInsight: 'En la práctica, la equivalencia ricardiana no se cumple de forma pura debido a restricciones de liquidez y miopía intertemporal de muchos hogares.'
      }
    ],
    simulationScenarios: [
      {
        id: 'fisc_scen1',
        title: 'Plan de Estímulo Fiscal en Infraestructura',
        change: 'Aumento del 15% en el presupuesto de obras públicas financiado con bonos',
        impacts: [
          { nodeId: 'pib', effect: 'increase', description: 'Efecto multiplicador impulsa la construcción y sectores de insumos.' },
          { nodeId: 'empleo', effect: 'increase', description: 'Generación directa de puestos de trabajo de mano de obra.' },
          { nodeId: 'impuestos', effect: 'increase', description: 'Mayor actividad devuelve parte del gasto mediante recaudación futura.' }
        ]
      }
    ]
  },
  {
    id: 'monetaria',
    name: 'Política Monetaria',
    shortName: 'Política Monetaria',
    symbol: '⚡',
    category: 'policy',
    categoryLabel: 'Políticas de Estado',
    color: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.4)',
    accentHex: '#0891b2',
    radius: 28,
    orbitRadius: 380,
    orbitSpeed: 0.31,
    initialAngle: 2.9,
    mass: 50,
    cosmicMetaphor: 'El Campo Magnético de Tasas y Liquidez: la fuerza reguladora del Banco Central que controla la temperatura del dinero, el costo del crédito y el anclaje de expectativas.',
    academicDefinition: 'La Política Monetaria es el conjunto de acciones mediante las cuales la autoridad monetaria (Banco Central) gestiona la oferta de dinero, la liquidez bancaria y la Tasa de Política Monetaria (TPM) para preservar la estabilidad de precios (meta de inflación) y apoyar el crecimiento sostenible del producto y el empleo.',
    equation: 'Regla de Taylor: i_t = r^* + \\pi_t + 0.5(\\pi_t - \\pi^*) + 0.5(y_t - y^*)',
    equationBreakdown: [
      { symbol: 'i_t', meaning: 'Tasa de Interés Nominal fijada por el Banco Central' },
      { symbol: 'r^*', meaning: 'Tasa de interés real neutral de equilibrio' },
      { symbol: '\\pi_t - \\pi^*', meaning: 'Desviación de la inflación respecto a la meta oficial' },
      { symbol: 'y_t - y^*', meaning: 'Brecha del producto (PIB observado vs. PIB potencial)' }
    ],
    keyDeterminants: [
      'Tasa de Interés de Política Monetaria (TPM) de corto plazo',
      'Operaciones de Mercado Abierto (OMA) y compra/venta de títulos de deuda pública',
      'Encaje legal o coeficiente de reservas mínimas bancarias',
      'Comunicación hacia adelante (Forward Guidance) y credibilidad institucional del banco central'
    ],
    transmissionMechanisms: [
      'Canal de Tasas de Interés: Mayores tasas elevan el costo de endeudamiento para créditos hipotecarios, de consumo y corporativos.',
      'Canal del Crédito: Bancos comerciales endurecen criterios de riesgo y restringen la oferta prestable.',
      'Canal del Tipo de Cambio: Tasas altas atraen flujos de capital, apreciando la moneda y abaratando bienes importados.'
    ],
    connectedNodeIds: ['macrocosmos_core', 'inflacion', 'inversion', 'consumo', 'balanza', 'fiscal'],
    keyQuestions: [
      {
        id: 'mon_q1',
        question: '¿Por qué la independencia del Banco Central respecto al poder político es un pilar fundamental?',
        answer: 'Porque previene el problema de la "Inconsistencia Temporal". Los gobiernos enfrentan incentivos electorales de corto plazo para bajar tasas o emitir dinero sin respaldo para reactivar artificialmente la economía antes de comicios, lo cual genera alta inflación posterior. Un banco central autónomo con mandato técnico exclusivo protege el poder adquisitivo de largo plazo.',
        practicalExample: 'Históricamente, países donde el Poder Ejecutivo ordenó imprimir dinero para financiar el déficit público sufrieron hiperinflaciones devastadoras (e.g., Zimbabue 2008, República de Weimar 1923).',
        analyticalInsight: 'La credibilidad del banco central ancla las expectativas inflacionarias de empresas y sindicatos, abaratando el costo de estabilizar precios.'
      },
      {
        id: 'mon_q2',
        question: '¿Qué es la "Trampa de la Liquidez" y cómo opera el Flexibilizamiento Cuantitativo (QE)?',
        answer: 'Ocurre cuando la tasa de interés nominal llega a su límite inferior efectivo (Zero Lower Bound, 0%) y la economía sigue en recesión o deflación; la gente prefiere atesorar efectivo antes que prestar o invertir. En este escenario, el banco central recurre a políticas no convencionales como el QE (Quantitative Easing), comprando bonos soberanos e hipotecarios a largo plazo para inyectar reservas masivas directamente.',
        practicalExample: 'Las compras masivas de activos ejecutadas por la Reserva Federal y el Banco Central Europeo tras la crisis financiera de 2008 y durante el choque de COVID-19 en 2020.',
        analyticalInsight: 'En la trampa de la liquidez, la política monetaria pierde tracción y la política fiscal expansiva se vuelve indispensable.'
      }
    ],
    simulationScenarios: [
      {
        id: 'mon_scen1',
        title: 'Alza Agresiva de la Tasa de Interés (+250 pb)',
        change: 'El Banco Central eleva tasas para combatir inflación desbocada',
        impacts: [
          { nodeId: 'inflacion', effect: 'decrease', description: 'Enfriamiento del crédito modera las expectativas y presiones de precios.' },
          { nodeId: 'inversion', effect: 'decrease', description: 'El mayor costo del capital frena proyectos con menor tasa interna de retorno.' },
          { nodeId: 'consumo', effect: 'decrease', description: 'Aumenta el incentivo a ahorrar en depósitos a plazo frente a gastar.' }
        ]
      }
    ]
  },
  {
    id: 'consumo',
    name: 'Consumo Privado',
    shortName: 'Consumo (C)',
    symbol: '🛍️',
    category: 'factor',
    categoryLabel: 'Agentes del Mercado',
    color: '#f43f5e',
    glowColor: 'rgba(244, 63, 94, 0.4)',
    accentHex: '#e11d48',
    radius: 25,
    orbitRadius: 435,
    orbitSpeed: 0.28,
    initialAngle: 3.7,
    mass: 45,
    cosmicMetaphor: 'El Combustible de los Hogares: el componente más voluminoso de la demanda agregada (60-70% del PIB), impulsado por el ingreso disponible y las expectativas familiares.',
    academicDefinition: 'El Consumo Privado comprende el gasto total realizado por los hogares y las familias en bienes duraderos (vehículos, electrodomésticos), bienes no duraderos (alimentos, vestuario) y servicios (educación, transporte, entretenimiento). Es la variable tractora de la actividad cotidiana en la economía.',
    equation: 'C = C_0 + c(Y - T + Tr)',
    equationBreakdown: [
      { symbol: 'C_0', meaning: 'Consumo Autónomo (gasto de subsistencia independiente del ingreso)' },
      { symbol: 'c', meaning: 'Propensión Marginal a Consumir (PMC, donde 0 < c < 1)' },
      { symbol: 'Y - T + Tr', meaning: 'Ingreso Personal Disponible (Ingreso menos impuestos más transferencias)' }
    ],
    keyDeterminants: [
      'Ingreso disponible actual y riqueza neta acumulada de los hogares (Efecto Riqueza)',
      'Ingreso Permanente e Hipótesis del Ciclo de Vida (Modigliani y Friedman)',
      'Condiciones de acceso al crédito al consumo y tasas de interés en tarjetas/préstamos',
      'Índice de Confianza del Consumidor y percepción de seguridad en el empleo'
    ],
    transmissionMechanisms: [
      'Un aumento del empleo eleva la masa salarial global, expandiendo el consumo masivo.',
      'El dinamismo del consumo vacía inventarios en tiendas, obligando a las empresas a ordenar más producción e invertir.',
      'Si el consumo crece por encima de la capacidad de oferta productiva, genera inflación de demanda.'
    ],
    connectedNodeIds: ['macrocosmos_core', 'pib', 'impuestos', 'monetaria', 'inflacion', 'empleo'],
    keyQuestions: [
      {
        id: 'con_q1',
        question: '¿Qué postula la "Hipótesis del Ingreso Permanente" de Milton Friedman sobre el consumo?',
        answer: 'Friedman demostró que los individuos no basan su consumo en su ingreso transitorio del mes o año corriente, sino en su "ingreso permanente" (la renta promedio esperada a lo largo de su vida laboral). Por ello, un ingreso inesperado o transitorio (como una lotería o un bono extraordinario único) se destina mayoritariamente al ahorro, mientras que un aumento salarial permanente eleva de inmediato el estándar de consumo.',
        practicalExample: 'Las devoluciones tributarias de una sola vez tienen un impacto en consumo mucho menor que una rebaja permanente en las retenciones salariales mensuales.',
        analyticalInsight: 'La suavización intertemporal del consumo explica por qué el consumo de bienes no duraderos es mucho más estable que la inversión en las distintas fases del ciclo.'
      },
      {
        id: 'con_q2',
        question: '¿Qué es el "Efecto Riqueza" y cómo influyen los precios de la vivienda y la bolsa en el consumo?',
        answer: 'Es la variación en el gasto de consumo provocada por cambios en el valor de mercado de los activos patrimoniales que poseen las familias (propiedades inmobiliarias, fondos de pensiones o acciones). Cuando el valor de sus casas o acciones sube, las familias se sienten más ricas y seguras financieramente, aumentando su propensión a consumir aun si su salario mensual no ha variado.',
        practicalExample: 'El colapso del valor de las viviendas en EE.UU. durante la crisis subprime en 2008 destruyó billones de dólares en patrimonio familiar, contrayendo brutalmente el consumo de las familias.',
        analyticalInsight: 'El efecto riqueza es un canal de transmisión clave de la política monetaria no convencional.'
      }
    ],
    simulationScenarios: [
      {
        id: 'con_scen1',
        title: 'Caída Abrupta en la Confianza del Consumidor',
        change: 'Incertidumbre política eleva el ahorro precautorio de los hogares',
        impacts: [
          { nodeId: 'pib', effect: 'decrease', description: 'Reducción en las ventas minoristas ralentiza el crecimiento trimestral.' },
          { nodeId: 'impuestos', effect: 'decrease', description: 'Menor recaudación por impuestos indirectos al consumo (IVA).' },
          { nodeId: 'inversion', effect: 'decrease', description: 'Empresas posponen compras de inventario ante menores pedidos.' }
        ]
      }
    ]
  },
  {
    id: 'inversion',
    name: 'Inversión Privada',
    shortName: 'Inversión (I)',
    symbol: '🏗️',
    category: 'factor',
    categoryLabel: 'Agentes del Mercado',
    color: '#6366f1',
    glowColor: 'rgba(99, 102, 241, 0.4)',
    accentHex: '#4f46e5',
    radius: 25,
    orbitRadius: 490,
    orbitSpeed: 0.24,
    initialAngle: 4.5,
    mass: 45,
    cosmicMetaphor: 'La Formación de Nuevos Cuerpos Celestes: el motor de acumulación de capital físico, fábricas, tecnología e infraestructura que determina la capacidad productiva del futuro.',
    academicDefinition: 'La Inversión Privada (Formación Bruta de Capital Fijo y variación de existencias) representa la adquisición de nuevos bienes de capital por parte de las empresas (maquinaria, plantas industriales, software, edificios) y la compra de vivienda nueva por familias. Es el componente más volátil de la demanda agregada.',
    equation: 'I = I_0 - d(r) + e(Y)',
    equationBreakdown: [
      { symbol: 'I_0', meaning: 'Inversión Autónoma y "Espíritus Animales" (confianza empresarial)' },
      { symbol: 'r', meaning: 'Tasa de interés real (costo de oportunidad del financiamiento)' },
      { symbol: 'd', meaning: 'Sensibilidad de la inversión respecto a la tasa de interés' },
      { symbol: 'e(Y)', meaning: 'Principio del acelerador (la inversión responde al crecimiento del PIB)' }
    ],
    keyDeterminants: [
      'Tasa de interés real y costo de capital ponderado (WACC)',
      'Expectativas sobre la rentabilidad futura de los proyectos y demanda esperada',
      'Teoría de la "q de Tobin" (valor de mercado de la empresa / costo de reposición del capital)',
      'Estabilidad regulatoria, reglas tributarias claras y derechos de propiedad'
    ],
    transmissionMechanisms: [
      'A corto plazo, la inversión actúa como componente directo de la Demanda Agregada.',
      'A largo plazo, la inversión expande la Frontera de Posibilidades de Producción y la Oferta Agregada.',
      'Genera derrames de productividad e incorporación de nuevas tecnologías en la economía.'
    ],
    connectedNodeIds: ['macrocosmos_core', 'pib', 'monetaria', 'fiscal', 'impuestos', 'empleo'],
    keyQuestions: [
      {
        id: 'inv_q1',
        question: '¿Qué es la teoría de la "q de Tobin" y cómo guía la decisión de inversión corporativa?',
        answer: 'Propuesta por el Nobel James Tobin, mide el ratio entre el valor de mercado de una empresa en bolsa y el costo de reponer todos sus activos físicos existentes ($q = Valor Mercado / Costo Reposición$). Si $q > 1$, la empresa cotiza por encima de lo que cuesta construir sus plantas, por lo que es sumamente rentable emitir acciones para financiar nueva inversión en maquinaria real. Si $q < 1$, es más barato comprar activos existentes o recomprar acciones.',
        practicalExample: 'Durante auges tecnológicos, las altas valoraciones bursátiles de empresas de semiconductores facilitan financiamiento a bajo costo para construir megafábricas de microchips.',
        analyticalInsight: 'La "q" de Tobin conecta formalmente los mercados financieros con la inversión productiva en la economía real.'
      },
      {
        id: 'inv_q2',
        question: '¿Por qué la inversión es el componente más volátil del ciclo económico?',
        answer: 'Porque las decisiones de inversión son de largo plazo e irreversibles (costos hundidos), y dependen críticamente de las expectativas sobre el futuro incierto ("Animal Spirits" de Keynes). Pequeñas variaciones en las proyecciones de ventas o en las tasas de interés pueden causar giros drásticos en los planes de gasto en capital de las corporaciones.',
        practicalExample: 'Durante una crisis, las empresas pueden posponer la compra de nueva maquinaria indefinidamente, haciendo que la inversión se desplome un 20% mientras el consumo solo cae un 3%.',
        analyticalInsight: 'El principio del acelerador de la inversión explica por qué las industrias de bienes de capital sufren las mayores oscilaciones durante los ciclos.'
      }
    ],
    simulationScenarios: [
      {
        id: 'inv_scen1',
        title: 'Reforma de Incentivos a la Amortización Acelerada',
        change: 'Deducción tributaria del 100% en el primer año para compra de maquinaria tecnológica',
        impacts: [
          { nodeId: 'pib', effect: 'increase', description: 'Expansión de la capacidad productiva y del PIB potencial futuro.' },
          { nodeId: 'empleo', effect: 'increase', description: 'Mayor demanda de ingenieros, técnicos y operarios calificados.' },
          { nodeId: 'balanza', effect: 'decrease', description: 'Aumento transitorio de importaciones de bienes de capital.' }
        ]
      }
    ]
  },
  {
    id: 'impuestos',
    name: 'Impuestos y Estructura Tributaria',
    shortName: 'Impuestos (T)',
    symbol: '🧾',
    category: 'policy',
    categoryLabel: 'Políticas de Estado',
    color: '#f97316',
    glowColor: 'rgba(249, 115, 22, 0.4)',
    accentHex: '#ea580c',
    radius: 24,
    orbitRadius: 545,
    orbitSpeed: 0.21,
    initialAngle: 5.2,
    mass: 40,
    cosmicMetaphor: 'La Extracción de Energía Tributaria: los tributos que absorben recursos del flujo privado para alimentar la órbita de servicios públicos, redistribución y estabilidad estatal.',
    academicDefinition: 'Los Impuestos son transferencias monetarias obligatorias y no reembolsables de personas y empresas hacia el Estado, sin contraprestación directa individualizada. Se clasifican en directos (gravan la renta, utilidades y riqueza) e indirectos (gravan el consumo, transacciones y aduanas como el IVA).',
    equation: 'T = T_0 + t \\cdot Y',
    equationBreakdown: [
      { symbol: 'T_0', meaning: 'Impuestos de suma fija (independientes del ingreso)' },
      { symbol: 't', meaning: 'Tasa impositiva marginal promedio sobre la base imponible' },
      { symbol: 'Y', meaning: 'Ingreso gravable nacional o renta agregada' }
    ],
    keyDeterminants: [
      'Progresividad del sistema tributario (quien más gana, aporta un porcentaje mayor)',
      'Curva de Laffer (relación no lineal entre tipo impositivo y recaudación total)',
      'Eficiencia en la administración tributaria y niveles de evasión y elusión fiscal',
      'Distorsión económica y costo social del gravamen (Pérdida Irrecuperable de Eficiencia)'
    ],
    transmissionMechanisms: [
      'Mayores impuestos a los hogares reducen el Ingreso Disponible, contrayendo el Consumo Privado.',
      'Altas tasas efectivas sobre utilidades corporativas disminuyen la tasa esperada de retorno de la Inversión.',
      'Una recaudación sólida permite financiar inversión en capital humano e infraestructura pública sin recurrir a deuda.'
    ],
    connectedNodeIds: ['macrocosmos_core', 'fiscal', 'consumo', 'inversion', 'pib'],
    keyQuestions: [
      {
        id: 'imp_q1',
        question: '¿Qué es la "Curva de Laffer" y cuándo es válida su aplicación?',
        answer: 'Es una representación teórica que postula que con una tasa del 0% la recaudación es cero, pero con una tasa del 100% la recaudación también es cero (porque se destruye el incentivo a trabajar e invertir). Existe una tasa óptima $t^*$ que maximiza los ingresos fiscales. Si un país está en la zona prohibitiva ($t > t^*$), bajar impuestos puede paradójicamente aumentar la recaudación al expandir la base imponible y reducir la evasión.',
        practicalExample: 'Cuando las tasas marginales de IRPF superaban el 80% en los años 70 en Europa, incentivos a la deslocalización fiscal llevaron a reformas que redujeron tarifas y ampliaron la base.',
        analyticalInsight: 'La gran discusión empírica radica en estimar dónde se encuentra $t^*$, la cual suele estar por encima del 60-70% en economías avanzadas según estudios de Piketty y Saez.'
      },
      {
        id: 'imp_q2',
        question: '¿Cuál es el dilema clásico entre Eficiencia Económica y Equidad Distributiva en los impuestos?',
        answer: 'Un sistema 100% enfocado en eficiencia busca impuestos neutrales que no alteren las decisiones de trabajo o ahorro (como un impuesto de suma fija igual para todos), pero esto es sumamente regresivo y castiga a los más pobres. Un sistema redistributivo progresivo reduce la desigualdad, pero tasas marginales excesivamente altas pueden desincentivar la innovación o la acumulación de capital.',
        practicalExample: 'El debate entre gravar más el IVA (eficiente y difícil de evadir, pero regresivo) frente a gravar la Renta y las Ganancias de Capital (progresivo, pero más susceptible a elusión internacional).',
        analyticalInsight: 'Los sistemas tributarios modernos combinan amplias bases de IVA con impuestos progresivos a la renta y transferencias focalizadas para balancear ambos objetivos.'
      }
    ],
    simulationScenarios: [
      {
        id: 'imp_scen1',
        title: 'Reforma Tributaria Progresiva',
        change: 'Aumento de tasas al 1% de mayores ingresos y reducción del IVA a alimentos básicos',
        impacts: [
          { nodeId: 'consumo', effect: 'increase', description: 'Mejora el ingreso disponible de hogares con alta propensión a consumir.' },
          { nodeId: 'fiscal', effect: 'increase', description: 'Mayor recaudación estructural permite reducir el déficit primario.' },
          { nodeId: 'inversion', effect: 'neutral', description: 'Efecto balanceado si los recursos se destinan a infraestructura clave.' }
        ]
      }
    ]
  },
  {
    id: 'inflacion',
    name: 'Inflación y Nivel de Precios',
    shortName: 'Inflación (π)',
    symbol: '🔥',
    category: 'price_labor',
    categoryLabel: 'Variables de Equilibrio',
    color: '#ef4444',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    accentHex: '#dc2626',
    radius: 26,
    orbitRadius: 600,
    orbitSpeed: 0.18,
    initialAngle: 5.9,
    mass: 44,
    cosmicMetaphor: 'La Expansión Térmica de Precios: el sobrecalentamiento monetario o de costos que erosiona el poder de compra de la divisa y distorsiona las señales del mercado.',
    academicDefinition: 'La Inflación es el aumento sostenido y generalizado del nivel de precios de los bienes y servicios existentes en el mercado durante un período. Se mide habitualmente mediante la variación porcentual del Índice de Precios al Consumidor (IPC) o del Deflactor del PIB.',
    equation: '\\pi_t = \\pi_t^e - \\beta(u_t - u_n) + v_t',
    equationBreakdown: [
      { symbol: '\\pi_t', meaning: 'Tasa de inflación observada en el período actual' },
      { symbol: '\\pi_t^e', meaning: 'Expectativas de inflación ancladas por los agentes económicos' },
      { symbol: 'u_t - u_n', meaning: 'Desviación del desempleo respecto a la tasa natural (Curva de Phillips)' },
      { symbol: 'v_t', meaning: 'Shock de oferta exógeno (e.g., alza en precio del petróleo o alimentos)' }
    ],
    keyDeterminants: [
      'Inflación de Demanda: Exceso de gasto agregado frente a la capacidad productiva instalada',
      'Inflación de Costos: Aumento en salarios, materias primas, combustibles o aranceles',
      'Emisión monetaria excesiva sin respaldo en aumento de la producción real ($M \\cdot V = P \\cdot Y$)',
      'Inercia inflacionaria y mecanismos de indexación automática de contratos'
    ],
    transmissionMechanisms: [
      'Erosiona el salario real de los trabajadores, perjudicando desproporcionadamente a los estratos de menores ingresos.',
      'Obliga al Banco Central a elevar su tasa de política monetaria para enfriar el gasto.',
      'Genera incertidumbre en el cálculo económico de las empresas, postergando proyectos de inversión a largo plazo.'
    ],
    connectedNodeIds: ['macrocosmos_core', 'monetaria', 'consumo', 'empleo', 'balanza', 'pib'],
    keyQuestions: [
      {
        id: 'inf_q1',
        question: '¿Por qué la inflación moderada y positiva (ej. 2% anual) es preferible a una inflación del 0% o a la deflación?',
        answer: 'Porque una inflación baja y predecible actúa como lubricante del mercado laboral (facilita ajustes en salarios reales sin necesidad de recortes nominales traumáticos), previene la espiral deflacionaria (donde los consumidores posponen compras esperando precios más bajos) y otorga al Banco Central margen para fijar tasas de interés reales negativas en recesiones sin chocar contra el límite de cero.',
        practicalExample: 'Japón sufrió décadas de estancamiento ("Décadas Perdidas") luchando contra la deflación arraigada en las expectativas de empresas y hogares.',
        analyticalInsight: 'La deflación aumenta el valor real de las deudas (Deflación por Deuda de Irving Fisher), provocando insolvencias masivas.'
      },
      {
        id: 'inf_q2',
        question: '¿Qué es la "Estanflación" y por qué es la pesadilla de los bancos centrales?',
        answer: 'Es la coexistencia simultánea de estancamiento económico (alto desempleo y caída del PIB) con alta inflación. Representa un dilema insoluble para la política monetaria tradicional: si el banco central sube tasas para frenar la inflación, agrava el desempleo; si baja tasas para crear empleo, aviva aún más el fuego de la inflación.',
        practicalExample: 'La crisis del petróleo de 1973 provocada por el embargo de la OPEP, que disparó los costos de la energía y paralizó la producción en Occidente.',
        analyticalInsight: 'La estanflación suele ser provocada por shocks adversos de oferta que desplazan hacia la izquierda la curva de Oferta Agregada.'
      }
    ],
    simulationScenarios: [
      {
        id: 'inf_scen1',
        title: 'Shock de Oferta Global en Materias Primas',
        change: 'Alza del 40% en gas, fertilizantes y petróleo a nivel mundial',
        impacts: [
          { nodeId: 'monetaria', effect: 'increase', description: 'Bancos centrales se ven obligados a endurecer condiciones monetarias.' },
          { nodeId: 'consumo', effect: 'decrease', description: 'La pérdida de salario real deprime las compras no esenciales.' },
          { nodeId: 'pib', effect: 'decrease', description: 'Encarecimiento de insumos reduce el margen productivo de las industrias.' }
        ]
      }
    ]
  },
  {
    id: 'empleo',
    name: 'Empleo y Mercado Laboral',
    shortName: 'Empleo & Trabajo',
    symbol: '👥',
    category: 'price_labor',
    categoryLabel: 'Variables de Equilibrio',
    color: '#84cc16',
    glowColor: 'rgba(132, 204, 22, 0.4)',
    accentHex: '#65a30d',
    radius: 25,
    orbitRadius: 655,
    orbitSpeed: 0.16,
    initialAngle: 0.2,
    mass: 42,
    cosmicMetaphor: 'La Fuerza Cinética de la Población Activa: la energía humana y de talento que transforma el capital y la tecnología en bienes reales.',
    academicDefinition: 'El Mercado Laboral analiza la interacción entre la oferta de trabajo (individuos dispuestos a trabajar a un determinado salario real) y la demanda de trabajo (empresas y Estado que requieren mano de obra). Mide indicadores como la Tasa de Desempleo, la Tasa Global de Participación y la Tasa de Ocupación.',
    equation: 'Ley de Okun: \\Delta u_t = -\\gamma (g_{Y,t} - g_Y^*)',
    equationBreakdown: [
      { symbol: '\\Delta u_t', meaning: 'Variación en puntos porcentuales de la tasa de desempleo' },
      { symbol: 'g_{Y,t}', meaning: 'Tasa de crecimiento real del PIB en el período' },
      { symbol: 'g_Y^*', meaning: 'Tasa de crecimiento potencial requerida para mantener estable el desempleo' },
      { symbol: '\\gamma', meaning: 'Coeficiente de Okun (usualmente entre 0.3 y 0.5)' }
    ],
    keyDeterminants: [
      'Crecimiento económico y dinamismo de la inversión productiva',
      'Rigideces salariales, costos no salariales de contratación y legislación laboral',
      'Descalce de habilidades (Mismatch entre oferta educativa y demanda tecnológica)',
      'Tasa Natural de Desempleo (NAIRU: Tasa de Desempleo no Aceleradora de la Inflación)'
    ],
    transmissionMechanisms: [
      'Un mercado laboral cercano al pleno empleo presiona al alza los salarios nominales.',
      'El incremento salarial por encima del crecimiento de la productividad eleva los costos unitarios de las empresas.',
      'Las familias con empleo formal acceden a financiamiento bancario, multiplicando la demanda agregada.'
    ],
    connectedNodeIds: ['macrocosmos_core', 'pib', 'consumo', 'inflacion', 'ciclo'],
    keyQuestions: [
      {
        id: 'emp_q1',
        question: '¿Cuáles son los tres tipos fundamentales de desempleo en macroeconomía?',
        answer: '1) Desempleo Friccional: Transitorio y voluntario, ocurre mientras los trabajadores buscan un mejor empleo o los recién graduados ingresan al mercado; 2) Desempleo Estructural: Desajuste permanente entre las competencias de los trabajadores y las habilidades que demanda la tecnología moderna o la obsolescencia industrial; 3) Desempleo Cíclico: Causado por la insuficiencia de demanda agregada durante recesiones.',
        practicalExample: 'Un operario de máquinas de escribir que pierde su empleo por la digitalización sufre desempleo estructural; un camarero despedido durante una recesión sufre desempleo cíclico.',
        analyticalInsight: 'La política monetaria y fiscal solo puede eliminar el desempleo cíclico; el estructural requiere educación y reformas de capacitación continua.'
      },
      {
        id: 'emp_q2',
        question: '¿Qué es la "Tasa NAIRU" y qué ocurre si el desempleo cae por debajo de ella?',
        answer: 'La NAIRU (Non-Accelerating Inflation Rate of Unemployment) es la tasa de desempleo compatible con una inflación constante. Si la tasa de desempleo efectiva desciende por debajo de la NAIRU, la escasez de trabajadores desata una puja salarial que obliga a las empresas a subir precios, acelerando la espiral inflacionaria.',
        practicalExample: 'Cuando en épocas de bonanza la tasa de paro llega a mínimos históricos del 3.5%, las empresas ofrecen bonos de contratación que encarecen el costo del servicio.',
        analyticalInsight: 'Los bancos centrales estiman la NAIRU para saber hasta qué punto pueden mantener tasas bajas sin recalentar el mercado laboral.'
      }
    ],
    simulationScenarios: [
      {
        id: 'emp_scen1',
        title: 'Choque de Productividad por Capacitación y Digitalización',
        change: 'Incremento del 10% en la productividad horaria media de los trabajadores',
        impacts: [
          { nodeId: 'pib', effect: 'increase', description: 'Mayor producción con los mismos recursos eleva el PIB potencial.' },
          { nodeId: 'inflacion', effect: 'decrease', description: 'Menores costos laborales unitarios reducen presiones sobre los precios.' },
          { nodeId: 'consumo', effect: 'increase', description: 'Aumentos salariales sostenibles con respaldo en mayor productividad.' }
        ]
      }
    ]
  }
];

export const MACRO_LINKS: MacroLink[] = [
  { sourceId: 'consumo', targetId: 'pib', label: 'Demanda Interna (60%)', flowDescription: 'El gasto de los hogares es el mayor componente del PIB', strength: 5, type: 'flow' },
  { sourceId: 'inversion', targetId: 'pib', label: 'Formación de Capital (20%)', flowDescription: 'La inversión privada expande la capacidad productiva del PIB', strength: 4, type: 'flow' },
  { sourceId: 'fiscal', targetId: 'pib', label: 'Gasto Público (G)', flowDescription: 'El gasto gubernamental inyecta demanda directa al PIB', strength: 4, type: 'flow' },
  { sourceId: 'balanza', targetId: 'pib', label: 'Exportaciones Netas (X-M)', flowDescription: 'El superávit comercial suma al producto nacional', strength: 3, type: 'flow' },
  { sourceId: 'pib', targetId: 'empleo', label: 'Ley de Okun', flowDescription: 'El crecimiento del PIB absorbe mano de obra y reduce el paro', strength: 5, type: 'causal' },
  { sourceId: 'empleo', targetId: 'consumo', label: 'Masa Salarial', flowDescription: 'El ingreso de los trabajadores financia el consumo familiar', strength: 5, type: 'flow' },
  { sourceId: 'impuestos', targetId: 'fiscal', label: 'Recaudación (T)', flowDescription: 'Los tributos nutren el presupuesto del Estado', strength: 5, type: 'flow' },
  { sourceId: 'impuestos', targetId: 'consumo', label: 'Renta Disponible', flowDescription: 'Mayores impuestos reducen el ingreso disponible para gastar', strength: 4, type: 'causal' },
  { sourceId: 'monetaria', targetId: 'inflacion', label: 'Meta de Inflación', flowDescription: 'La tasa de interés calibra las presiones inflacionarias', strength: 5, type: 'policy' },
  { sourceId: 'monetaria', targetId: 'inversion', label: 'Costo del Crédito', flowDescription: 'Tasas altas encarecen el financiamiento de proyectos', strength: 4, type: 'causal' },
  { sourceId: 'monetaria', targetId: 'balanza', label: 'Flujo de Capitales', flowDescription: 'El diferencial de tasas aprecia o deprecia la moneda', strength: 3, type: 'causal' },
  { sourceId: 'inflacion', targetId: 'consumo', label: 'Erosión del Salario Real', flowDescription: 'La inflación merma el poder de compra de las familias', strength: 4, type: 'causal' },
  { sourceId: 'ciclo', targetId: 'pib', label: 'Brecha de Producción', flowDescription: 'Las fases del ciclo modulan las oscilaciones del producto', strength: 4, type: 'equilibrium' },
  { sourceId: 'macrocosmos_core', targetId: 'pib', label: 'Flujo Central', flowDescription: 'Centro de gravedad macroeconómico', strength: 5, type: 'equilibrium' }
];

export const COMETS: Comet[] = [
  // Short Period Comets (Coyuntural Shocks)
  {
    id: 'comet_oil',
    name: 'Cometa Energeticus: Shock Petrolero y de Materias Primas',
    type: 'short_period',
    typeLabel: 'Cometa de Corto Período (Shock Coyuntural)',
    periodLabel: 'Frecuencia: 5 a 10 años',
    cosmicMetaphor: 'Un meteoro incandescente que impacta directamente en la estructura de costos de transporte y producción del universo económico.',
    academicConcept: 'Shock Adverso de Oferta Agregada',
    description: 'Disrupción geopolítica o recortes de producción en los principales cárteles energéticos mundiales que duplican el precio del crudo y gas natural en semanas.',
    color: '#f97316',
    speed: 1.4,
    trajectoryAngle: 35,
    tailLength: 140,
    historicalExamples: [
      'Crisis del Petróleo de 1973 (Embargo de la OPEP)',
      'Guerra de Ucrania de 2022 y crisis del gas en Europa'
    ],
    transmissionChannels: [
      'Alza en costos de logística, fletes, fertilizantes y electricidad',
      'Desplazamiento a la izquierda de la curva de Oferta Agregada de corto plazo',
      'Pérdida en los términos de intercambio para países importadores netos de energía'
    ],
    affectedVariables: [
      { nodeId: 'inflacion', impact: 'positive', explanation: 'Salto repentino en el IPC por encarecimiento de combustibles y transporte.' },
      { nodeId: 'pib', impact: 'negative', explanation: 'Contracción del margen industrial y menor producción agregada.' },
      { nodeId: 'monetaria', impact: 'volatile', explanation: 'Dilema de política monetaria: subir tasas para anclar expectativas o mantenerlas para no asfixiar la actividad.' }
    ],
    keyQuestions: [
      {
        id: 'comet_oil_q1',
        question: '¿Por qué un shock petrolero genera "inflación de costos" y no de demanda?',
        answer: 'Porque el aumento del precio del petróleo no se origina en un exceso de dinero persiguiendo bienes escasos, sino en un encarecimiento súbito del insumo energético transversal a toda la matriz manufacturera y de distribución. Esto reduce la oferta rentable de las empresas a cualquier nivel de precios.',
        practicalExample: 'El aumento del diesel encarece desde el transporte de alimentos del campo a las ciudades hasta el plástico de los envases.',
        analyticalInsight: 'La política monetaria es menos eficiente combatiendo inflación de costos que inflación de demanda.'
      }
    ]
  },
  {
    id: 'comet_pandemic',
    name: 'Cometa Bioticus: Pandemia y Restricciones Sanitarias',
    type: 'short_period',
    typeLabel: 'Cometa de Corto Período (Shock Coyuntural)',
    periodLabel: 'Frecuencia: Evento de Cola (Black Swan)',
    cosmicMetaphor: 'Un eclipse biológico repentino que congela simultáneamente las órbitas de producción física y el contacto humano en todo el cosmos.',
    academicConcept: 'Shock Simultáneo de Oferta y Demanda',
    description: 'Emergencia epidemiológica global que fuerza cuarentenas generalizadas, cierre temporal de fronteras, disrupción de puertos marítimos y rescates fiscales sin precedentes.',
    color: '#ec4899',
    speed: 1.8,
    trajectoryAngle: 125,
    tailLength: 160,
    historicalExamples: [
      'Pandemia de COVID-19 (2020)',
      'Gripe Española (1918-1919)'
    ],
    transmissionChannels: [
      'Parálisis forzosa en sectores de servicios de proximidad (turismo, hotelería, eventos)',
      'Colapso en cadenas globales de suministro de microchips y piezas industriales',
      'Expansión fiscal masiva con transferencias directas de emergencia para sostener ingresos'
    ],
    affectedVariables: [
      { nodeId: 'pib', impact: 'negative', explanation: 'Caída vertical trimestral del producto de magnitud histórica.' },
      { nodeId: 'fiscal', impact: 'positive', explanation: 'Déficits públicos récord para financiar hospitales y subsidios a desempleados.' },
      { nodeId: 'consumo', impact: 'negative', explanation: 'Ahorro forzoso y caída del gasto en servicios presenciales.' }
    ],
    keyQuestions: [
      {
        id: 'comet_pan_q1',
        question: '¿Por qué la respuesta macroeconómica al COVID-19 combinó expansión monetaria y fiscal agresiva?',
        answer: 'Para evitar que un shock transitorio de liquidez se transformara en una ola permanente de quiebras empresariales y desempleo masivo estructural. Los bancos centrales inyectaron liquidez ilimitada para sostener el sistema de pagos mientras los gobiernos asumieron nóminas salariales y transferencias de subsistencia.',
        practicalExample: 'Los programas CARES Act en EE.UU. o los ERTE en España que congelaron despidos temporales.',
        analyticalInsight: 'La posterior reactivación rápida sobre una oferta aún averiada desató la ola inflacionaria global de 2021-2023.'
      }
    ]
  },
  {
    id: 'comet_fx_crisis',
    name: 'Cometa Volatilis: Crisis Cambiaria y Parada Súbita (Sudden Stop)',
    type: 'short_period',
    typeLabel: 'Cometa de Corto Período (Shock Coyuntural)',
    periodLabel: 'Frecuencia: 7 a 12 años en mercados emergentes',
    cosmicMetaphor: 'Una tormenta electromagnética que drena las reservas de combustible de divisas y desvía la trayectoria de la moneda local.',
    academicConcept: 'Parada Súbita de Flujos de Capital y Crisis de Balanza de Pagos',
    description: 'Pérdida abrupta de confianza de inversores internacionales que retiran capitales especulativos en estampida, agotando reservas del Banco Central y forzando megadevaluaciones.',
    color: '#06b6d4',
    speed: 1.6,
    trajectoryAngle: 210,
    tailLength: 150,
    historicalExamples: [
      'Crisis del Tequila en México (1994)',
      'Crisis Asiática de 1997',
      'Crisis del Corralito en Argentina (2001)'
    ],
    transmissionChannels: [
      'Disparo en el riesgo país (spreads soberanos) e imposibilidad de refinanciar deuda externa',
      'Mega-depreciación cambiaria que multiplica la carga de deudas en dólares',
      'Quiebras de empresas endeudadas en moneda foránea pero con ingresos en moneda local'
    ],
    affectedVariables: [
      { nodeId: 'balanza', impact: 'negative', explanation: 'Drenaje masivo de reservas y cierre del crédito internacional.' },
      { nodeId: 'inflacion', impact: 'positive', explanation: 'Hiper-pass-through cambiario a los precios de la canasta básica.' },
      { nodeId: 'inversion', impact: 'negative', explanation: 'Parálisis crediticia y desconfianza absoluta de los mercados.' }
    ],
    keyQuestions: [
      {
        id: 'comet_fx_q1',
        question: '¿Qué es el "Pecado Original" en macroeconomía de países emergentes?',
        answer: 'Es la incapacidad de un país para endeudarse en los mercados internacionales en su propia moneda nacional, viéndose forzado a emitir bonos en dólares o euros. Cuando la moneda local se devalúa, el valor de la deuda pública y privada se dispara automáticamente en moneda local, haciéndola impagable.',
        practicalExample: 'Si un país debe $10,000 millones a $1,000/USD su deuda son 10 billones locales; si la divisa salta a $2,000/USD la deuda se duplica a 20 billones sin haber tomado un solo dólar prestado nuevo.',
        analyticalInsight: 'La acumulación de reservas internacionales y el desarrollo de mercados de deuda en moneda local son el antídoto macroprudencial.'
      }
    ]
  },
  
  // Long Period Comets (Structural Megatrends)
  {
    id: 'comet_ai_rev',
    name: 'Cometa Prometheus: Revolución de la Inteligencia Artificial y Automatización',
    type: 'long_period',
    typeLabel: 'Cometa de Largo Período (Megatendencia Estructural)',
    periodLabel: 'Frecuencia: Onda Larga de Kondratiev (40-60 años)',
    cosmicMetaphor: 'Una estrella de neutrones que viaja lentamente reconfigurando las leyes de gravedad del trabajo cognitivo, el capital y la productividad mundial.',
    academicConcept: 'Salto Tecnológico de Propósito General (GPT - General Purpose Technology)',
    description: 'La adopción masiva de modelos de lenguaje, agentes autónomos y robótica avanzada transforma la función de producción global, elevando la Productividad Total de los Factores mientras reestructura el mercado laboral.',
    color: '#8b5cf6',
    speed: 0.6,
    trajectoryAngle: 80,
    tailLength: 220,
    historicalExamples: [
      'Revolución Industrial y Máquina de Vapor (Siglo XVIII)',
      'Electrificación y Cadena de Montaje (Inicios Siglo XX)',
      'Computación e Internet (Finales Siglo XX)'
    ],
    transmissionChannels: [
      'Reducción drástica en el costo marginal de producción de software, diseño y análisis',
      'Desplazamiento y transformación de empleos cognitivos rutinarios y semi-complejos',
      'Aumento en la participación del capital en el ingreso nacional frente a la participación del trabajo'
    ],
    affectedVariables: [
      { nodeId: 'pib', impact: 'positive', explanation: 'Aumento exponencial del PIB Potencial y la capacidad productiva instalada.' },
      { nodeId: 'empleo', impact: 'volatile', explanation: 'Destrucción de viejos empleos y creación de nuevas ocupaciones de alto valor.' },
      { nodeId: 'inversion', impact: 'positive', explanation: 'Auge masivo de inversiones en centros de datos, energía limpia y semiconductores.' }
    ],
    keyQuestions: [
      {
        id: 'comet_ai_q1',
        question: '¿Qué es la "Paradoja de Solow" y cómo aplica a la era de la Inteligencia Artificial?',
        answer: 'En 1987, el Nobel Robert Solow afirmó: "Se pueden ver las computadoras en todas partes, excepto en las estadísticas de productividad". Las tecnologías de propósito general tardan décadas en reflejarse en los datos agregados de PIB porque las empresas necesitan reorganizar completamente sus flujos de trabajo y capacitar al personal.',
        practicalExample: 'La electricidad se descubrió a finales del siglo XIX, pero las fábricas no aumentaron su productividad real hasta 1920 cuando rediseñaron la planta industrial sin correas centrales de vapor.',
        analyticalInsight: 'La IA podría exhibir una curva en "J" de productividad: estancamiento inicial por costos de transición, seguido de un despegue exponencial.'
      }
    ]
  },
  {
    id: 'comet_green_trans',
    name: 'Cometa Gaia: Transición Energética y Descarbonización Global',
    type: 'long_period',
    typeLabel: 'Cometa de Largo Período (Megatendencia Estructural)',
    periodLabel: 'Frecuencia: Transformación Multisecular',
    cosmicMetaphor: 'Un cometa verde esmeralda que empuja a todos los planetas a renovar su atmósfera energética para evitar el colapso térmico del sistema.',
    academicConcept: 'Internalización de Externalidades Negativas y Capex Verde',
    description: 'Reconversión estructural obligatoria de la matriz energética fósil hacia energías renovables, vehículos eléctricos, hidrógeno verde y mercados de créditos de carbono.',
    color: '#10b981',
    speed: 0.5,
    trajectoryAngle: 300,
    tailLength: 200,
    historicalExamples: [
      'Transición de la madera y biomasa al carbón mineral (Siglo XIX)',
      'Transición del carbón a los hidrocarburos y petróleo (Siglo XX)'
    ],
    transmissionChannels: [
      'Inversión masiva ("Green Capex") en redes eléctricas, almacenamiento en baterías y minerales críticos (Litio, Cobre, Cobalto)',
      '"Greenflation": Presiones de precios transitorias por impuestos al carbono y escasez de metales estratégicos',
      'Depreciación anticipada de "activos varados" (yacimientos petroleros y plantas de carbón obsoletas)'
    ],
    affectedVariables: [
      { nodeId: 'inversion', impact: 'positive', explanation: 'Ciclo inversor público y privado de billones de dólares a 30 años.' },
      { nodeId: 'fiscal', impact: 'positive', explanation: 'Subsidios verdes (como IRA en EE.UU.) y nuevos ingresos por impuestos al carbono.' },
      { nodeId: 'balanza', impact: 'volatile', explanation: 'Cambio radical en la geopolítica comercial de exportadores petroleros vs. exportadores de minerales verdes.' }
    ],
    keyQuestions: [
      {
        id: 'comet_green_q1',
        question: '¿Qué es la "Inflación Verde" (Greenflation)?',
        answer: 'Es el incremento en los costos de producción y precios finales derivado del encarecimiento de materias primas críticas (cobre para turbinas, litio para baterías), aranceles de ajuste en frontera por emisiones de carbono y el cierre anticipado de generación fósil antes de que las renovables tengan capacidad suficiente de respaldo.',
        practicalExample: 'El aumento del precio de los vehículos eléctricos debido a los cuellos de botella en la minería y refinación de níquel y litio.',
        analyticalInsight: 'A largo plazo, las renovables tienen costo marginal casi cero de generación, prometiendo energía mucho más barata y estable en el futuro.'
      }
    ]
  },
  {
    id: 'comet_aging',
    name: 'Cometa Chronos: Envejecimiento Demográfico y Crisis Pensional',
    type: 'long_period',
    typeLabel: 'Cometa de Largo Período (Megatendencia Estructural)',
    periodLabel: 'Frecuencia: Transición Demográfica Gradual',
    cosmicMetaphor: 'Un cuerpo celeste vetusto cuya gravedad ralentiza la rotación productiva y aumenta la demanda de escudos asistenciales de salud y jubilación.',
    academicConcept: 'Inversión de la Pirámide Poblacional y Tasa de Dependencia',
    description: 'Caída sostenida en las tasas de natalidad acompañada del aumento en la esperanza de vida, reduciendo la proporción de trabajadores activos por cada jubilado en el mundo desarrollado.',
    color: '#94a3b8',
    speed: 0.4,
    trajectoryAngle: 170,
    tailLength: 180,
    historicalExamples: [
      'Invierno demográfico en Japón (1990 - Presente)',
      'Envejecimiento acelerado de la Unión Europea y China (2020 - 2050)'
    ],
    transmissionChannels: [
      'Presión explosiva sobre el gasto fiscal en pensiones públicas y atención médica especializada',
      'Escasez estructural de mano de obra en sectores asistenciales, construcción y manufactura',
      'Caída en la tasa natural de interés de equilibrio ($r^*$) debido al elevado ahorro de cohortes mayores'
    ],
    affectedVariables: [
      { nodeId: 'fiscal', impact: 'negative', explanation: 'Déficits estructurales crecientes en sistemas de pensiones de reparto.' },
      { nodeId: 'empleo', impact: 'negative', explanation: 'Contracción de la Población Económicamente Activa (PEA).' },
      { nodeId: 'pib', impact: 'negative', explanation: 'Menor crecimiento potencial salvo que la productividad por trabajador se dispare.' }
    ],
    keyQuestions: [
      {
        id: 'comet_age_q1',
        question: '¿Por qué el envejecimiento poblacional amenaza la sostenibilidad de los sistemas pensionales de reparto?',
        answer: 'Porque los sistemas de reparto tradicionales dependen de que haya entre 4 y 6 trabajadores activos cotizando para financiar la pensión de cada jubilado. Al descender esta relación a 1.5 o 1 trabajador por jubilado, los aportes son matemáticamente insuficientes, obligando a los gobiernos a subsidiar con deuda, subir la edad de jubilación o recortar el monto de los beneficios.',
        practicalExample: 'Las sucesivas reformas pensionales en Francia e Italia para elevar la edad de retiro a pesar de protestas sociales.',
        analyticalInsight: 'La inmigración calificada y la automatización con IA son las dos principales vías para compensar el déficit de mano de obra.'
      }
    ]
  }
];

export const SHOCK_EVENTS: ShockEvent[] = [
  {
    id: 'shock_fiscal_exp',
    title: '🚀 Gran Estímulo Fiscal Post-Crisis',
    type: 'fiscal_expansion',
    description: 'El gobierno aprueba un paquete masivo de infraestructura y transferencias directas equivalente al 5% del PIB.',
    affectedNodes: [
      { nodeId: 'fiscal', multiplier: 1.4, status: 'expand' },
      { nodeId: 'pib', multiplier: 1.25, status: 'expand' },
      { nodeId: 'consumo', multiplier: 1.2, status: 'expand' },
      { nodeId: 'inflacion', multiplier: 1.15, status: 'expand' }
    ]
  },
  {
    id: 'shock_rate_hike',
    title: '🛑 Choque Monetario Restrictivo (Hawkish)',
    type: 'interest_hike',
    description: 'El Banco Central sube de emergencia 300 puntos básicos la tasa de interés para aplastar expectativas inflacionarias.',
    affectedNodes: [
      { nodeId: 'monetaria', multiplier: 1.5, status: 'expand' },
      { nodeId: 'inversion', multiplier: 0.75, status: 'contract' },
      { nodeId: 'consumo', multiplier: 0.85, status: 'contract' },
      { nodeId: 'inflacion', multiplier: 0.7, status: 'contract' }
    ]
  },
  {
    id: 'shock_oil_surge',
    title: '🔥 Impacto del Cometa Petrolero (Shock de Costos)',
    type: 'oil_shock',
    description: 'Corte en suministros de gas y crudo genera un shock de estanflación en el mercado.',
    affectedNodes: [
      { nodeId: 'inflacion', multiplier: 1.45, status: 'turbulent' },
      { nodeId: 'pib', multiplier: 0.85, status: 'contract' },
      { nodeId: 'balanza', multiplier: 0.8, status: 'contract' }
    ]
  },
  {
    id: 'shock_ai_boom',
    title: '🧠 Despegue Tecnológico de la IA',
    type: 'ai_revolution',
    description: 'Salto cuántico en algoritmos eleva la productividad total de los factores y atrae capitales de riesgo globales.',
    affectedNodes: [
      { nodeId: 'inversion', multiplier: 1.4, status: 'expand' },
      { nodeId: 'pib', multiplier: 1.3, status: 'expand' },
      { nodeId: 'empleo', multiplier: 1.1, status: 'turbulent' }
    ]
  }
];

export { QUIZ_QUESTIONS, QUIZ_BLOCKS, QUIZ_BLOCK_METADATA } from './quizDatabase';

