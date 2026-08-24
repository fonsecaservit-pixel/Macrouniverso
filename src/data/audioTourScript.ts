import { AudioTourAct } from '../types/macrocosmos';

export const AUDIO_TOUR_ACTS: AudioTourAct[] = [
  {
    id: 'act_1',
    actNumber: 1,
    title: 'Introducción: Bienvenidos al Cosmos',
    subtitle: 'El despegue hacia el universo macroeconómico',
    timestampLabel: '0:00 - 0:15',
    startSeconds: 0,
    endSeconds: 15,
    dialogues: [
      {
        id: 'act1_d1',
        speaker: 'narrador',
        speakerTitle: 'Narrador Principal',
        text: 'Bienvenidos a Macrocosmos: El Universo Económico. Hoy despegamos en un viaje único donde la inmensidad del espacio exterior se fusiona con la ciencia que rige nuestro bienestar diario.',
        approxDurationSeconds: 8,
        actionType: 'reset_view',
        zoomLevel: 1.0,
        physicsSpeed: 1.0
      },
      {
        id: 'act1_d2',
        speaker: 'guia',
        speakerTitle: 'Guía de Navegación',
        text: 'Imagina que las variables que controlan la riqueza, los empleos y los precios de un país no son solo números en un pizarrón, sino planetas orbitando un sol central. ¡Enciende tus propulsores, porque la interfaz ya está activa!',
        approxDurationSeconds: 7,
        actionType: 'focus_node',
        targetNodeId: 'macrocosmos_core'
      }
    ]
  },
  {
    id: 'act_2',
    actNumber: 2,
    title: 'Zona Interactiva: Navegando el Sistema Conceptual',
    subtitle: 'Controles orbitales, zoom y gravedad conceptual',
    timestampLabel: '0:15 - 0:45',
    startSeconds: 15,
    endSeconds: 45,
    dialogues: [
      {
        id: 'act2_d1',
        speaker: 'narrador',
        speakerTitle: 'Narrador Principal',
        text: 'Lo que ves en el centro de tu pantalla es nuestro Sistema Solar Conceptual. El núcleo brillante, nuestra estrella central, es la Macroeconomía, el enfoque que estudia los indicadores globales del proceso económico.',
        approxDurationSeconds: 10,
        actionType: 'focus_node',
        targetNodeId: 'macrocosmos_core',
        zoomLevel: 1.15
      },
      {
        id: 'act2_d2',
        speaker: 'guia',
        speakerTitle: 'Guía de Navegación',
        text: 'Es una zona totalmente dinámica. Prueba deslizar los controles de tu panel interactivo: Con el control de zoom, puedes acercarte para examinar de cerca cada cuerpo celeste o alejarte para ver la constelación económica completa.',
        approxDurationSeconds: 10,
        actionType: 'set_zoom',
        zoomLevel: 1.35
      },
      {
        id: 'act2_d3',
        speaker: 'guia',
        speakerTitle: 'Guía de Navegación',
        text: 'Con el regulador de velocidad orbital, puedes acelerar el movimiento de los planetas conceptuales o detener el universo por completo para analizar un elemento estático.',
        approxDurationSeconds: 6,
        actionType: 'set_speed',
        physicsSpeed: 2.0
      },
      {
        id: 'act2_d4',
        speaker: 'guia',
        speakerTitle: 'Guía de Navegación',
        text: '¿Quieres ver cómo se conecta todo? Activa el Panel del Mapa Conceptual para desplegar el árbol de interacciones que une a todas las variables. ¡Es asombroso ver cómo cada planeta jala gravitacionalmente a los demás!',
        approxDurationSeconds: 8,
        actionType: 'toggle_links',
        showLinks: true,
        physicsSpeed: 1.0,
        zoomLevel: 0.95
      }
    ]
  },
  {
    id: 'act_3',
    actNumber: 3,
    title: 'Zona de Detalles: El Recorrido por los Planetas',
    subtitle: 'PIB, Balanza, Ciclo, Fiscal, Monetaria, Consumo, Inversión e Impuestos',
    timestampLabel: '0:45 - 2:00',
    startSeconds: 45,
    endSeconds: 120,
    dialogues: [
      {
        id: 'act3_d1',
        speaker: 'narrador',
        speakerTitle: 'Narrador Principal',
        text: 'Si haces clic en cualquiera de los planetas, la Zona de Detalles en el panel lateral se iluminará de inmediato con la información precisa de nuestras fuentes académicas. Iniciemos el recorrido orbital:',
        approxDurationSeconds: 9,
        actionType: 'focus_node',
        targetNodeId: 'pib'
      },
      {
        id: 'act3_d2',
        speaker: 'guia',
        speakerTitle: 'Guía de Navegación',
        text: 'Nos acercamos al Planeta PIB (Producto Interno Bruto), que es la suma del valor de todos los bienes y servicios producidos en un país durante un período específico. Es el termómetro de la actividad productiva.',
        approxDurationSeconds: 12,
        actionType: 'focus_node',
        targetNodeId: 'pib',
        zoomLevel: 1.4
      },
      {
        id: 'act3_d3',
        speaker: 'narrador',
        speakerTitle: 'Narrador Principal',
        text: 'Justo al lado orbita el Planeta Balanza. Al seleccionarlo, verás que la Balanza Comercial mide la diferencia entre las exportaciones e importaciones de bienes y servicios, mientras que la Balanza de Pagos es un registro mucho más amplio que incluye también los movimientos de capital y las transacciones financieras internacionales.',
        approxDurationSeconds: 18,
        actionType: 'focus_node',
        targetNodeId: 'balanza',
        zoomLevel: 1.3
      },
      {
        id: 'act3_d4',
        speaker: 'guia',
        speakerTitle: 'Guía de Navegación',
        text: 'Cuidado al pasar cerca del Planeta Ciclo Económico. Este mundo pasa por fluctuaciones recurrentes de largo plazo. Observa sus cuatro fases en tiempo real: desde la recuperación inicial y el auge productivo, hasta la inevitable desaceleración en la recesión y el punto más bajo en la depresión.',
        approxDurationSeconds: 17,
        actionType: 'focus_node',
        targetNodeId: 'ciclo',
        zoomLevel: 1.35
      },
      {
        id: 'act3_d5',
        speaker: 'narrador',
        speakerTitle: 'Narrador Principal',
        text: 'Ahora entramos en la órbita de las políticas de control, representadas por dos lunas gemelas: la Política Fiscal —las decisiones del gobierno para gestionar los ingresos por impuestos y el gasto público— y la Política Monetaria —las acciones del Banco Central para influir en la oferta de dinero y las tasas de interés con el fin de controlar la inflación. Ambas pueden ser expansivas o restrictivas según la fase del ciclo.',
        approxDurationSeconds: 22,
        actionType: 'focus_node',
        targetNodeId: 'fiscal',
        zoomLevel: 1.25
      },
      {
        id: 'act3_d6',
        speaker: 'guia',
        speakerTitle: 'Guía de Navegación',
        text: 'Finalmente, aterrizamos en los planetas de acción cotidiana: el Consumo, que es la utilización de bienes y servicios para satisfacer necesidades; la Inversión, donde destinamos capital actual en un activo esperando rendimientos futuros bajo cierto nivel de riesgo; y el Planeta Impuestos, ese tributo obligatorio por ley que sostiene el gasto público sin que el contribuyente reciba una contraprestación directa.',
        approxDurationSeconds: 21,
        actionType: 'focus_node',
        targetNodeId: 'consumo',
        zoomLevel: 1.25
      }
    ]
  },
  {
    id: 'act_4',
    actNumber: 4,
    title: 'Zona de Contexto: El Observatorio del Universo',
    subtitle: 'Cometas de corto y largo período, órbitas y megatendencias',
    timestampLabel: '2:00 - 2:30',
    startSeconds: 120,
    endSeconds: 150,
    dialogues: [
      {
        id: 'act4_d1',
        speaker: 'narrador',
        speakerTitle: 'Narrador Principal',
        text: 'Pero un cosmos no está completo sin sus astros errantes. Si miras hacia los límites de la pantalla, accederás al Observatorio del Universo.',
        approxDurationSeconds: 8,
        actionType: 'open_observatory'
      },
      {
        id: 'act4_d2',
        speaker: 'guia',
        speakerTitle: 'Guía de Navegación',
        text: 'Aquí estudiamos a los Cometas, esos cuerpos celestes de hielo y polvo que orbitan el sol. Descubrirás que se clasifican en cometas de corto período (aquellos con órbitas menores a 200 años, como el famoso Cometa Halley) y de largo período (provenientes de la remota Nube de Oort).',
        approxDurationSeconds: 15,
        actionType: 'open_observatory'
      },
      {
        id: 'act4_d3',
        speaker: 'narrador',
        speakerTitle: 'Narrador Principal',
        text: 'También aprenderás sobre los cometas que pasan cerca de la órbita terrestre, como el Tempel-1 o el Encke, recordándonos la perfecta armonía matemática que rige tanto la física del espacio como las leyes de la economía.',
        approxDurationSeconds: 12,
        actionType: 'open_observatory'
      }
    ]
  },
  {
    id: 'act_5',
    actNumber: 5,
    title: 'Cierre de la Misión',
    subtitle: 'El viaje apenas comienza',
    timestampLabel: '2:30 - 2:45',
    startSeconds: 150,
    endSeconds: 165,
    dialogues: [
      {
        id: 'act5_d1',
        speaker: 'guia',
        speakerTitle: 'Guía de Navegación',
        text: 'Ajusta los controles, haz clic en el primer planeta y comienza a interactuar.',
        approxDurationSeconds: 6,
        actionType: 'reset_view',
        zoomLevel: 1.0,
        physicsSpeed: 1.0
      },
      {
        id: 'act5_d2',
        speaker: 'narrador',
        speakerTitle: 'Narrador Principal',
        text: 'La economía es un universo en constante movimiento. ¡Disfruta explorando el Macrocosmos!',
        approxDurationSeconds: 8,
        actionType: 'reset_view',
        zoomLevel: 1.0
      }
    ]
  }
];

export const TOTAL_TOUR_DURATION_SECONDS = 165;
