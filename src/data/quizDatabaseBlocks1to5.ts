import { QuizQuestion, QuizBlock } from '../types/macrocosmos';

export const QUIZ_QUESTIONS_BLOCKS_1_TO_5: QuizQuestion[] = [
  // ==========================================
  // BLOQUE 1: Preguntas 1 - 20 (Fundamentos, Escuelas del Pensamiento y Actividad Económica)
  // ==========================================
  {
    id: 'q1',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '1) Es un enfoque de la teoría económica que estudia los indicadores globales del proceso económico, haciendo énfasis en variables globales',
    options: [
      'Macroeconomía',
      'Economía',
      'Microeconomía',
      'Globalización',
      'Comercio internacional'
    ],
    correctIndex: 0,
    explanation: 'La Macroeconomía analiza los grandes agregados económicos (PIB, empleo, inflación, balanza de pagos) a nivel global y nacional.',
    relatedNodeId: 'macrocosmos_core'
  },
  {
    id: 'q2',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '2) Es una variable global de la macroeconomía',
    options: [
      'El dinero',
      'Los gastos',
      'Nivel total de empleo',
      'Los proveedores',
      'Cotizaciones'
    ],
    correctIndex: 2,
    explanation: 'El nivel total de empleo es una variable macroeconómica agregada que mide el uso total del factor trabajo en la economía.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q3',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '3) Es el análisis y control de los factores que permiten incrementar a largo plazo la producción, la renta o los indicadores económicos de una región determinada.',
    options: [
      'Análisis económico',
      'Crecimiento económico',
      'Producto interno bruto',
      'política monetaria',
      'Crecimiento estructural'
    ],
    correctIndex: 1,
    explanation: 'El crecimiento económico es el aumento sostenido de la producción de bienes, servicios y renta a lo largo del tiempo.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q4',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '4) Este toma en cuenta el desempleo como una de las mayores preocupaciones de esta rama de la economía, por lo que requiere de estrategias adecuadas de medición y comprensión del fenómeno, para poderlo atajar correctamente.',
    options: [
      'Mercado laboral',
      'Mercado de mano de obra',
      'Mercado de trabajo y desocupación',
      'Indicador PEA',
      'Indicador de empleo'
    ],
    correctIndex: 2,
    explanation: 'El mercado de trabajo y desocupación analiza las causas, dinámicas y políticas para mitigar el desempleo involuntario.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q5',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '5) En esta se requiere el estudio de los distintos enfoques internacionales de la economía, como el proteccionismo o los tipos de cambio',
    options: [
      'Economía internacional',
      'Economía global',
      'Mercado internacional',
      'Mercado global',
      'Economía mixta'
    ],
    correctIndex: 0,
    explanation: 'La economía internacional estudia las relaciones comerciales, financieras, tipos de cambio y políticas comerciales entre países.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q6',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '6) Son los instrumentos de control del dinero ,son las herramientas principales con que un país o una coalición de gobiernos pueden enfrentar el tema macroeconómico para incidir en la producción y en el empleo.',
    options: [
      'Política financiera',
      'política económica',
      'política de capitales',
      'política de activos corrientes',
      'Política monetaria'
    ],
    correctIndex: 4,
    explanation: 'La política monetaria utiliza las tasas de interés, operaciones de mercado abierto y el encaje para regular la liquidez y la actividad económica.',
    relatedNodeId: 'monetaria'
  },
  {
    id: 'q7',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '7) Esta escuela trataba de aportar una visión sobre los problemas morales que acontecían a la sociedad, nunca vistos hasta entonces.',
    options: [
      'Escuela mercantilista',
      'Escuela de Salamanca',
      'Escuela fisiócrata',
      'Escuela clásica',
      'Escuela Marxista'
    ],
    correctIndex: 1,
    explanation: 'La Escuela de Salamanca (siglo XVI) introdujo reflexiones morales y jurídicas sobre el interés, la usura, el precio justo y la teoría monetaria.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q8',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '8) Esta escuela centraba sus estudios en la riqueza de los factores de producción. Entre estos, la mano de obra, los recursos naturales y el capital.',
    options: [
      'Escuela de Salamanca',
      'Escuela fisiócrata',
      'Escuela mercantilista',
      'Escuela clásica',
      'Escuela Marxista'
    ],
    correctIndex: 3,
    explanation: 'La Escuela Clásica (Adam Smith, David Ricardo) estudió la generación de riqueza a partir del trabajo, la tierra y el capital.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q9',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '9) Esta escuela centraba todos sus estudios en la oposición al mercantilismo mediante la aplicación de la ley natural. Una escuela muy relacionada con el liberalismo, empoderando el concepto “Laissez Faire”.',
    options: [
      'Escuela mercantilista',
      'Escuela clásica',
      'Escuela Marxista',
      'Escuela fisiócrata',
      'Escuela de Salamanca'
    ],
    correctIndex: 3,
    explanation: 'La Escuela Fisiócrata fundamentó el orden natural y acuñó el principio de "Laissez faire, laissez passer" frente a la intervención estatal.',
    relatedNodeId: 'macrocosmos_core'
  },
  {
    id: 'q10',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '10) En esta escuela se potencian aún más el concepto “Laissez Faire”, aportando su validez con la influencia de las leyes de libre mercado y de oferta y demanda.',
    options: [
      'Escuela Marxista',
      'Escuela fisiócrata',
      'Escuela de Salamanca',
      'Escuela clásica',
      'Escuela mercantilista'
    ],
    correctIndex: 3,
    explanation: 'La Escuela Clásica consolidó el libre mercado y la autorregulación mediante las leyes de oferta y demanda.',
    relatedNodeId: 'macrocosmos_core'
  },
  {
    id: 'q11',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '11) En esta escuela su mayor aporte, se encuentra en la teoría del valor-trabajo, diseñada por Marx.',
    options: [
      'Escuela fisiócrata',
      'Escuela de Salamanca',
      'Escuela clásica',
      'Escuela mercantilista',
      'Escuela Marxista'
    ],
    correctIndex: 4,
    explanation: 'La Escuela Marxista formuló la teoría del valor-trabajo para fundamentar el concepto de plusvalía y explotación.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q12',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '12) Esta escuela centra sus estudios en el desarrollo de la teoría microeconómica',
    options: [
      'Escuela Keynesiana',
      'Escuela Austriaca',
      'Escuela neoclásica',
      'Escuela monetarista',
      'Escuela marginalista'
    ],
    correctIndex: 2,
    explanation: 'La Escuela Neoclásica formalizó el análisis microeconómico moderno basado en la conducta de agentes racionales y el equilibrio de mercado.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q13',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '13) Esta escuela trató de aportar nuevos puntos de vista para la macroeconomía, seleccionando hipótesis de la escuela marginalista.',
    options: [
      'Escuela Austriaca',
      'Escuela neoclásica',
      'Escuela Keynesiana',
      'Escuela monetarista',
      'Escuela marginalista'
    ],
    correctIndex: 2,
    explanation: 'La Escuela Keynesiana redefinió la macroeconomía incorporando elementos marginalistas como la propensión marginal al consumo y la eficiencia del capital.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q14',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '14) Es una escuela que se opone a la utilización de métodos de ciencias naturales para el estudio de las acciones humanas.',
    options: [
      'Escuela neoclásica',
      'Escuela Austriaca',
      'Escuela Keynesiana',
      'Escuela monetarista',
      'Escuela marginalista'
    ],
    correctIndex: 1,
    explanation: 'La Escuela Austriaca sostiene el enfoque praxeológico (deducción lógica de la acción humana) rechazando el empirismo mecánico.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q15',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '15) Es una escuela puesta en duda, debido a que algunos investigadores aluden a que realmente tan solo es una síntesis de escuelas pasadas y de la que forman parte varios economistas, entre ellos Marshall.',
    options: [
      'Escuela Austriaca',
      'Escuela Keynesiana',
      'Escuela monetarista',
      'Escuela marginalista',
      'Escuela neoclásica'
    ],
    correctIndex: 4,
    explanation: 'Alfred Marshall y la síntesis Neoclásica fusionaron las teorías de costos clásicas con la utilidad marginal.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q16',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '16) Esta escuela debe su nombre a que esta escuela se ocupó del estudio de los efectos del dinero sobre la economía en general.',
    options: [
      'Escuela monetarista',
      'Escuela Austriaca',
      'Escuela Keynesiana',
      'Escuela marginalista',
      'Escuela neoclásica'
    ],
    correctIndex: 0,
    explanation: 'La Escuela Monetarista (liderada por Milton Friedman) enfatiza que las variaciones de la masa monetaria guían el nivel de precios y la actividad.',
    relatedNodeId: 'monetaria'
  },
  {
    id: 'q17',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '17) Este se refiere al grado de uso de la capacidad productiva de un país o región.',
    options: [
      'Nivel de actividad económica',
      'PIB',
      'IGAE',
      'PEA',
      'Tasa de empleo'
    ],
    correctIndex: 0,
    explanation: 'El nivel de actividad económica representa la intensidad con la que se emplean los recursos productivos en un período.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q18',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '18) El nivel de actividad económica se puede medir de diversas maneras, como:',
    options: [
      'PIB e IGAE',
      'Las inversiones',
      'La oferta',
      'La demanda',
      'La oferta y la demanda agregada'
    ],
    correctIndex: 0,
    explanation: 'El PIB y el IGAE son los indicadores agregados fundamentales para medir el volumen de actividad económica.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q19',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '19) Es la suma del valor de todos los bienes y servicios producidos en un país durante un período específico.',
    options: [
      'PAE',
      'PIB',
      'La demanda',
      'La balanza comercial',
      'La balanza de pagos'
    ],
    correctIndex: 1,
    explanation: 'El Producto Interno Bruto (PIB) cuantifica el valor monetario de la producción final dentro de las fronteras nacionales.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q20',
    blockNumber: 1,
    blockTitle: 'Bloque 1: Fundamentos y Escuelas del Pensamiento',
    question: '20) Es un indicador que mide la evolución del sector real de la economía en el corto plazo.',
    options: [
      'PAE',
      'La balanza comercial',
      'La balanza de pagos',
      'IGAE',
      'Tasa de empleo'
    ],
    correctIndex: 3,
    explanation: 'El IGAE (Indicador Global de la Actividad Económica) ofrece una lectura mensual anticipada sobre el comportamiento del sector real.',
    relatedNodeId: 'pib'
  },

  // ==========================================
  // BLOQUE 2: Preguntas 21 - 40 (Empleo, Sector Externo, Balanza de Pagos y Finanzas Públicas)
  // ==========================================
  {
    id: 'q21',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '21) Este mide el porcentaje de la población que está desempleada y buscando activamente empleo.',
    options: [
      'PEA',
      'IGAE',
      'Tasa de desempleo',
      'La balanza comercial',
      'La balanza de pagos'
    ],
    correctIndex: 2,
    explanation: 'La tasa de desempleo calcula la proporción de desocupados abiertos con respecto a la Población Económicamente Activa.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q22',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '22) Este se refiere al porcentaje de la población en edad de trabajar que está empleada',
    options: [
      'La balanza comercial',
      'La balanza de pagos',
      'PAE',
      'IGAE',
      'Tasa de empleo'
    ],
    correctIndex: 4,
    explanation: 'La tasa de empleo (u ocupación) mide cuántas personas en edad de laborar se encuentran efectivamente trabajando.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q23',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '23) Esta incluye a las personas que están trabajando y a las que están desempleadas pero buscando empleo.',
    options: [
      'La balanza comercial',
      'PEA',
      'La balanza de pagos',
      'PAE',
      'IGAE'
    ],
    correctIndex: 1,
    explanation: 'La Población Económicamente Activa (PEA) reúne la oferta total de mano de obra (ocupados y desocupados que buscan empleo).',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q24',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '24) Este puede verse afectado por factores como la demanda, la oferta, la inversión, las políticas gubernamentales, y eventos externos como crisis económicas o desastres naturales.',
    options: [
      'Nivel de actividad económica',
      'Evaluar el crecimiento',
      'La balanza comercial',
      'La deuda externa',
      'La balanza de pagos'
    ],
    correctIndex: 0,
    explanation: 'El nivel de actividad económica responde a choques de oferta, fluctuaciones en la demanda agregada y políticas públicas.',
    relatedNodeId: 'ciclo'
  },
  {
    id: 'q25',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '25) La medición del nivel de actividad económica es fundamental para',
    options: [
      'La deuda externa',
      'La balanza de pagos',
      'Evaluar su crecimiento',
      'Nivel de actividad económica',
      'La balanza comercial'
    ],
    correctIndex: 2,
    explanation: 'Monitorear la actividad económica permite evaluar la tasa de crecimiento real del país y orientar decisiones públicas y privadas.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q26',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '26) Estos son indicadores económicos clave para evaluar la salud de una economía en el contexto internacional.',
    options: [
      'PEA y PIB',
      'La tasa de empleo',
      'La tasa de empleo y desempleo',
      'El IGAE',
      'La balanza comercial, la balanza de pagos y la deuda externa'
    ],
    correctIndex: 4,
    explanation: 'La balanza de pagos, la balanza comercial y la deuda externa miden la solvencia, competitividad y estabilidad financiera exterior.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q27',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '27) Mide la diferencia entre las exportaciones e importaciones de un país. Un superávit comercial indica que las exportaciones superan a las importaciones, mientras que un déficit indica lo contrario.',
    options: [
      'La deuda externa',
      'La balanza de pagos',
      'Balanza comercial',
      'Evaluar su crecimiento',
      'Nivel de actividad económica'
    ],
    correctIndex: 2,
    explanation: 'La balanza comercial cuantifica el saldo neto del intercambio de mercancías y servicios con el exterior (X - M).',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q28',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '28) Es un registro más amplio que la balanza comercial. Incluye la cuenta corriente (exportaciones, importaciones, ingresos y transferencias), la cuenta de capital (movimientos de capital y reservas) y la cuenta financiera (transacciones de activos y pasivos).',
    options: [
      'La deuda externa',
      'Balanza de pagos',
      'Balanza comercial',
      'Evaluar su crecimiento',
      'Nivel de actividad económica'
    ],
    correctIndex: 1,
    explanation: 'La balanza de pagos registra todas las transacciones económicas y financieras entre residentes y no residentes.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q29',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '29) Esta representa la obligación de un país con acreedores extranjeros. Incluye préstamos, inversiones y otros tipos de deuda',
    options: [
      'Balanza de pagos',
      'Balanza comercial',
      'Evaluar su crecimiento',
      'Nivel de actividad económica',
      'Deuda externa'
    ],
    correctIndex: 4,
    explanation: 'La deuda externa comprende los pasivos financieros totales contraídos con entidades y prestamistas del exterior.',
    relatedNodeId: 'deuda'
  },
  {
    id: 'q30',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '30) Un déficit en la cuenta corriente puede requerir más préstamos externos, aumentando la deuda. Esto es una relación de los indicadores',
    options: [
      'PIB e IGAE',
      'Balanza de pagos y deuda externa',
      'PEA e IGAE',
      'Evaluación de crecimiento y nivel de actividad económica',
      'Deuda externa y mercado de valores'
    ],
    correctIndex: 1,
    explanation: 'Un déficit en la cuenta corriente debe financiarse con flujos de capital o con endeudamiento externo.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q31',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '31) Un déficit comercial prolongado puede contribuir a la deuda externa, ya que el país necesitará importar más de lo que exporta. Esto es una relación de los indicadores',
    options: [
      'Balanza de pagos y deuda externa',
      'Balanza comercial y deuda externa',
      'PEA e IGAE',
      'Evaluación de crecimiento y nivel de actividad económica',
      'Deuda externa y mercado de valores'
    ],
    correctIndex: 1,
    explanation: 'La brecha sostenida entre importaciones mayores a exportaciones requiere financiamiento continuo en divisas.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q32',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '32) Su importancia se da ya que proporciona información sobre la competitividad de un país en el mercado internacional.',
    options: [
      'Balanza de pagos',
      'Evaluar su crecimiento',
      'Nivel de actividad económica',
      'Deuda externa',
      'Balanza comercial'
    ],
    correctIndex: 4,
    explanation: 'El saldo comercial refleja la capacidad de los productos y servicios del país para competir con el resto del mundo.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q33',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '33) Su importancia deriva de que refleja la capacidad de un país para financiar sus transacciones internacionales.',
    options: [
      'Evaluar su crecimiento',
      'Nivel de actividad económica',
      'Balanza de pago',
      'Deuda externa',
      'Balanza comercial'
    ],
    correctIndex: 2,
    explanation: 'La balanza de pagos resume la liquidez internacional y la capacidad de pago del país en moneda extranjera.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q34',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '34) Su importancia radica en que nos Indica la capacidad de un país para cumplir con sus obligaciones financieras internacionales',
    options: [
      'Evaluar su crecimiento',
      'Nivel de actividad económica',
      'Balanza de pago',
      'Deuda externa',
      'Balanza comercial'
    ],
    correctIndex: 3,
    explanation: 'El análisis de la deuda externa evalúa la solvencia crediticia y el riesgo soberano de la nación.',
    relatedNodeId: 'deuda'
  },
  {
    id: 'q35',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '35) Este ocurre cuando los ingresos de un país, empresa o individuo son mayores que sus gastos.',
    options: [
      'Gasto social',
      'Superávit',
      'Gasto económico',
      'Gasto nacional',
      'Déficit'
    ],
    correctIndex: 1,
    explanation: 'El superávit es el saldo positivo donde los ingresos corrientes exceden a las erogaciones totales.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q36',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '36) Este ocurre cuando los gastos superan los ingresos.',
    options: [
      'Gasto social',
      'Superávit',
      'Gasto económico',
      'Gasto nacional',
      'Déficit'
    ],
    correctIndex: 4,
    explanation: 'El déficit representa el saldo negativo resultante cuando los gastos superan los ingresos disponibles.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q37',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '37) En el contexto de la balanza comercial, un superávit significa que',
    options: [
      'Las importaciones superan las exportaciones',
      'Las exportaciones superan las importaciones.',
      'El PIB supera las exportaciones',
      'El IGAE supera las importaciones',
      'El IGAE y PIB, supera las importaciones y exportaciones'
    ],
    correctIndex: 1,
    explanation: 'Superávit comercial = Exportaciones (X) > Importaciones (M).',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q38',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '38) En el contexto de la balanza comercial, un déficit significa que',
    options: [
      'El PIB supera las exportaciones',
      'El IGAE supera las importaciones',
      'Las importaciones superan las exportaciones',
      'Las importaciones superan a la deuda externa',
      'El IGAE y PIB, supera las importaciones y exportaciones'
    ],
    correctIndex: 2,
    explanation: 'Déficit comercial = Importaciones (M) > Exportaciones (X).',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q39',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '39) Un superávit en la balanza comercial impacta positivamente en la economía ya que puede aumentar',
    options: [
      'El gasto publico',
      'El PIB',
      'El gasto corriente',
      'El financiamiento',
      'El tipo de cambio'
    ],
    correctIndex: 1,
    explanation: 'Dado que las exportaciones netas forman parte del PIB (PIB = C + I + G + XN), un superávit eleva el producto agregado.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q40',
    blockNumber: 2,
    blockTitle: 'Bloque 2: Empleo, Balanza de Pagos y Sector Externo',
    question: '40) Un superávit en el sector público puede ser utilizado para reducir la deuda pública o para',
    options: [
      'Crear valor',
      'Financiar inversiones',
      'Reducir costos',
      'Reducir gastos',
      'Financiar costos administrativos'
    ],
    correctIndex: 1,
    explanation: 'Los fondos superavitarios del Estado pueden destinarse a pagar pasivos o a financiar inversiones públicas productivas.',
    relatedNodeId: 'fiscal'
  },

  // ==========================================
  // BLOQUE 3: Preguntas 41 - 60 (Tipos de Cambio, Tasas, Ahorro y Teoría del Consumo)
  // ==========================================
  {
    id: 'q41',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '41) Un déficit en el sector público puede incrementar',
    options: [
      'El tipo de cambio',
      'La Deuda publica',
      'Los flujos de gastos',
      'Los flujos de inversión',
      'La deuda'
    ],
    correctIndex: 1,
    explanation: 'El déficit fiscal persistente obliga al gobierno a emitir valores soberanos, elevando la deuda pública.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q42',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '42) Este se refiere a la relación entre dos monedas y es un indicador clave para la inversión, especialmente en mercados internacionales.',
    options: [
      'Flujos de inversión',
      'Riesgo cambiario',
      'Valoración de activos',
      'Compra - venta',
      'Tipo de cambio'
    ],
    correctIndex: 4,
    explanation: 'El tipo de cambio determina la equivalencia relativa entre la moneda nacional y las divisas extranjeras.',
    relatedNodeId: 'tipo_cambio'
  },
  {
    id: 'q43',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '43) Aquí los tipos de cambio influyen en la decisión de invertir en mercados extranjeros, ya que determinan el valor de las ganancias en moneda local.',
    options: [
      'Compra - venta',
      'Tipo de cambio',
      'Flujos de inversión',
      'Valoración de activos',
      'Riesgo cambiario'
    ],
    correctIndex: 2,
    explanation: 'Los flujos de inversión transfronteriza dependen directamente de la rentabilidad esperada convertida a moneda local.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q44',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '44) Son las fluctuaciones del tipo de cambio pueden generar incertidumbre y riesgo para los inversores que invierten en mercados extranjeros.',
    options: [
      'Compra - venta',
      'Tipo de cambio',
      'Riesgo cambiario',
      'Flujos de inversión',
      'Valoración de activos'
    ],
    correctIndex: 2,
    explanation: 'El riesgo cambiario es la posibilidad de merma en el valor de una inversión debido a variaciones imprevistas de las divisas.',
    relatedNodeId: 'tipo_cambio'
  },
  {
    id: 'q45',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '45) En este rubro el tipo de cambio puede afectar el valor de los activos financieros, como acciones, bonos o fondos de inversión, especialmente aquellos que cotizan en moneda extranjera.',
    options: [
      'Compra - venta',
      'Tipo de cambio',
      'Riesgo cambiario',
      'valoración de activos',
      'Flujos de inversión'
    ],
    correctIndex: 3,
    explanation: 'La valoración de activos denominados en moneda extranjera fluctúa inmediatamente ante movimientos del tipo de cambio.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q46',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '46) Este se expresa como la cantidad de una moneda que se necesita para comprar una unidad de otra moneda',
    options: [
      'Riesgo cambiario',
      'valoración de activos',
      'Flujos de inversión',
      'Tipo de cambio',
      'Compra – venta'
    ],
    correctIndex: 3,
    explanation: 'El tipo de cambio nominal es el precio relativo de una unidad de moneda extranjera en términos de moneda local.',
    relatedNodeId: 'tipo_cambio'
  },
  {
    id: 'q47',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '47) Es una tasa de interés de referencia que se utiliza para calcular el rendimiento de instrumentos financieros en México.',
    options: [
      'La TIIE',
      'UDIS',
      'ROI',
      'VPN',
      'VF'
    ],
    correctIndex: 0,
    explanation: 'La Tasa de Interés Interbancaria de Equilibrio (TIIE) determinada por Banxico es la tasa de referencia rectora del sistema financiero mexicano.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q48',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '48) Son una unidad de cuenta que se utiliza para calcular el valor de ciertos instrumentos financieros en México, como préstamos hipotecarios y bonos .',
    options: [
      'La TIIE',
      'ROI',
      'VPN',
      'VF',
      'Las UDIS'
    ],
    correctIndex: 4,
    explanation: 'Las Unidades de Inversión (UDIS) son unidades de valor referenciadas al Índice Nacional de Precios al Consumidor.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q49',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '49) Esta entidad determina el tipo de cambio "FIX" basado en un promedio de cotizaciones del mercado cambiario al mayoreo en un país determinado',
    options: [
      'Banco mundial',
      'Banco de México',
      'COPARMEX',
      'IPAB',
      'Banco de inversiones'
    ],
    correctIndex: 1,
    explanation: 'El Banco de México (Banxico) determina y publica el tipo de cambio FIX para solventar obligaciones en moneda extranjera.',
    relatedNodeId: 'monetaria'
  },
  {
    id: 'q50',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '50) Este puede referirse a varios conceptos diferentes, incluyendo la tasa de ahorro personal o la tasa de ahorro nacional.',
    options: [
      'PIB',
      'Indicador de inversiones',
      'TIR',
      'TIEE',
      'El indicador de ahorro'
    ],
    correctIndex: 4,
    explanation: 'Los indicadores de ahorro comprenden las mediciones de la tasa de ahorro privado, público y nacional.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q51',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '51) Este indicador, publicado por el INEGI, proporciona información sobre el ahorro bruto de la economía, que representa la parte de la producción nacional que no se consume.',
    options: [
      'PIB',
      'Indicador de inversiones',
      'TIR',
      'TIEE',
      'ITAB'
    ],
    correctIndex: 4,
    explanation: 'El ITAB (Indicador Trimestral del Ahorro Bruto) elaborado por el INEGI mide la formación bruta de ahorro nacional.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q52',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '52) Este refleja la capacidad de la economía para financiar inversiones y crecimiento futuro.',
    options: [
      'Ahorro Bruto como Porción del PIB',
      'Ahorro Neto como Porción del PIB',
      'Ahorro como Porción del PIB',
      'Inversión Bruta como Porción del PIB',
      'inversión Neta como Porción del PIB'
    ],
    correctIndex: 0,
    explanation: 'El ratio de ahorro bruto sobre el PIB señala qué porcentaje de la renta nacional está disponible para inversión productiva.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q53',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '53) Este indicador se utiliza para medir el rendimiento de los fondos de pensiones y se considera un factor importante para el crecimiento del ahorro para el retiro, según la Comisión Nacional del Sistema de Ahorro para el Retiro.',
    options: [
      'PIB',
      'Indicador de inversiones',
      'TIR',
      'TIEE',
      'IRN'
    ],
    correctIndex: 4,
    explanation: 'El IRN (Índice de Rendimiento Neto) de la CONSAR evalúa el desempeño neto de las SIEFOREs descontando comisiones.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q54',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '54) Este indicador se utiliza en el ámbito de las compras empresariales para medir el ahorro generado por las negociaciones con proveedores, según Mercado electrónico',
    options: [
      'PIB',
      'Indicador de inversiones',
      'TIR',
      'TIEE',
      'Saving en compras'
    ],
    correctIndex: 4,
    explanation: 'El "saving" o ahorro en compras mide la optimización de costos lograda en la negociación de contratos con proveedores.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q55',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '55) Este se refiere a la acción de utilizar productos, bienes o servicios para satisfacer necesidades o deseos.',
    options: [
      'La economía',
      'El crecimiento económico',
      'El ahorro',
      'El gasto',
      'El consumo'
    ],
    correctIndex: 4,
    explanation: 'El consumo es el acto de aplicar bienes y servicios a la satisfacción inmediata de necesidades humanas.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q56',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '56) En esta disciplina, el consumo es la fase final de un proceso productivo, donde los bienes y servicios son puestos a disposición del consumidor.',
    options: [
      'El ahorro',
      'El crecimiento económico',
      'Economía',
      'El gasto',
      'El consumo'
    ],
    correctIndex: 2,
    explanation: 'En la ciencia económica, el consumo cierra el circuito económico que inicia con la producción y distribución.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q57',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '57) Su función principal es satisfacer necesidades y, en algunos casos, deseos, impulsando la actividad económica y el crecimiento.',
    options: [
      'El ahorro',
      'El crecimiento económico',
      'Economía',
      'El consumo',
      'El gasto'
    ],
    correctIndex: 3,
    explanation: 'El consumo representa la mayor fracción de la demanda agregada y el motor vital de la actividad empresarial.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q58',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '58) El consumo es un motor clave de la economía, ya que genera demanda y crea oportunidades para la producción y el empleo, esto es impulsa',
    options: [
      'El ahorro',
      'El crecimiento económico',
      'La economía',
      'El consumo',
      'El gasto'
    ],
    correctIndex: 1,
    explanation: 'El gasto en consumo activa las órdenes de producción y la contratación laboral, impulsando el crecimiento económico.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q59',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '59) Un alto nivel de consumo, junto con la inversión y el ahorro, contribuye a',
    options: [
      'Gasto publico',
      'Al ahorro',
      'La inversión',
      'Al desarrollo',
      'crecimiento económico'
    ],
    correctIndex: 4,
    explanation: 'La combinación equilibrada entre consumo dinámico e inversión productiva genera crecimiento económico sostenible.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q60',
    blockNumber: 3,
    blockTitle: 'Bloque 3: Tipos de Cambio, Tasas, Ahorro y Consumo',
    question: '60) En esencia, esta teoría plantea que las personas tienden a gastar más cuando son jóvenes y sus ingresos son bajos, y a ahorrar más cuando son adultos y sus ingresos son altos, para poder mantener su consumo durante la jubilación.',
    options: [
      'Teoría económica',
      'Teoría Keynesiana',
      'Teoría mercantilista',
      'Teoría del ciclo de vida',
      'Teoría del gasto'
    ],
    correctIndex: 3,
    explanation: 'La Teoría del Ciclo de Vida (Modigliani) postula que los individuos suavizan su consumo a lo largo de su vida ahorrando en la madurez.',
    relatedNodeId: 'ahorro'
  },

  // ==========================================
  // BLOQUE 4: Preguntas 61 - 80 (Ciclo de Vida, Seguridad Social e Instrumentos de Inversión)
  // ==========================================
  {
    id: 'q61',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '61) La teoría del ciclo de vida postula que los individuos ajustan sus ingresos y consumo a lo largo de su vida, esto es ajustan',
    options: [
      'Gastos y costos',
      'Inversiones y ahorro',
      'Ingresos y consumo',
      'Capital e inversión',
      'Déficit y superávit'
    ],
    correctIndex: 2,
    explanation: 'Los agentes planifican sus decisiones de ahorro y endeudamiento para equilibrar el consumo con los ingresos esperados de toda la vida.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q62',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '62) En la teoría del ciclo de vida este juega un papel importante ya que permite a las personas mantener su nivel de consumo durante la jubilación, cuando sus ingresos laborales disminuyen.',
    options: [
      'El gasto',
      'El costo',
      'La inversión',
      'El capital',
      'El ahorro'
    ],
    correctIndex: 4,
    explanation: 'El ahorro acumulado en la etapa activa permite financiar el consumo vital cuando cesan los ingresos por trabajo.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q63',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '63) La teoría del ciclo de vida se basa en la idea de que las personas buscan maximizar su bienestar a lo largo de su vida, considerando tanto su consumo actual como su consumo futuro, esto es denominado',
    options: [
      'Presupuesto cambiario',
      'Optimización Inter temporal',
      'Desarrollo de capitales',
      'Desarrollo económico',
      'Crecimiento económico'
    ],
    correctIndex: 1,
    explanation: 'La optimización intertemporal describe la distribución matemática del consumo presente frente al futuro para maximizar la utilidad vital.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q64',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '64) Es un sistema de protección que busca garantizar el bienestar social y económico de los individuos y sus familias, especialmente en situaciones como la vejez, enfermedad, desempleo, maternidad, invalidez o accidentes laborales.',
    options: [
      'Seguridad social',
      'Pensión para la vejez',
      'Acceso a servicios de salud',
      'Protección en caso de desempleo',
      'Cuotas obrero-patronales'
    ],
    correctIndex: 0,
    explanation: 'La seguridad social es la red institucional de cobertura pública ante riesgos y contingencias de la vida laboral y humana.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q65',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '65) Es un beneficio de la seguridad social',
    options: [
      'Acceso a servicios de salud',
      'Protección en caso de desempleo',
      'Cuotas obrero-patronales',
      'Pensión para la vejez',
      'Seguridad social'
    ],
    correctIndex: 0,
    explanation: 'El acceso integral a la atención médica hospitalaria y preventiva es un beneficio primordial de la seguridad social.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q66',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '66) Este Incluye atención médica, hospitalización y medicamentos.',
    options: [
      'Seguridad social',
      'Acceso a servicios de salud',
      'Protección en caso de desempleo',
      'Cuotas obrero-patronales',
      'Pensión para la vejez'
    ],
    correctIndex: 1,
    explanation: 'El acceso a servicios de salud engloba consultas, tratamientos médicos, intervenciones y suministro farmacéutico.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q67',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '67) Este se da a través de prestaciones económicas y programas de apoyo.',
    options: [
      'Protección para accidentes laborales',
      'Seguridad social',
      'Protección en caso de desempleo',
      'Acceso a servicios de salud',
      'Cuotas obrero-patronales'
    ],
    correctIndex: 2,
    explanation: 'El seguro y subsidio de desempleo provee ingresos monetarios temporales a los trabajadores desocupados.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q68',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '68) Este hace referencia a la garantía de una renta vitalicia para los trabajadores que cumplen con ciertos requisitos.',
    options: [
      'Pensiones para la vejez',
      'Protección para accidentes laborales',
      'Seguridad social',
      'Protección en caso de desempleo',
      'Acceso a servicios de salud'
    ],
    correctIndex: 0,
    explanation: 'La pensión de vejez garantiza un flujo de ingresos vitalicio al concluir los años cotizados de vida laboral.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q69',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '69) Esta se da a través de indemnizaciones y rehabilitación.',
    options: [
      'Seguridad social',
      'Protección en caso de desempleo',
      'Acceso a servicios de salud',
      'Protección ante accidentes laborales',
      'Pensiones para la vejez'
    ],
    correctIndex: 3,
    explanation: 'El seguro de riesgos laborales cubre indemnizaciones monetarias y rehabilitación funcional ante accidentes de trabajo.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q70',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '70) Esta se refiere a la acción de destinar el dinero que dispones actualmente en un activo, con el objetivo de que aumente su valor a lo largo del tiempo para obtener rendimientos futuros',
    options: [
      'Inversión',
      'Ahorro',
      'Gasto corriente',
      'Costo variable',
      'Cuenta corriente'
    ],
    correctIndex: 0,
    explanation: 'La inversión compromete recursos presentes en activos esperando generar un rendimiento o plusvalía futura.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q71',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '71) Implica guardar dinero para el futuro, conservando el capital con un riesgo mínimo, se orienta más a metas de corto plazo y ofrece seguridad y acceso rápido al dinero ahorrado.',
    options: [
      'Gasto corriente',
      'Costo variable',
      'Cuenta corriente',
      'Ahorrar',
      'Inversión'
    ],
    correctIndex: 3,
    explanation: 'Ahorrar prioriza la preservación del capital y la liquidez inmediata sacrificando consumo presente.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q72',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '72) Es cuando se busca aumentar ese capital al exponerlo a cierto nivel de riesgo con el objetivo de obtener una mayor rentabilidad.',
    options: [
      'Gasto corriente',
      'Costo variable',
      'Invertir',
      'Cuenta corriente',
      'Ahorrar'
    ],
    correctIndex: 2,
    explanation: 'Invertir implica asumir riesgo calculado para maximizar la tasa de ganancia del capital disponible.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q73',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '73) Son aquellas que generan un crecimiento establecido a un plazo de tiempo determinado',
    options: [
      'Inversión en renta variable',
      'Inversión en bienes raíces',
      'Fondos de inversión',
      'Tasa de interés o rendimiento',
      'Inversión a renta fija'
    ],
    correctIndex: 4,
    explanation: 'Los instrumentos de renta fija (bonos, pagarés) otorgan una tasa pactada previamente y amortización definida.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q74',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '74) En este caso, tienes permitido una mayor flexibilidad al momento de retirar tu dinero, pero con la desventaja de no conocer cuánto será la rentabilidad esperada.',
    options: [
      'Inversión en bienes raíces',
      'Fondos de inversión',
      'Inversión de renta variable',
      'Tasa de interés o rendimiento',
      'Inversión a renta fija'
    ],
    correctIndex: 2,
    explanation: 'En renta variable (como las acciones bursátiles), el retorno es incierto y depende del valor fluctuante del mercado.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q75',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '75) Son las inversiones en propiedades físicas como una casa o un terreno.',
    options: [
      'Fondos de inversión',
      'Inversión de renta variable',
      'Tasa de interés o rendimiento',
      'Inversión en bienes raíces',
      'Inversión a renta fija'
    ],
    correctIndex: 3,
    explanation: 'La inversión en bienes raíces (inmobiliaria) coloca fondos en propiedades tangibles para captar plusvalías y rentas.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q76',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '76) Son como canastas que agrupan diferentes tipos de inversión como bonos, acciones, bienes inmuebles, entre otros.',
    options: [
      'Inversión de renta variable',
      'Fondos de inversión',
      'Tasa de interés o rendimiento',
      'Inversión en bienes raíces',
      'Inversión a renta fija'
    ],
    correctIndex: 1,
    explanation: 'Los fondos de inversión diversifican el riesgo administrando carteras mancomunadas de múltiples instrumentos.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q77',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '77) Es lo que te pagará la entidad financiera por darle tu dinero. Se expresa en porcentaje, mientras más alta mejor, pero puede venir con mayor riesgo.',
    options: [
      'Tasa de interés o rendimiento',
      'Inversión en bienes raíces',
      'Inversión a renta fija',
      'Comisiones de custodia',
      'Inversión en renta variable'
    ],
    correctIndex: 0,
    explanation: 'La tasa de interés o rendimiento expresa porcentualmente la ganancia que otorga la entidad financiera por el capital depositado.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q78',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '78) Este ofrece un valor más cercano a tus ganancias reales, ya que considera comisiones y costos por la inversión',
    options: [
      'Plazo',
      'Liquidez',
      'Riesgo',
      'Rentabilidad',
      'GAT'
    ],
    correctIndex: 4,
    explanation: 'La Ganancia Anual Total (GAT) descuenta comisiones y costos asociados para mostrar el rendimiento neto efectivo.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q79',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '79) Es el tiempo durante el cual estará invertido tu dinero antes de que puedas acceder a él sin restricciones. Pueden variar entre corto plazo (entre 7 y 180 días), mediano plazo (1 año) y largo plazo (entre 1 y 5 años).',
    options: [
      'GAT',
      'Plazo',
      'Liquidez',
      'Riesgo',
      'Rentabilidad'
    ],
    correctIndex: 1,
    explanation: 'El plazo de inversión es el horizonte temporal fijado durante el cual los fondos permanecen invertidos.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q80',
    blockNumber: 4,
    blockTitle: 'Bloque 4: Ciclo de Vida, Seguridad Social e Inversión',
    question: '80) Describe qué tan rápido puedes acceder a tu dinero en efectivo. Un ejemplo es una cuenta de ahorro que genera rendimientos y que te permite retirar tu dinero al instante.',
    options: [
      'Riesgo',
      'Rentabilidad',
      'Liquidez',
      'GAT',
      'Plazo'
    ],
    correctIndex: 2,
    explanation: 'La liquidez es la velocidad y facilidad con la que un activo se convierte en dinero disponible sin perder valor.',
    relatedNodeId: 'dinero'
  },

  // ==========================================
  // BLOQUE 5: Preguntas 81 - 100 (Mercado de Capitales, Tasas Reales/Nominales e Impuestos)
  // ==========================================
  {
    id: 'q81',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '81) Es la posibilidad de que tu dinero no de los rendimientos que esperabas',
    options: [
      'Rentabilidad',
      'Liquidez',
      'GAT',
      'Riesgo',
      'Plazo'
    ],
    correctIndex: 3,
    explanation: 'El riesgo financiero mide la probabilidad de experimentar pérdidas o retornos inferiores a los proyectados.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q82',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '82) Se refiere a las posibles ganancias o ingresos que se puede obtener al realizar una inversión.',
    options: [
      'Liquidez',
      'GAT',
      'Riesgo',
      'Plazo',
      'Rentabilidad'
    ],
    correctIndex: 4,
    explanation: 'La rentabilidad refleja la ganancia porcentual obtenida en función del capital invertido.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q83',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '83) Se refiere a la necesidad de fondos por parte de inversionistas, empresas y gobiernos para financiar proyectos, inversiones y actividades económicas.',
    options: [
      'Equilibrio',
      'Demanda de capital',
      'Disponibilidad de crédito',
      'Demanda de inversión',
      'Demanda de capital financiero'
    ],
    correctIndex: 1,
    explanation: 'La demanda de capital es el requerimiento de fondos para expandir activos fijos, tecnología o proyectos públicos y privados.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q84',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '84) Este se da entre la demanda y la oferta de capital ya que determina la tasa de interés.',
    options: [
      'Equilibrio',
      'Demanda de capital',
      'Disponibilidad de crédito',
      'Demanda de inversión',
      'Demanda de capital financiero'
    ],
    correctIndex: 0,
    explanation: 'El equilibrio del mercado de fondos prestables iguala la oferta de ahorro con la demanda de inversión, determinando la tasa de interés.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q85',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '85) Es un factor que afecta la demanda de capital',
    options: [
      'Equilibrio',
      'Demanda de capital',
      'Disponibilidad de crédito',
      'Demanda de inversión',
      'Demanda de capital financiero'
    ],
    correctIndex: 2,
    explanation: 'La disponibilidad de crédito y el acceso a los mercados financieros influyen directamente en la demanda efectiva de capital.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q86',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '86) Esta se refiere a la necesidad de fondos para adquirir bienes de capital (maquinaria, equipos, edificios).',
    options: [
      'Equilibrio',
      'Demanda de capital',
      'Disponibilidad de crédito',
      'Demanda de inversión',
      'Demanda de capital financiero'
    ],
    correctIndex: 3,
    explanation: 'La demanda de inversión física busca adquirir bienes de capital para incrementar la capacidad productiva de las empresas.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q87',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '87) Esta se refiere a la necesidad de fondos para financiar la educación, capacitación y desarrollo de la fuerza laboral.',
    options: [
      'Demanda de capital',
      'Disponibilidad de crédito',
      'Demanda de inversión',
      'Demanda de capital financiero',
      'Demanda de capital humano'
    ],
    correctIndex: 4,
    explanation: 'La demanda de capital humano canaliza recursos para elevar la educación, destrezas técnicas y productividad del factor trabajo.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q88',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '88) Esta se refiere a la necesidad de fondos para financiar inversiones financieras (acciones, bonos, etc.).',
    options: [
      'Demanda de capital',
      'Disponibilidad de crédito',
      'Demanda de capital financiero',
      'Demanda de inversión',
      'Demanda de capital humano'
    ],
    correctIndex: 2,
    explanation: 'La demanda de capital financiero busca liquidez para la compra de títulos valor y activos en los mercados de valores.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q89',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '89) Es la tasa de interés que se anuncia en un préstamo o inversión sin considerar la inflación.',
    options: [
      'Tasa de interés real',
      'Tasa de interés nominal',
      'Tasa cambiaria',
      'Impuestos',
      'Gasto publico'
    ],
    correctIndex: 1,
    explanation: 'La tasa nominal es el porcentaje de interés explícito acordado en contratos antes de ajustar por la inflación.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q90',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '90) Esta refleja el poder adquisitivo real después de ajustar por la inflación.',
    options: [
      'Tasa de interés nominal',
      'Tasa cambiaria',
      'Tasa de interés real',
      'Impuestos',
      'Gasto publico'
    ],
    correctIndex: 2,
    explanation: 'La tasa de interés real mide el crecimiento efectivo del poder de compra descontando la tasa de inflación.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q91',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '91) Son un tipo de tributo que se establece por ley y se exige de manera obligatoria al contribuyente y sin contraprestación, es decir, sin recibir ningún beneficio a cambio',
    options: [
      'Tasa de interés nominal',
      'Tasa cambiaria',
      'Tasa de interés real',
      'Impuestos',
      'Gasto publico'
    ],
    correctIndex: 3,
    explanation: 'Los impuestos son gravámenes coactivos establecidos por ley sin contraprestación directa e inmediata.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q92',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '92) Los impuestos son una de las principales vías que el Estado utiliza para obtener ingresos para sostener',
    options: [
      'El gasto publico',
      'Tasa de interés nominal',
      'Tasa cambiaria',
      'Tasa de interés real',
      'Impuestos'
    ],
    correctIndex: 0,
    explanation: 'La recaudación impositiva financia el gasto público en infraestructura, seguridad, salud, educación y servicios.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q93',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '93) Son aquellos que gravan directamente a las personas (físicas o jurídicas) por la obtención de una renta (como el IRPF) o por la posesión de un patrimonio (como el Impuesto de Patrimonio).',
    options: [
      'Impuestos indirectos',
      'Arancel',
      'Impuestos directos',
      'Importaciones',
      'Exportaciones'
    ],
    correctIndex: 2,
    explanation: 'Los impuestos directos gravan directamente la capacidad económica en su origen (ingresos y riqueza de las personas).',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q94',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '94) Son aquellos que someten a tributación manifestaciones indirectas de la capacidad económica de los contribuyentes.',
    options: [
      'Arancel',
      'Importaciones',
      'Exportaciones',
      'Impuestos indirectos',
      'Impuestos directos'
    ],
    correctIndex: 3,
    explanation: 'Los impuestos indirectos gravan el consumo y los intercambios comerciales (como el IVA o impuestos a hidrocarburos).',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q95',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '95) Es la persona (física o jurídica) sobre la que recae la obligación tributaria.',
    options: [
      'Obligado tributario',
      'Sujeto pasivo',
      'Sujeto activo',
      'Hecho disponible',
      'Obligado solidario'
    ],
    correctIndex: 0,
    explanation: 'El obligado tributario es la persona natural o jurídica obligada por la ley a cumplir con las prestaciones impositivas.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q96',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '96) Es la persona física o jurídica sobre la que recae la obligación de pago, es decir, la que tiene que ingresar el impuesto en Hacienda. Normalmente coinciden obligado tributario y contribuyente pero no siempre (por ejemplo en el caso del IVA).',
    options: [
      'Sujeto pasivo',
      'Sujeto activo',
      'Hecho disponible',
      'Obligado solidario',
      'Obligado tributario'
    ],
    correctIndex: 0,
    explanation: 'El sujeto pasivo tiene la responsabilidad legal frente al fisco de liquidar e ingresar el tributo retenido.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q97',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '97) Es aquel suceso que, cuando se produce, da lugar al nacimiento del deber de tributar. Por ejemplo, la percepción de una herencia para el pago del Impuesto de Sucesiones.',
    options: [
      'Obligado solidario',
      'Obligado tributario',
      'Hecho imponible',
      'Sujeto pasivo',
      'Sujeto activo'
    ],
    correctIndex: 2,
    explanation: 'El hecho imponible es el acto, suceso o negocio jurídico tipificado por la norma tributaria cuya realización origina la obligación fiscal.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q98',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '98) Es el momento en el cual el impuesto resulta exigible. Normalmente coincide con la realización del hecho imponible.',
    options: [
      'Pago',
      'Venta',
      'Devengo',
      'Compra',
      'Impuesto'
    ],
    correctIndex: 2,
    explanation: 'El devengo marca el instante jurídico en el que nace legalmente la deuda tributaria y se determina la ley aplicable.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q99',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '99) Es el porcentaje que se aplica a la base liquidable para obtener la cuota íntegra.',
    options: [
      'Cuota integra',
      'Deducciones',
      'Tipo de gravamen o tipo impositivo',
      'Cuota liquida',
      'Cuota a ingresar'
    ],
    correctIndex: 2,
    explanation: 'El tipo de gravamen o alícuota porcentual aplicado a la base liquidable arroja la cuota íntegra a pagar.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q100',
    blockNumber: 5,
    blockTitle: 'Bloque 5: Mercado de Capitales, Tasas e Impuestos',
    question: '100) Es el resultado de aplicar el tipo de gravamen sobre la base liquidable. En algunos impuestos es una cantidad fija.',
    options: [
      'Deducciones',
      'Tipo de gravamen o tipo impositivo',
      'Cuota liquida',
      'Cuota a ingresar',
      'Cuota integra'
    ],
    correctIndex: 4,
    explanation: 'Cuota íntegra = Base liquidable × Tipo de gravamen (o tarifa fija establecida por ley).',
    relatedNodeId: 'fiscal'
  }
];
