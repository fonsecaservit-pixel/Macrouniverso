import { QuizQuestion } from '../types/macrocosmos';

export const QUIZ_QUESTIONS_BLOCKS_6_TO_10: QuizQuestion[] = [
  // ==========================================
  // BLOQUE 6: Preguntas 101 - 120 (Deducciones, Política Fiscal y Balance Estructural)
  // ==========================================
  {
    id: 'q101',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '101) Son reducciones que la ley establece y que se aplican sobre la cuota íntegra.',
    options: [
      'Tipo de gravamen o tipo impositivo',
      'Cuota liquida',
      'Cuota a ingresar',
      'Deducciones',
      'Cuota integra'
    ],
    correctIndex: 3,
    explanation: 'Las deducciones y bonificaciones fiscales reducen directamente el monto de la cuota íntegra calculada.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q102',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '102) Es la cantidad resultante de restar a la cuota íntegra las deducciones o bonificaciones a las que el sujeto pasivo tiene derecho.',
    options: [
      'Tipo de gravamen o tipo impositivo',
      'Cuota liquida',
      'Cuota a ingresar',
      'Deducciones',
      'Cuota integra'
    ],
    correctIndex: 1,
    explanation: 'Cuota líquida = Cuota íntegra - Deducciones fiscales aplicables.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q103',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '103) En algunos impuestos se contemplan retenciones y pagos a cuenta que se realizan con anterioridad al devengo del impuesto. En este caso, estos pagos se restan a la cuota líquida para conocer',
    options: [
      'Tipo de gravamen o tipo impositivo',
      'Cuota liquida',
      'La cuota a ingresar',
      'Deducciones',
      'Cuota integra'
    ],
    correctIndex: 2,
    explanation: 'Restando los pagos provisionales y retenciones practicadas a la cuota líquida se obtiene la cuota a ingresar (o a devolver).',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q104',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '104) Es el importe que finalmente se deberá ingresar en la Hacienda pública; puede coincidir con la cuota a ingresar o incluir otros conceptos como el interés de demora, recargos o sanciones.',
    options: [
      'Tipo de gravamen o tipo impositivo',
      'Cuota liquida',
      'La cuota a ingresar',
      'Deducciones',
      'Deuda tributaria'
    ],
    correctIndex: 4,
    explanation: 'La deuda tributaria final abarca la cuota líquida exigible junto con los recargos e intereses acumulados.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q105',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '105) Es el conjunto de acciones gubernamentales que utilizan el gasto público, los impuestos y la deuda pública para influir en la economía.',
    options: [
      'Deuda tributaria',
      'Deuda publica',
      'Gasto publico',
      'Política Fiscal',
      'Política financiera'
    ],
    correctIndex: 3,
    explanation: 'La política fiscal es el manejo presupuestario del gobierno (ingresos, gastos y endeudamiento) para orientar el rumbo macroeconómico.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q106',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '106) El gobierno decide en qué áreas invertir el dinero recaudado, como salud, educación, infraestructura, seguridad social y programas sociales, esto se denomina',
    options: [
      'Deuda tributaria',
      'Deuda publica',
      'Gasto publico',
      'Política Fiscal',
      'Política financiera'
    ],
    correctIndex: 2,
    explanation: 'El gasto público comprende los recursos erogados por el sector público para proveer bienes públicos y desarrollo social.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q107',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '107) Por medio de estos el gobierno financia el gasto público y obtiene ingresos',
    options: [
      'Deuda publica',
      'Crecimiento económico',
      'Impuestos',
      'Estabilización de la economía',
      'Ahorro'
    ],
    correctIndex: 2,
    explanation: 'Los impuestos son los ingresos tributarios corrientes principales que sustentan el financiamiento del Estado.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q108',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '108) El gobierno puede endeudarse para financiar proyectos de inversión a largo plazo o para cubrir déficits en el presupuesto, esto se denomina',
    options: [
      'Crecimiento económico',
      'Deuda publica',
      'Impuestos',
      'Estabilización de la economía',
      'Ahorro'
    ],
    correctIndex: 1,
    explanation: 'La deuda pública es el endeudamiento contraído por el Estado para cubrir requerimientos financieros del presupuesto.',
    relatedNodeId: 'deuda'
  },
  {
    id: 'q109',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '109) La política fiscal puede ayudar a moderar los ciclos económicos y evitar crisis, como la inflación o la recesión ósea influye en',
    options: [
      'Crecimiento económico',
      'Deuda publica',
      'Impuestos',
      'Estabilizar la economía',
      'Ahorro'
    ],
    correctIndex: 3,
    explanation: 'La función estabilizadora de la política fiscal amortigua las fluctuaciones del ciclo económico moderando crisis de demanda.',
    relatedNodeId: 'ciclo'
  },
  {
    id: 'q110',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '110) El gasto publico en infraestructura y otros sectores , así como en a creación de empleo puede promover',
    options: [
      'El crecimiento económico',
      'Deuda publica',
      'Impuestos',
      'Estabilizar la economía',
      'Ahorro'
    ],
    correctIndex: 0,
    explanation: 'La inversión pública en obras e infraestructura física multiplica el empleo e impulsa la capacidad productiva del país.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q111',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '111) Los impuestos progresivos y los programas sociales pueden ayudar a reducir la desigualdad social, esto es ayudan a',
    options: [
      'Generar riqueza',
      'disminución de la riqueza',
      'Redistribuir la riqueza',
      'Fortalecimiento de la riqueza',
      'Manejo de la riqueza'
    ],
    correctIndex: 2,
    explanation: 'La política fiscal redistributiva aminora la brecha de desigualdad transfiriendo recursos a familias de menores ingresos.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q112',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '112) La política fiscal puede utilizarse para proporcionar apoyo a las personas en situación de pobreza o desempleo, esto es',
    options: [
      'Proteger el gasto publico',
      'Incrementar el gasto publico',
      'Proteger a los más vulnerables',
      'Proteger el desarrollo',
      'Crecimiento sostenible'
    ],
    correctIndex: 2,
    explanation: 'Las redes de seguridad y transferencias sociales protegen el bienestar mínimo de la población más vulnerable.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q113',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '113) Esta se caracteriza por un aumento del gasto público o una reducción de los impuestos, con el objetivo de estimular la demanda y el crecimiento económico.',
    options: [
      'política fiscal restrictiva',
      'Política fiscal expansiva',
      'Restricciones presupuestarias',
      'Limitación de recursos',
      'Combinaciones posibles'
    ],
    correctIndex: 1,
    explanation: 'La política fiscal expansiva inyecta demanda agregada incrementando el gasto público y reduciendo los gravámenes.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q114',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '114) Esta se caracteriza por una reducción del gasto público o un aumento de los impuestos, con el objetivo de controlar la inflación o reducir el déficit público',
    options: [
      'Política fiscal expansiva',
      'Restricciones presupuestarias',
      'Limitación de recursos',
      'Combinaciones posibles',
      'Política fiscal restrictiva'
    ],
    correctIndex: 4,
    explanation: 'La política fiscal restrictiva (contractiva) frena el exceso de demanda reduciendo el gasto del Estado o aumentando impuestos.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q115',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '115) Representan las limitaciones que tiene un consumidor para adquirir bienes y servicios, dadas sus ingresos (o presupuesto) y los precios de los bienes.',
    options: [
      'Combinaciones posibles',
      'Política fiscal restrictiva',
      'Restricciones presupuestarias',
      'Política fiscal expansiva',
      'Limitación de recursos'
    ],
    correctIndex: 2,
    explanation: 'La restricción presupuestaria define el conjunto de cestas de consumo accesibles según el ingreso y los precios vigentes.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q116',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '116) Las restricciones presupuestarias reflejan la realidad de que los individuos tienen un ingreso limitado y, por lo tanto, no pueden comprar todos los bienes y servicios que deseen, esto es la',
    options: [
      'Política fiscal restrictiva',
      'Restricciones presupuestarias',
      'Política fiscal expansiva',
      'Limitación de recursos',
      'Combinaciones posibles'
    ],
    correctIndex: 3,
    explanation: 'La escasez y limitación de recursos obliga a los agentes económicos a elegir y priorizar sus decisiones de consumo.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q117',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '117) Representan gráficamente todas las combinaciones de dos bienes que un consumidor puede comprar con su presupuesto',
    options: [
      'Política fiscal restrictiva',
      'Restricciones presupuestarias',
      'Política fiscal expansiva',
      'Limitación de recursos',
      'Combinaciones posibles'
    ],
    correctIndex: 4,
    explanation: 'La recta de balance representa gráficamente todas las combinaciones posibles de dos bienes agotando el presupuesto del consumidor.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q118',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '118) La restricción presupuestaria limita las opciones de consumo del consumidor, obligándole a elegir entre diferentes combinaciones de bienes y servicios, esto es el',
    options: [
      'Efecto en la decisión del consumidor',
      'Efecto en la decisión del cliente',
      'Efecto en la decisión de potencial',
      'Efecto en la decisión del mercado meta',
      'Efecto en la decisión del mercado'
    ],
    correctIndex: 0,
    explanation: 'La restricción de presupuesto guía el comportamiento racional y las elecciones de consumo óptimas.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q119',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '119) El consumidor buscará, dentro de la restricción presupuestaria, la combinación de bienes que le genere la mayor utilidad posible buscará entonces',
    options: [
      'En incremento de la utilidad',
      'La maximización de la utilidad',
      'Pérdidas y ganancias',
      'Ganancias',
      'Utilidad'
    ],
    correctIndex: 1,
    explanation: 'El axioma central de la teoría del consumidor establece que este elige la cesta que maximiza su función de utilidad.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q120',
    blockNumber: 6,
    blockTitle: 'Bloque 6: Política Fiscal, Deducciones y Balance Estructural',
    question: '120) Es un indicador económico que busca estimar el balance fiscal tradicional, ajustando las fluctuaciones cíclicas del ciclo económico.',
    options: [
      'Balance fiscal',
      'Balance general',
      'Balance de capital',
      'Balance estructural',
      'Balance de perdidas'
    ],
    correctIndex: 3,
    explanation: 'El balance estructural limpia el impacto temporal de las fases expansivas o recesivas para medir la verdadera solvencia fiscal.',
    relatedNodeId: 'fiscal'
  },

  // ==========================================
  // BLOQUE 7: Preguntas 121 - 140 (Ciclo Económico, Economía Abierta y Movilidad de Capitales)
  // ==========================================
  {
    id: 'q121',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '121) Son las fluctuaciones de la economía que se presentan en el largo plazo, incluyendo fases de expansión y recesión.',
    options: [
      'Ciclo de expansión',
      'Ciclo de recesión',
      'Ciclo económico',
      'Ciclo fiscal',
      'Ciclo monetario'
    ],
    correctIndex: 2,
    explanation: 'El ciclo económico describe los ascensos y descensos acumulados en la producción agregada a lo largo del tiempo.',
    relatedNodeId: 'ciclo'
  },
  {
    id: 'q122',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '122) Es un proceso natural de subidas y caídas en la actividad económica.',
    options: [
      'Ciclo de expansión',
      'Ciclo económico',
      'Ciclo de recesión',
      'Ciclo fiscal',
      'Ciclo monetario'
    ],
    correctIndex: 1,
    explanation: 'Las fluctuaciones periódicas de auge y contracción constituyen el ciclo económico inherente al funcionamiento de los mercados.',
    relatedNodeId: 'ciclo'
  },
  {
    id: 'q123',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '123) El ciclo económico se caracteriza por las fases de',
    options: [
      'Fiscal y monetaria',
      'Pérdidas y Ganancias',
      'Contracción y restrictiva',
      'Desarrollo y expansión',
      'Expansión y contracción'
    ],
    correctIndex: 4,
    explanation: 'Las dos etapas directrices del ciclo económico son la expansión (crecimiento acelerado) y la contracción (desaceleración/recesión).',
    relatedNodeId: 'ciclo'
  },
  {
    id: 'q124',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '124) El ciclo económico se estudia para comprender su impacto en políticas',
    options: [
      'Pérdidas y Ganancias',
      'Contracción y restrictiva',
      'Desarrollo y expansión',
      'Expansión y contracción',
      'Monetarias y fiscales'
    ],
    correctIndex: 4,
    explanation: 'El seguimiento del ciclo permite calibrar las respuestas de política monetaria y fiscal para evitar recalentamientos o recesiones profundas.',
    relatedNodeId: 'ciclo'
  },
  {
    id: 'q125',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '125) Este permite que los gobiernos planifiquen el gasto público con mayor certeza, considerando los ingresos ajustados por el ciclo.',
    options: [
      'Balance fiscal',
      'Balance general',
      'Balance de capital',
      'Balance estructural',
      'Balance de perdidas'
    ],
    correctIndex: 3,
    explanation: 'El balance estructural otorga certidumbre presupuestaria de largo plazo aislando variaciones tributarias transitorias.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q126',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '126) Es aquella que comercia bienes y servicios con otros países, importando y exportando.',
    options: [
      'Economía cerrada',
      'Economía abierta',
      'Apertura de mercado',
      'Fase de restricción',
      'Apertura de mercado'
    ],
    correctIndex: 1,
    explanation: 'Una economía abierta mantiene vínculos comerciales y flujos de capital activos con el resto del planeta.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q127',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '127) Es aquella que no realiza comercio internacional, limitándose a consumir y producir dentro de sus fronteras.',
    options: [
      'Economía cerrada',
      'Economía abierta',
      'Apertura de mercado',
      'Fase de restricción',
      'Apertura de mercado'
    ],
    correctIndex: 0,
    explanation: 'La economía cerrada o autarquía opera en aislamiento sin exportaciones ni importaciones internacionales.',
    relatedNodeId: 'macrocosmos_core'
  },
  {
    id: 'q128',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '128) Permite la importación de bienes y servicios del extranjero, y la exportación de productos nacionales.',
    options: [
      'Economía cerrada',
      'Economía abierta',
      'Apertura de mercado',
      'Fase de restricción',
      'Comercio internacional'
    ],
    correctIndex: 4,
    explanation: 'El comercio internacional articula el flujo de compras y ventas de bienes y servicios a través de las fronteras.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q129',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '129) Al haber flujos de entrada y salida de bienes, la relación entre ahorro e inversión cambia, esto es el',
    options: [
      'Impacto en el gasto – costo',
      'Impacto en el capital – costo',
      'Impacto en el ingreso – inversión',
      'Impacto en el pago – gasto',
      'Impacto en el ahorro – inversión'
    ],
    correctIndex: 4,
    explanation: 'En economía abierta la diferencia entre ahorro e inversión doméstica se equilibra con la cuenta corriente: S - I = XN.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q130',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '130) Los consumidores tienen acceso a una mayor variedad de bienes y servicios, tanto nacionales como extranjeros, es cuando se presenta',
    options: [
      'Mercado cerrado',
      'Menos elección del consumidor',
      'El presupuesto publico',
      'Apertura del mercado',
      'Deuda publica'
    ],
    correctIndex: 3,
    explanation: 'La apertura comercial y de mercados incrementa la variedad y competencia de bienes a disposición de los consumidores.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q131',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '131) Es una característica de una economía cerrada',
    options: [
      'Menos elección del consumidor',
      'El presupuesto publico',
      'Apertura del mercado',
      'Deuda publica',
      'El gasto corriente'
    ],
    correctIndex: 0,
    explanation: 'En economías cerradas, la oferta queda restringida únicamente a la producción doméstica limitando las opciones.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q132',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '132) El gasto público, los impuestos y la deuda pública, integran',
    options: [
      'El presupuesto',
      'El ingreso',
      'El gasto',
      'El desarrollo social',
      'El presupuesto publico'
    ],
    correctIndex: 4,
    explanation: 'El presupuesto público articula las fuentes de financiamiento, impuestos y autorizaciones de gasto del Estado.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q133',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '133) Un objetivo de la política fiscal es',
    options: [
      'Financiar',
      'Controlar el desarrollo',
      'Controlar el PEA',
      'Controlar la inflación',
      'Crecimiento'
    ],
    correctIndex: 3,
    explanation: 'La prudencia y estabilidad fiscal previene desequilibrios que provoquen alzas descontroladas en el nivel de precios.',
    relatedNodeId: 'inflacion'
  },
  {
    id: 'q134',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '134) Es una herramienta de financiamiento que el gobierno puede utilizar para cubrir déficits presupuestarios, pero su exceso puede generar problemas a largo plazo.',
    options: [
      'Equilibrio',
      'Movilidad de capitales',
      'Deuda publica',
      'Exportaciones netas',
      'Ahorro'
    ],
    correctIndex: 2,
    explanation: 'La deuda pública financia descalces temporales pero niveles insostenibles comprometen las finanzas soberanas.',
    relatedNodeId: 'deuda'
  },
  {
    id: 'q135',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '135) Esta busca mantener un equilibrio entre ingresos y gastos, sin afectar significativamente la economía.',
    options: [
      'Equilibrio',
      'Punto de equilibrio',
      'Punto cero',
      'Neutral',
      'Desarrollo lineal'
    ],
    correctIndex: 3,
    explanation: 'Una postura fiscal neutral no ejerce presiones expansivas ni contractivas sobre el nivel tendencial del producto.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q136',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '136) En este modelo, el saldo de la cuenta financiera de la balanza de pagos se ajusta a los diferenciales de tasas de interés.',
    options: [
      'Movilidad de capitales',
      'Movilidad imperfecta de ingresos',
      'Movilidad imperfecta de capitales',
      'Movilidad perfecta de capitales',
      'Movilidad perfecta de ingresos'
    ],
    correctIndex: 0,
    explanation: 'La teoría de movilidad de capitales analiza el desplazamiento internacional de fondos ante diferencias de rentabilidad y tasas de interés.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q137',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '137) En la movilidad perfecta de capitales, el capital puede circular entre países sin',
    options: [
      'Costo',
      'Gasto',
      'Ingreso',
      'Pago',
      'Ganancia'
    ],
    correctIndex: 0,
    explanation: 'El supuesto de movilidad perfecta asume libre flujo internacional de fondos sin costos de transacción ni trabas regulatorias.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q138',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '138) El supuesto de perfecta movilidad del capital implica que solo hay un nivel de interés para el cual la balanza de pagos está en',
    options: [
      'Desarrollo',
      'Equilibrio',
      'Crecimiento',
      'Neutral',
      'Paralela'
    ],
    correctIndex: 1,
    explanation: 'Bajo movilidad perfecta de capitales, el equilibrio externo exige la igualación de la tasa de interés interna con la mundial (i = i*).',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q139',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '139) Estas representan la diferencia entre las exportaciones e importaciones, y reflejan la entrada o salida neta de capital de la economía.',
    options: [
      'Ahorro nacional',
      'Inversión nacional',
      'Exportaciones netas',
      'Identidad ahorro – inversión',
      'Identidad gasto - ingreso'
    ],
    correctIndex: 2,
    explanation: 'Exportaciones Netas (XN = X - M) reflejan la demanda neta del resto del mundo por bienes del país.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q140',
    blockNumber: 7,
    blockTitle: 'Bloque 7: Ciclos Económicos, Economía Abierta y Capitales',
    question: '140) Es el monto total de dinero que se ahorra en un país, incluyendo el ahorro privado, el ahorro público y los flujos netos de capital del extranjero.',
    options: [
      'Movilidad de capitales',
      'Inversión nacional',
      'Exportaciones netas',
      'Identidad ahorro – inversión',
      'Ahorro nacional'
    ],
    correctIndex: 4,
    explanation: 'El ahorro nacional comprende la totalidad del ingreso no consumido por hogares, empresas y gobierno.',
    relatedNodeId: 'ahorro'
  },

  // ==========================================
  // BLOQUE 8: Preguntas 141 - 160 (Identidades Macroeconómicas, Sistema Bancario y Funciones del Dinero)
  // ==========================================
  {
    id: 'q141',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '141) Es el dinero que se destina a la adquisición de activos de capital dentro del país, como maquinaria, edificios, o bienes de capital.',
    options: [
      'Ahorro nacional',
      'Inversión nacional',
      'Movilidad de capitales',
      'Exportaciones netas',
      'Identidad ahorro – inversión'
    ],
    correctIndex: 1,
    explanation: 'La inversión nacional comprende los recursos canalizados a la acumulación de capital productivo dentro del territorio nacional.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q142',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '142) Esta se expresa como: Ahorro Nacional = Inversión Nacional + Exportaciones Netas.',
    options: [
      'Ahorro nacional',
      'Inversión nacional',
      'Movilidad de capitales',
      'Exportaciones netas',
      'La identidad ahorro – inversión'
    ],
    correctIndex: 4,
    explanation: 'La identidad fundamental S = I + XN establece que el ahorro nacional financia la inversión interna más la salida neta de capitales.',
    relatedNodeId: 'ahorro'
  },
  {
    id: 'q143',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '143) En una economía abierta, el ahorro nacional puede ser utilizado no solo para la inversión interna, sino también para financiar inversiones en el extranjero, a través de préstamos o compras de activos extranjeros a esto se le denomina',
    options: [
      'Exportaciones netas',
      'La identidad ahorro – inversión',
      'Movilidad de capitales',
      'Ahorro nacional',
      'Inversión nacional'
    ],
    correctIndex: 0,
    explanation: 'La inversión externa neta coincide contablemente con el saldo positivo de las exportaciones netas en cuenta corriente.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q144',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '144) Están integradas por políticas económicas, fiscales y monetarias, para influir en el ahorro, la inversión y las exportaciones netas, con el objetivo de lograr el crecimiento económico y la estabilidad en un determinado país.',
    options: [
      'Exportaciones',
      'Importaciones',
      'Cuenta corriente',
      'Políticas de gobierno',
      'Exportaciones e importaciones'
    ],
    correctIndex: 3,
    explanation: 'Las políticas de gobierno instrumentan medidas fiscales y monetarias para encauzar el desarrollo y la estabilidad económica.',
    relatedNodeId: 'fiscal'
  },
  {
    id: 'q145',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '145) Están integradas por bienes y servicios producidos en un país y vendidos a otro',
    options: [
      'Importaciones',
      'Exportaciones',
      'Cuenta corriente',
      'Políticas de gobierno',
      'Exportaciones e importaciones'
    ],
    correctIndex: 1,
    explanation: 'Las exportaciones son la producción nacional comercializada en el resto del mundo.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q146',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '146) Están integradas por bienes y servicios comprados de un país extranjero para su consumo en el país de destino.',
    options: [
      'Exportaciones',
      'Cuenta corriente',
      'Importaciones',
      'Políticas de gobierno',
      'Exportaciones e importaciones'
    ],
    correctIndex: 2,
    explanation: 'Las importaciones son bienes elaborados en el exterior y adquiridos por agentes económicos nacionales.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q147',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '147) Son los dos componentes del comercio internacional, que implica la compra y venta de bienes y servicios entre países.',
    options: [
      'Exportaciones e importaciones',
      'Exportaciones',
      'Cuenta corriente',
      'Importaciones',
      'Políticas de gobierno'
    ],
    correctIndex: 0,
    explanation: 'El comercio exterior se estructura en el flujo bidireccional de exportaciones e importaciones.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q148',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '148) Es un tipo de cuenta bancaria que permite a los titulares realizar transacciones financieras frecuentes, como depósitos, retiros y pagos, sin restricciones en la cantidad o frecuencia.',
    options: [
      'Flexibilidad',
      'Cuenta corriente',
      'Sobregiro',
      'Cargo por mantenimiento',
      'Balanza comercial'
    ],
    correctIndex: 1,
    explanation: 'La cuenta corriente bancaria permite la movilización inmediata de dinero a la vista mediante cheques, transferencias o tarjetas.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q149',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '149) Permite realizar depósitos y retiros de forma rápida y fácil, utilizando cheques, cajeros automáticos, transferencias electrónicas o pagos con tarjetas de débito, esta es la característica de',
    options: [
      'Cuenta corriente',
      'Sobregiro',
      'Cargo por mantenimiento',
      'Balanza comercial',
      'Flexibilidad'
    ],
    correctIndex: 4,
    explanation: 'La flexibilidad en la operatividad de los fondos es una cualidad distintiva del dinero bancario transaccional.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q150',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '150) En algunos casos, se puede disponer de una línea de crédito asociada a la cuenta, lo que permite realizar operaciones por encima del saldo disponible, aunque esto conlleva intereses, ósea tiene la posibilidad de',
    options: [
      'Cuenta corriente',
      'Flexibilidad',
      'Un sobregiro',
      'Cargo por mantenimiento',
      'Balanza comercial'
    ],
    correctIndex: 2,
    explanation: 'El sobregiro bancario es una autorización de crédito a corto plazo para realizar pagos cuando el saldo es insuficiente.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q151',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '151) Las cuentas corrientes suelen tener costos asociados, como comisiones por gestión, aunque pueden variar según el banco, ósea',
    options: [
      'Cuenta corriente',
      'Flexibilidad',
      'Un sobregiro',
      'Cargos por mantenimiento',
      'Balanza comercial'
    ],
    correctIndex: 3,
    explanation: 'Los cargos por mantenimiento son las tarifas administrativas aplicadas por las entidades financieras.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q152',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '152) Esta fluctúa según los cambios del mercado financiero, por lo que durante el plazo de tu préstamo este porcentaje puede incrementar o disminuir.',
    options: [
      'Tasa de interés variable',
      'Tasa de interés fija',
      'Términos de intercambio',
      'Mercado cambiario',
      'Costos variables'
    ],
    correctIndex: 0,
    explanation: 'Una tasa de interés variable se revisa periódicamente vinculándose a referencias de mercado (como la TIIE).',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q153',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '153) Son aquellas que permanecen constantes a lo largo de la vida del préstamo, lo que significa que el porcentaje de interés acordado al inicio del contrato no cambia.',
    options: [
      'Tasa de interés variable',
      'Costos variables',
      'Tasa de interés fija',
      'Términos de intercambio',
      'Mercado cambiario'
    ],
    correctIndex: 2,
    explanation: 'La tasa de interés fija se mantiene invariable durante todo el plazo del crédito pactado.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q154',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '154) Son la relación entre el índice de precios de las exportaciones y el índice de precios de las importaciones de un país.',
    options: [
      'Tasa de interés variable',
      'Costos variables',
      'Tasa de interés fija',
      'Términos de intercambio',
      'Mercado cambiario'
    ],
    correctIndex: 3,
    explanation: 'Los términos de intercambio (Px/Pm) reflejan el poder de compra de las exportaciones frente a los productos importados.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q155',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '155) Es un medio de intercambio aceptado por una sociedad para pagar bienes, servicios y deudas.',
    options: [
      'Pago',
      'Intercambio',
      'Pagare',
      'Letra',
      'El dinero'
    ],
    correctIndex: 4,
    explanation: 'El dinero es el activo universalmente reconocido para liquidar transacciones y extinguir deudas.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q156',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '156) Esta función del dinero indica que facilita las transacciones, evitando el trueque directo de bienes y servicios',
    options: [
      'Medio de intercambio',
      'Medio de pago',
      'Medio de balance',
      'Medio lineal',
      'Medio paralelo'
    ],
    correctIndex: 0,
    explanation: 'Como medio de intercambio, el dinero supera la ineficiencia de la doble coincidencia del trueque.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q157',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '157) Esta función del dinero indica que sirve para expresar el valor de los bienes y servicios en una forma común, lo que permite compararlos y realizar cálculos económicos.',
    options: [
      'Depósito de valor',
      'Aceptado por la sociedad',
      'Divisible',
      'Transportable',
      'Unidad de cuenta'
    ],
    correctIndex: 4,
    explanation: 'Como unidad de cuenta, el dinero provee el estándar homogéneo para fijar precios y calcular balances.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q158',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '158) Esta función del dinero permite a las personas y empresas almacenar riqueza y transferirla en el tiempo.',
    options: [
      'Depósito de valor',
      'Aceptado por la sociedad',
      'Divisible',
      'Transportable',
      'Unidad de cuenta'
    ],
    correctIndex: 0,
    explanation: 'Como depósito de valor, el dinero conserva el poder adquisitivo para consumir en momentos futuros.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q159',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '159) Esta función del dinero indica que debe ser generalmente aceptado como medio de pago para que sea útil en las transacciones.',
    options: [
      'Depósito de valor',
      'Divisible',
      'Aceptado por la sociedad',
      'Transportable',
      'Unidad de cuenta'
    ],
    correctIndex: 2,
    explanation: 'La aceptación generalizada en la sociedad confiere al dinero fiduciario su carácter de curso legal efectivo.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q160',
    blockNumber: 8,
    blockTitle: 'Bloque 8: Identidades Macroeconómicas, Bancos y Funciones del Dinero',
    question: '160) Esta función del dinero permite realizar transacciones de diferentes valores, desde pequeños gastos hasta grandes inversiones.',
    options: [
      'Aceptado por la sociedad',
      'Transportable',
      'Unidad de cuenta',
      'Divisible',
      'Depósito de valor'
    ],
    correctIndex: 3,
    explanation: 'La divisibilidad en múltiplos y fracciones permite liquidar transacciones de cualquier cuantía exacta.',
    relatedNodeId: 'dinero'
  },

  // ==========================================
  // BLOQUE 9: Preguntas 161 - 180 (Propiedades del Dinero, Teoría Monetaria e Inflación de Costos)
  // ==========================================
  {
    id: 'q161',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '161) Esta función del dinero facilita el intercambio en diferentes lugares y momentos.',
    options: [
      'Estable',
      'Transportable',
      'Unidad de cuenta',
      'Divisible',
      'Depósito de valor'
    ],
    correctIndex: 1,
    explanation: 'La facilidad de transporte permite mover valor económico entre distintas ubicaciones geográficas de manera práctica.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q162',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '162) Esta función indica que su valor no debe fluctuar drásticamente para que mantenga su función como medio de intercambio y depósito de valor.',
    options: [
      'Estable',
      'Transportable',
      'Unidad de cuenta',
      'Divisible',
      'Depósito de valor'
    ],
    correctIndex: 0,
    explanation: 'La estabilidad de precios evita la pérdida acelerada de poder adquisitivo y la distorsión del sistema financiero.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q163',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '163) Los billetes y monedas son dinero',
    options: [
      'Físico',
      'Bancario',
      'Electrónico',
      'Factible',
      'Unificado'
    ],
    correctIndex: 0,
    explanation: 'El dinero físico o circulante se compone del papel moneda y monedas metálicas acuñadas.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q164',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '164) Los depósitos en cuentas corrientes y de ahorro, son dinero',
    options: [
      'Electrónico',
      'Factible',
      'Unificado',
      'Bancario',
      'Físico'
    ],
    correctIndex: 3,
    explanation: 'El dinero bancario o depósitos a la vista es creado por el sistema financiero comercial.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q165',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '165) Las transacciones digitales a través de tarjetas de crédito, débito o plataformas en línea son dinero',
    options: [
      'Factible',
      'Unificado',
      'Electrónico',
      'Bancario',
      'Físico'
    ],
    correctIndex: 2,
    explanation: 'El dinero electrónico procesa transferencias y pagos a través de canales telemáticos y digitales.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q166',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '166) Esta teoría establece que el nivel de precios de los bienes y servicios es directamente proporcional a la cantidad de dinero en circulación.',
    options: [
      'Teoría cualitativa del dinero',
      'Teoría cuantitativa del dinero',
      'Teoría general del dinero',
      'Teoría estructuralista del dinero',
      'Teoría monetaria'
    ],
    correctIndex: 1,
    explanation: 'La Teoría Cuantitativa del Dinero (M·V = P·Y) vincula la emisión monetaria excesiva con el alza generalizada de precios.',
    relatedNodeId: 'inflacion'
  },
  {
    id: 'q167',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '167) Es la cantidad de dinero que existe en una economía en un momento dado,',
    options: [
      'Demanda monetaria',
      'Oferta monetaria',
      'Desequilibrio',
      'Equilibrio',
      'Déficit'
    ],
    correctIndex: 1,
    explanation: 'La oferta monetaria representa la masa total de liquidez y agregados monetarios (M1, M2) disponibles.',
    relatedNodeId: 'monetaria'
  },
  {
    id: 'q168',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '168) Se refiere a la cantidad de dinero que los individuos y las empresas desean mantener.',
    options: [
      'Demanda monetaria',
      'Oferta monetaria',
      'Desequilibrio',
      'Equilibrio',
      'Déficit'
    ],
    correctIndex: 0,
    explanation: 'La demanda de dinero (preferencia por la liquidez) es el volumen de saldos monetarios que los agentes retienen para transacciones y precaución.',
    relatedNodeId: 'dinero'
  },
  {
    id: 'q169',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '169) Esta plantea que los gobiernos pueden financiar sus gastos sin depender de la deuda pública o de la inflación, siempre y cuando la economía no se encuentre en una situación de demanda agregada excesiva.',
    options: [
      'Teoría monetaria moderna',
      'Teoría cualitativa del dinero',
      'Teoría cuantitativa del dinero',
      'Teoría general del dinero',
      'Teoría estructuralista del dinero'
    ],
    correctIndex: 0,
    explanation: 'La Teoría Monetaria Moderna (MMT) sostiene la soberanía monetaria del Estado para financiar el pleno empleo mientras no haya tensiones inflacionarias.',
    relatedNodeId: 'monetaria'
  },
  {
    id: 'q170',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '170) Se presenta si la oferta de dinero es mayor que la demanda, el tipo de interés tiende a bajar, y si la demanda es mayor que la oferta, el tipo de interés tiende a subir.',
    options: [
      'Equilibrio',
      'interés',
      'Tasa de interés',
      'Desequilibrio',
      'Oferta de capital'
    ],
    correctIndex: 3,
    explanation: 'El desequilibrio en el mercado de dinero ajusta la tasa de interés hasta reequilibrar la oferta y la demanda.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q171',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '171) Esta tasa influye en las tasas de interés de los bancos comerciales y, a su vez, afecta a las tasas de interés que los bancos ofrecen a sus clientes.',
    options: [
      'Interés',
      'Tasa de interés',
      'Desequilibrio',
      'Oferta de capital',
      'Tasa de interés objetivo'
    ],
    correctIndex: 4,
    explanation: 'La tasa de interés objetivo (tasa de fondeo interbancario del banco central) guía el costo del crédito en toda la economía.',
    relatedNodeId: 'monetaria'
  },
  {
    id: 'q172',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '172) El banco central puede utilizar sus reservas internacionales para comprar o vender divisas en el mercado, lo que afecta al tipo de cambio y, por lo tanto, a la inflación y a la competitividad de la economía, esto hace referencia a…..',
    options: [
      'Las reservas internacionales',
      'Las reservas nacionales',
      'El PIB',
      'El ahorro nacional',
      'El ahorro internacional'
    ],
    correctIndex: 0,
    explanation: 'Las reservas internacionales en moneda extranjera y oro permiten al banco central intervenir en el mercado cambiario.',
    relatedNodeId: 'balanza'
  },
  {
    id: 'q173',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '173) Se produce cuando los precios suben debido a un aumento en los costos de producción, como salarios, materias primas o energía.',
    options: [
      'Inflación de costos',
      'Inflación en gastos',
      'Deflación en costos',
      'Deflación en gatos',
      'Valor cambiario'
    ],
    correctIndex: 0,
    explanation: 'La inflación de costos o choque de oferta negativo es generada por el encarecimiento de los factores productivos primordiales.',
    relatedNodeId: 'inflacion'
  },
  {
    id: 'q174',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '174) Esta causa indica que el factor principal es el incremento en los costos de producción, lo que a su vez obliga a las empresas a subir los precios para mantener sus márgenes de beneficio',
    options: [
      'Aumento de los costos de producción',
      'Aumento de salarios',
      'Aumento de precios en materias primas',
      'Aumento en insumos',
      'Aumento en procesos'
    ],
    correctIndex: 0,
    explanation: 'El aumento general de los costos de producción fuerza a las empresas a ajustar al alza sus listas de precios.',
    relatedNodeId: 'inflacion'
  },
  {
    id: 'q175',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '175) Esta causa indica que cuando los salarios suben, los costos de mano de obra aumentan, lo que puede llevar a la inflación de costos.',
    options: [
      'Aumento de los costos de producción',
      'Aumento de precios en materias primas',
      'Aumento en insumos',
      'Aumento en procesos',
      'Aumento de salarios'
    ],
    correctIndex: 4,
    explanation: 'Las presiones salariales por encima del crecimiento de la productividad elevan los costos laborales unitarios.',
    relatedNodeId: 'empleo'
  },
  {
    id: 'q176',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '176) Esta causa indica que si las materias primas se encarecen, las empresas que las utilizan para producir sus bienes o servicios también deben subir sus precios.',
    options: [
      'Aumento de los costos de producción',
      'Aumento de precios en materias primas',
      'Aumento en insumos',
      'Aumento en procesos',
      'Aumento de salarios'
    ],
    correctIndex: 1,
    explanation: 'El encarecimiento de insumos básicos (energía, petróleo, metales) se propaga a los precios finales de la cadena de suministro.',
    relatedNodeId: 'inflacion'
  },
  {
    id: 'q177',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '177) Esta consecuencia se presenta cuando los precios suben, los consumidores tienen menos dinero para gastar, lo que puede reducir la demanda y afectar la economía en general.',
    options: [
      'Disminución del ahorro',
      'Disminución del poder adquisitivo',
      'Disminución del gasto',
      'Disminución del costo',
      'Disminución de la inversión'
    ],
    correctIndex: 1,
    explanation: 'La pérdida de poder adquisitivo por inflación deprime los salarios reales y reduce el volumen de consumo.',
    relatedNodeId: 'inflacion'
  },
  {
    id: 'q178',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '178) Son plataformas, físicas o virtuales, donde se intercambian instrumentos financieros como acciones, bonos y divisas.',
    options: [
      'Mercados financieros',
      'Mercados tangibles',
      'Mercados intangibles',
      'Mercados de intercambio',
      'Mercados contemporáneos'
    ],
    correctIndex: 0,
    explanation: 'Los mercados financieros canalizan el ahorro hacia la inversión negociando títulos e instrumentos de deuda y capital.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q179',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '179) Este refleja la cantidad de dinero que se debe pagar para adquirirlo en el momento actual y estos fluctúan en función de factores como la oferta y la demanda, las expectativas de los inversores y la evolución de la economía.',
    options: [
      'El precio de un activo',
      'El precio de un activo financiero',
      'El costo de un activo',
      'El costo de un activo financiero',
      'El tipo de cambio'
    ],
    correctIndex: 0,
    explanation: 'El precio de mercado de un activo descuenta en tiempo real la oferta, demanda y expectativas económicas.',
    relatedNodeId: 'inversion'
  },
  {
    id: 'q180',
    blockNumber: 9,
    blockTitle: 'Bloque 9: Propiedades del Dinero, Oferta/Demanda Monetaria e Inflación',
    question: '180) Es un acuerdo entre dos partes para comprar o vender un activo en una fecha futura a un precio acordado en el presente.',
    options: [
      'Contrato Forward',
      'Curva de retorno',
      'Oferta agregada',
      'Demanda agregada',
      'Tipo de cambio'
    ],
    correctIndex: 0,
    explanation: 'Un contrato Forward es un instrumento financiero a plazo para fijar hoy el precio de una transacción futura.',
    relatedNodeId: 'inversion'
  },

  // ==========================================
  // BLOQUE 10: Preguntas 181 - 200 (Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios)
  // ==========================================
  {
    id: 'q181',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '181) Es una herramienta valiosa para comprender las expectativas del mercado sobre el futuro económico y las tasas de interés, y puede ser utilizada para tomar decisiones de inversión y política monetaria.',
    options: [
      'Contrato Forward',
      'Oferta agregada',
      'Demanda agregada',
      'Tipo de cambio',
      'Curva de retorno'
    ],
    correctIndex: 4,
    explanation: 'La curva de retorno o rendimiento (Yield Curve) plasma las tasas de interés en función del plazo de los bonos y anticipa ciclos económicos.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q182',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '182) A menudo esta se representa como una curva que muestra cómo la producción total (PIB real) cambia a medida que los precios cambian.',
    options: [
      'Contrato Forward',
      'Demanda agregada',
      'La oferta agregada',
      'Tipo de cambio',
      'Curva de retorno'
    ],
    correctIndex: 2,
    explanation: 'La curva de oferta agregada muestra la relación entre el nivel general de precios y la cantidad total de producción real ofrecida.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q183',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '183) Es la suma de la demanda de bienes y servicios por parte de todos los sectores económicos (hogares, empresas, gobierno y el sector externo).',
    options: [
      'Contrato Forward',
      'Tipo de cambio',
      'Curva de retorno',
      'La demanda agregada',
      'La oferta agregada'
    ],
    correctIndex: 3,
    explanation: 'La demanda agregada totaliza el gasto planificado por todos los agentes: DA = C + I + G + XN.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q184',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '184) Son herramientas esenciales para comprender las fluctuaciones económicas, la inflación, el desempleo y la efectividad de las políticas económicas.',
    options: [
      'Tipo de cambio',
      'Curva de retorno',
      'La demanda agregada',
      'La oferta agregada',
      'Oferta y demanda agregada'
    ],
    correctIndex: 4,
    explanation: 'El modelo de Oferta y Demanda Agregada es el marco primordial para el análisis macroeconómico de equilibrio general.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q185',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '185) Es una fase del ciclo económico',
    options: [
      'Recuperación',
      'Crédito bancario',
      'Oferta agregada',
      'Demanda agregada',
      'Desarrollo estructural'
    ],
    correctIndex: 0,
    explanation: 'La recuperación es la etapa ascendente del ciclo donde la producción y el empleo comienzan a reactivarse.',
    relatedNodeId: 'ciclo'
  },
  {
    id: 'q186',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '186) Es un préstamo de dinero que un banco otorga a un cliente con la obligación de que este lo devuelva, junto con intereses.',
    options: [
      'Oferta agregada',
      'Demanda agregada',
      'Recesión',
      'Crédito bancario',
      'Recuperación'
    ],
    correctIndex: 3,
    explanation: 'El crédito bancario es la operación activa donde la institución presta fondos con el compromiso de amortización e intereses.',
    relatedNodeId: 'tasa_interes'
  },
  {
    id: 'q187',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '187) Representa la cantidad total de bienes y servicios que las empresas están dispuestas a producir y vender en un período determinado, a diferentes niveles de precios.',
    options: [
      'Oferta agregada',
      'Demanda agregada',
      'Costos de producción',
      'Gastos de consumo',
      'La nueva demanda agregada'
    ],
    correctIndex: 0,
    explanation: 'La oferta agregada cuantifica el volumen global de producción que las empresas planean vender.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q188',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '188) Refleja la cantidad total de bienes y servicios que los agentes económicos (familias, empresas, gobierno y el resto del mundo) están dispuestos a comprar a diferentes niveles de precios.',
    options: [
      'Oferta agregada',
      'Costos de producción',
      'Gastos de consumo',
      'La nueva demanda agregada',
      'Demanda agregada'
    ],
    correctIndex: 4,
    explanation: 'La demanda agregada representa la intención de compra global de todos los sectores de la economía.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q189',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '189) La oferta agregada está integrada por',
    options: [
      'Oferta agregada',
      'Gastos de consumo',
      'Costos de producción',
      'La nueva demanda agregada',
      'Demanda agregada'
    ],
    correctIndex: 2,
    explanation: 'Los costos de producción (salarios, insumos, energía) determinan directamente la curva de oferta agregada.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q190',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '190) La demanda agregada está integrada por',
    options: [
      'Oferta agregada',
      'Gasto de consumo',
      'Costos de producción',
      'La nueva demanda agregada',
      'Demanda agregada'
    ],
    correctIndex: 1,
    explanation: 'El gasto de consumo familiar (C) es el componente de mayor peso en la demanda agregada.',
    relatedNodeId: 'consumo'
  },
  {
    id: 'q191',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '191) Se refiere a una curva de demanda agregada que se ha desplazado, ya sea hacia la derecha (aumentando la demanda) o hacia la izquierda (disminuyendo la demanda)',
    options: [
      'La nueva demanda agregada',
      'Oferta agregada',
      'Gasto de consumo',
      'Costos de producción',
      'Demanda agregada'
    ],
    correctIndex: 0,
    explanation: 'Los choques exógenos o políticas macroeconómicas generan una nueva posición para la curva de demanda agregada.',
    relatedNodeId: 'pib'
  },
  {
    id: 'q192',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '192) Es un actor que puede desplazar la demanda agregada',
    options: [
      'Oferta agregada',
      'Gasto de consumo',
      'Costos de producción',
      'Demanda agregada',
      'Políticas monetarias'
    ],
    correctIndex: 4,
    explanation: 'Las políticas monetarias (variación de tasas y liquidez) desplazan la curva de demanda agregada.',
    relatedNodeId: 'monetaria'
  },
  {
    id: 'q193',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '193) También llamado flotante, permite que el valor de la moneda se determine por la oferta y la demanda en el mercado de divisas.',
    options: [
      'Estabilidad',
      'Tipo de cambio flexible',
      'Política monetaria',
      'Restricciones monetarias',
      'Ajuste automático'
    ],
    correctIndex: 1,
    explanation: 'En el régimen de tipo de cambio flexible o flotante, la cotización de la divisa se equilibra por el libre mercado.',
    relatedNodeId: 'tipo_cambio'
  },
  {
    id: 'q194',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '194) Esta ventaja de un tipo de cambio fijo reduce la volatilidad y la incertidumbre en las transacciones internacionales.',
    options: [
      'Tipo de cambio flexible',
      'Política monetaria',
      'Estabilidad',
      'Restricciones monetarias',
      'Ajuste automático'
    ],
    correctIndex: 2,
    explanation: 'La estabilidad cambiaria del tipo de cambio fijo reduce la incertidumbre en el comercio exterior.',
    relatedNodeId: 'tipo_cambio'
  },
  {
    id: 'q195',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '195) Esta desventaja de un tipo de cambio fijo indica que el banco central debe priorizar la estabilidad del tipo de cambio, lo que puede limitar su capacidad para ajustar la política monetaria en respuesta a otros factores económicos.',
    options: [
      'Restricciones a la política monetaria',
      'Tipo de cambio flexible',
      'Política monetaria',
      'Restricciones monetarias',
      'Ajuste automático'
    ],
    correctIndex: 0,
    explanation: 'Bajo paridad fija y libre capital, el banco central pierde la autonomía para orientar su política monetaria hacia objetivos domésticos.',
    relatedNodeId: 'monetaria'
  },
  {
    id: 'q196',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '196) Esta ventaja de un tipo de cambio flexible indica que el mercado puede ajustar el tipo de cambio en respuesta a cambios en la economía, como déficit o superávits en la balanza de pagos.',
    options: [
      'Volatilidad',
      'Tipo de cambio flexible',
      'Política monetaria',
      'Ajuste automático',
      'Restricciones monetarias'
    ],
    correctIndex: 3,
    explanation: 'El ajuste automático cambiario absorbe shocks externos equilibrando la cuenta corriente sin requerir pérdida de reservas.',
    relatedNodeId: 'tipo_cambio'
  },
  {
    id: 'q197',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '197) Esta desventaja de un tipo de cambio flexible indica que el tipo de cambio puede ser muy variable, lo que puede causar incertidumbre en las transacciones internacionales.',
    options: [
      'Tipo de cambio flexible',
      'Política monetaria',
      'Ajuste automático',
      'Restricciones monetarias',
      'Volatilidad'
    ],
    correctIndex: 4,
    explanation: 'La volatilidad cambiaria incrementa el riesgo de tipo de cambio para empresas importadoras y exportadoras.',
    relatedNodeId: 'tipo_cambio'
  },
  {
    id: 'q198',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '198) Estas se caracterizan por fases de auge, recesión, recuperación y auge, que se repiten a lo largo del tiempo.',
    options: [
      'Fluctuaciones, ciclos económicos o ciclos comerciales',
      'Política monetaria',
      'Ajuste automático',
      'Restricciones monetarias',
      'Volatilidad'
    ],
    correctIndex: 0,
    explanation: 'Los ciclos económicos o fluctuaciones comerciales se componen de las fases recurrentes de auge, recesión y recuperación.',
    relatedNodeId: 'ciclo'
  },
  {
    id: 'q199',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '199) Esta fase del ciclo económico indica que la economía alcanza su máximo nivel de actividad, con alta demanda, pleno empleo y crecimiento económico.',
    options: [
      'Auge',
      'Depresión',
      'Política monetaria',
      'Ajuste automático',
      'Volatilidad'
    ],
    correctIndex: 0,
    explanation: 'El auge o cima del ciclo es el punto de máxima actividad económica con alta demanda y pleno empleo.',
    relatedNodeId: 'ciclo'
  },
  {
    id: 'q200',
    blockNumber: 10,
    blockTitle: 'Bloque 10: Curva de Retorno, Oferta/Demanda Agregada y Regímenes Cambiarios',
    question: '200) Esta fase del ciclo económico indica que la economía alcanza su mínimo nivel de actividad, con alto desempleo, baja demanda y caída de la producción',
    options: [
      'Auge',
      'Política monetaria',
      'Ajuste automático',
      'Volatilidad',
      'Depresión'
    ],
    correctIndex: 4,
    explanation: 'La depresión es el punto de mínimo nivel de actividad económica caracterizado por desplome del producto y desempleo agudo.',
    relatedNodeId: 'ciclo'
  }
];
