export interface SubstanceInfo {
  id: string;
  name: string;
  icon: 'cannabis' | 'alcohol' | 'cocaina' | 'lsd' | 'hongos' | 'tusi' | 'tabaco' | 'popper';
  color: string;
  description: string;
  tunnelQuestions: TunnelQuestion[];
}

export interface TunnelQuestion {
  id: number;
  question: string;
  answer: string;
  position: 'high' | 'mid' | 'low'; // high = menor riesgo, low = mayor riesgo
  category: 'info' | 'effects' | 'risks' | 'myths' | 'signals' | 'reduction';
}

export const substancesData: SubstanceInfo[] = [
  {
    id: 'cannabis',
    name: 'Cannabis',
    icon: 'cannabis',
    color: '#00FF9D',
    description: 'Planta con efectos psicoactivos, comúnmente conocida como marihuana o weed.',
    tunnelQuestions: [
      {
        id: 1,
        question: '¿Qué es el cannabis?',
        answer: 'El cannabis es una planta que contiene más de 100 compuestos químicos llamados cannabinoides. El THC (tetrahidrocannabinol) es el principal componente psicoactivo que produce el "high".',
        position: 'high',
        category: 'info'
      },
      {
        id: 2,
        question: '¿Cuáles son sus efectos principales?',
        answer: 'Relajación, alteración de la percepción del tiempo, aumento del apetito, euforia leve, alteración de la memoria a corto plazo, disminución de la coordinación motora.',
        position: 'high',
        category: 'effects'
      },
      {
        id: 3,
        question: 'Mito: El cannabis no es adictivo',
        answer: 'FALSO. Aproximadamente el 9% de los usuarios desarrollan dependencia. Este porcentaje aumenta al 17% si se comienza a usar en la adolescencia y al 25-50% en usuarios diarios.',
        position: 'mid',
        category: 'myths'
      },
      {
        id: 4,
        question: '¿Qué riesgos tiene su consumo?',
        answer: 'Problemas respiratorios (si se fuma), afectación del desarrollo cerebral en adolescentes, riesgo de dependencia psicológica, posible desencadenamiento de trastornos psicóticos en personas predispuestas.',
        position: 'low',
        category: 'risks'
      },
      {
        id: 5,
        question: '¿Señales de consumo problemático?',
        answer: 'Necesidad de consumir más para lograr el mismo efecto, dificultad para reducir o dejar de consumir, abandono de actividades importantes, consumo a pesar de problemas evidentes.',
        position: 'low',
        category: 'signals'
      },
      {
        id: 6,
        question: 'Reducción de daños',
        answer: 'Si decides consumir: Evita fumar (considera vaporizadores), no mezcles con alcohol u otras sustancias, no conduzcas bajo sus efectos, espera a la edad adulta para minimizar daños cerebrales.',
        position: 'mid',
        category: 'reduction'
      }
    ]
  },
  {
    id: 'alcohol',
    name: 'Alcohol',
    icon: 'alcohol',
    color: '#3AC8FF',
    description: 'Sustancia psicoactiva depresora del sistema nervioso central, legal y socialmente aceptada.',
    tunnelQuestions: [
      {
        id: 1,
        question: '¿Qué es el alcohol?',
        answer: 'El alcohol etílico (etanol) es un depresor del sistema nervioso central producido por la fermentación de azúcares. Es la droga recreativa más consumida en el mundo.',
        position: 'high',
        category: 'info'
      },
      {
        id: 2,
        question: '¿Cuáles son sus efectos?',
        answer: 'Desinhibición, euforia inicial, relajación, disminución de reflejos y coordinación, alteración del juicio, somnolencia. En dosis altas: náuseas, vómitos, pérdida de consciencia.',
        position: 'high',
        category: 'effects'
      },
      {
        id: 3,
        question: 'Mito: El alcohol ayuda a dormir mejor',
        answer: 'FALSO. Aunque puede facilitar el inicio del sueño, el alcohol fragmenta el sueño REM y reduce su calidad, causando despertares frecuentes y sueño no reparador.',
        position: 'mid',
        category: 'myths'
      },
      {
        id: 4,
        question: '¿Riesgos del consumo?',
        answer: 'Intoxicación aguda (coma etílico), accidentes, violencia, daño hepático (cirrosis), dependencia física y psicológica, aumento de riesgo de cánceres, problemas cardiovasculares.',
        position: 'low',
        category: 'risks'
      },
      {
        id: 5,
        question: '¿Cuándo es un problema?',
        answer: 'Beber solo/a frecuentemente, consumir para afrontar emociones, incremento progresivo de cantidad, síntomas de abstinencia (temblores, ansiedad), problemas en estudios/trabajo/relaciones.',
        position: 'low',
        category: 'signals'
      },
      {
        id: 6,
        question: 'Reducción de daños',
        answer: 'Alterna bebidas alcohólicas con agua, come antes y durante el consumo, establece un límite antes de empezar, nunca conduzcas o tomes decisiones importantes bajo sus efectos, evita mezclar con medicamentos.',
        position: 'mid',
        category: 'reduction'
      }
    ]
  },
  {
    id: 'cocaina',
    name: 'Cocaína',
    icon: 'cocaina',
    color: '#FFFFFF',
    description: 'Estimulante potente del sistema nervioso central derivado de la planta de coca.',
    tunnelQuestions: [
      {
        id: 1,
        question: '¿Qué es la cocaína?',
        answer: 'Alcaloide extraído de las hojas de coca. Es un potente estimulante del SNC que aumenta los niveles de dopamina en el cerebro, generando euforia intensa pero breve.',
        position: 'high',
        category: 'info'
      },
      {
        id: 2,
        question: 'Efectos inmediatos',
        answer: 'Euforia intensa, aumento de energía y alerta, disminución del apetito, hiperactividad, aumento de confianza. Duración: 15-30 minutos (inhalada), 5-10 minutos (fumada como crack).',
        position: 'mid',
        category: 'effects'
      },
      {
        id: 3,
        question: 'Mito: Solo es peligrosa si la usas mucho',
        answer: 'FALSO. Incluso una sola dosis puede causar infarto, arritmias cardíacas fatales o accidente cerebrovascular. El riesgo cardiovascular existe desde el primer consumo.',
        position: 'low',
        category: 'myths'
      },
      {
        id: 4,
        question: '¿Riesgos graves?',
        answer: 'Alto potencial adictivo, daño nasal/pulmonar, problemas cardíacos (infartos, arritmias), convulsiones, paranoia y psicosis, sobredosis potencialmente mortal, deterioro cognitivo.',
        position: 'low',
        category: 'risks'
      },
      {
        id: 5,
        question: 'Señales de dependencia',
        answer: 'Tolerancia rápida (necesitas más), fuertes antojos, consumo compulsivo en atracones, irritabilidad y depresión sin la sustancia, continuar a pesar de consecuencias graves.',
        position: 'low',
        category: 'signals'
      },
      {
        id: 6,
        question: 'Reducción de daños',
        answer: 'Si consumes: Nunca compartas elementos de inhalación, evita mezclar (especialmente con alcohol), hidrátate, descansa entre consumos, ten presente que la pureza es impredecible, busca ayuda profesional.',
        position: 'mid',
        category: 'reduction'
      }
    ]
  },
  {
    id: 'lsd',
    name: 'LSD',
    icon: 'lsd',
    color: '#A84EFF',
    description: 'Dietilamida del ácido lisérgico, un potente alucinógeno sintético.',
    tunnelQuestions: [
      {
        id: 1,
        question: '¿Qué es el LSD?',
        answer: 'El LSD es un alucinógeno semisintético derivado del ácido lisérgico. Altera profundamente la percepción, el pensamiento y el estado de ánimo. Efectos duran 8-12 horas.',
        position: 'high',
        category: 'info'
      },
      {
        id: 2,
        question: 'Efectos principales',
        answer: 'Alucinaciones visuales y auditivas, distorsión del tiempo, sinestesia (mezcla de sentidos), intensificación emocional, cambios en el pensamiento, dilatación pupilar, experiencias místicas o aterradoras.',
        position: 'mid',
        category: 'effects'
      },
      {
        id: 3,
        question: 'Mito: El LSD te hace ver cosas que no existen',
        answer: 'PARCIALMENTE CIERTO. Más que crear objetos inexistentes, el LSD distorsiona lo que ya existe: colores intensos, patrones en movimiento, objetos que respiran. Las alucinaciones verdaderas son menos comunes.',
        position: 'mid',
        category: 'myths'
      },
      {
        id: 4,
        question: '¿Riesgos principales?',
        answer: '"Mal viaje" (pánico intenso, paranoia), desencadenamiento de trastornos psicóticos en personas predispuestas, flashbacks (HPPD), decisiones peligrosas por alteración del juicio, ansiedad y pánico prolongado.',
        position: 'low',
        category: 'risks'
      },
      {
        id: 5,
        question: '¿Señales de uso problemático?',
        answer: 'Uso frecuente para escapar de la realidad, flashbacks persistentes que interfieren con la vida diaria, ansiedad crónica post-consumo, necesidad de aumentar dosis, aislamiento social.',
        position: 'low',
        category: 'signals'
      },
      {
        id: 6,
        question: 'Reducción de daños',
        answer: 'Usa en ambiente seguro con personas de confianza, ten un "cuidador" sobrio, evita si tienes historial de problemas psiquiátricos, comienza con dosis bajas, no mezcles con otras sustancias, evita espacios públicos.',
        position: 'mid',
        category: 'reduction'
      }
    ]
  },
  {
    id: 'hongos',
    name: 'Hongos Psilocibios',
    icon: 'hongos',
    color: '#4EFFA1',
    description: 'Hongos que contienen psilocibina, un compuesto alucinógeno natural.',
    tunnelQuestions: [
      {
        id: 1,
        question: '¿Qué son los hongos psilocibios?',
        answer: 'Hongos que contienen psilocibina y psilocina, compuestos alucinógenos naturales. Existen más de 180 especies. Efectos similares al LSD pero generalmente más suaves y de menor duración (4-6 horas).',
        position: 'high',
        category: 'info'
      },
      {
        id: 2,
        question: 'Efectos comunes',
        answer: 'Alteraciones visuales, euforia o ansiedad, risas incontrolables, introspección profunda, cambios en la percepción del tiempo, náuseas iniciales, sensación de conexión espiritual.',
        position: 'mid',
        category: 'effects'
      },
      {
        id: 3,
        question: 'Mito: Los hongos son seguros porque son naturales',
        answer: 'FALSO. "Natural" no significa "seguro". Los hongos pueden causar experiencias aterradoras, existe riesgo de confundir especies (algunas son tóxicas y mortales), y pueden desencadenar problemas psicológicos.',
        position: 'low',
        category: 'myths'
      },
      {
        id: 4,
        question: '¿Qué riesgos tienen?',
        answer: 'Experiencias traumáticas ("malos viajes"), náuseas y vómitos, riesgo de ingerir hongos tóxicos por error, desencadenamiento de psicosis, flashbacks, comportamientos peligrosos por desorientación.',
        position: 'low',
        category: 'risks'
      },
      {
        id: 5,
        question: 'Señales de problema',
        answer: 'Uso frecuente para escapar de problemas, flashbacks recurrentes, ansiedad o paranoia persistente, necesidad de repetir la experiencia constantemente, deterioro en funcionamiento diario.',
        position: 'low',
        category: 'signals'
      },
      {
        id: 6,
        question: 'Reducción de daños',
        answer: 'Asegúrate de la identificación correcta del hongo, comienza con dosis baja, usa en lugar seguro con personas de confianza, evita si tienes predisposición a problemas mentales, mantén hidratación.',
        position: 'mid',
        category: 'reduction'
      }
    ]
  },
  {
    id: 'tusi',
    name: 'Tusi (2C-B)',
    icon: 'tusi',
    color: '#FF00FF',
    description: 'Mezcla variable de sustancias, generalmente contiene ketamina, MDMA, y otros componentes.',
    tunnelQuestions: [
      {
        id: 1,
        question: '¿Qué es el tusi?',
        answer: 'Conocido como "cocaína rosa" o "tusibi", es una mezcla impredecible que raramente contiene 2C-B real. Usualmente incluye ketamina, MDMA, cafeína, y colorantes. Su composición varía enormemente.',
        position: 'high',
        category: 'info'
      },
      {
        id: 2,
        question: 'Efectos reportados',
        answer: 'Varían según composición: euforia, alucinaciones leves, disociación, aumento de energía, alteración sensorial. La imprevisibilidad de la mezcla hace los efectos muy variables.',
        position: 'mid',
        category: 'effects'
      },
      {
        id: 3,
        question: 'Mito: El tusi es 2C-B puro',
        answer: 'FALSO. Estudios muestran que la mayoría del "tusi" NO contiene 2C-B. Es una mezcla de mercadeo que puede incluir ketamina, MDMA, cafeína, y otras sustancias desconocidas.',
        position: 'low',
        category: 'myths'
      },
      {
        id: 4,
        question: '¿Riesgos principales?',
        answer: 'Composición desconocida e impredecible, riesgo de sobredosis por mezclas peligrosas, interacciones adversas, toxicidad hepática/renal, problemas cardíacos, daño cerebral por contaminantes.',
        position: 'low',
        category: 'risks'
      },
      {
        id: 5,
        question: 'Señales de consumo problemático',
        answer: 'Consumo frecuente buscando efectos específicos, mezcla con otras sustancias, síntomas de depresión o ansiedad post-consumo, problemas cognitivos, aislamiento social.',
        position: 'low',
        category: 'signals'
      },
      {
        id: 6,
        question: 'Reducción de daños',
        answer: 'Comprende que NO sabes qué estás consumiendo realmente. Si decides usar: dosis muy pequeña inicial, nunca mezcles con otras sustancias, ten compañía sobria, considera kits de testeo (aunque difíciles de interpretar con mezclas).',
        position: 'mid',
        category: 'reduction'
      }
    ]
  },
  {
    id: 'tabaco',
    name: 'Tabaco',
    icon: 'tabaco',
    color: '#00C853',
    description: 'Planta cuyas hojas contienen nicotina, una de las sustancias más adictivas.',
    tunnelQuestions: [
      {
        id: 1,
        question: '¿Qué es el tabaco?',
        answer: 'Producto derivado de las hojas de Nicotiana tabacum que contiene nicotina, un estimulante altamente adictivo. Es la causa prevenible de muerte más importante a nivel mundial.',
        position: 'high',
        category: 'info'
      },
      {
        id: 2,
        question: 'Efectos de la nicotina',
        answer: 'Estimulación inicial, aumento de alerta, reducción temporal del apetito, sensación de relajación (paradójica), aumento de frecuencia cardíaca y presión arterial.',
        position: 'mid',
        category: 'effects'
      },
      {
        id: 3,
        question: 'Mito: Los cigarrillos electrónicos son seguros',
        answer: 'FALSO. Aunque pueden tener menos químicos que los cigarrillos tradicionales, aún contienen nicotina (altamente adictiva) y sustancias potencialmente dañinas. No son "seguros", solo "menos dañinos" que fumar.',
        position: 'mid',
        category: 'myths'
      },
      {
        id: 4,
        question: '¿Riesgos del tabaquismo?',
        answer: 'Cáncer (pulmón, boca, garganta, vejiga), enfermedades cardíacas, EPOC, accidentes cerebrovasculares, infertilidad, envejecimiento prematuro, adicción severa. Mata a más de 8 millones de personas al año.',
        position: 'low',
        category: 'risks'
      },
      {
        id: 5,
        question: '¿Señales de dependencia?',
        answer: 'Necesidad de fumar al despertar, irritabilidad sin nicotina, múltiples intentos fallidos de dejar, fumar a pesar de problemas de salud evidentes, fumar más de lo planeado.',
        position: 'low',
        category: 'signals'
      },
      {
        id: 6,
        question: 'Cómo dejarlo',
        answer: 'Busca apoyo profesional (terapia, grupos), considera terapias de reemplazo de nicotina (parches, chicles), identifica y evita triggers, establece fecha específica para dejar, prepárate para síntomas de abstinencia.',
        position: 'mid',
        category: 'reduction'
      }
    ]
  },
  {
    id: 'popper',
    name: 'Popper',
    icon: 'popper',
    color: '#3AC8FF',
    description: 'Nitritos de alquilo inhalados que producen euforia breve y relajación muscular.',
    tunnelQuestions: [
      {
        id: 1,
        question: '¿Qué es el popper?',
        answer: 'Nombre coloquial para nitritos de alquilo (amilo, butilo, isobutilo). Líquido volátil inhalado que produce efectos muy breves (1-2 minutos) de euforia y vasodilatación.',
        position: 'high',
        category: 'info'
      },
      {
        id: 2,
        question: 'Efectos inmediatos',
        answer: 'Sensación de euforia intensa pero breve, mareo, aumento de ritmo cardíaco, relajación de músculos lisos, sensación de calor, desinhibición. Duración: 1-5 minutos.',
        position: 'mid',
        category: 'effects'
      },
      {
        id: 3,
        question: 'Mito: El popper es inofensivo',
        answer: 'FALSO. Puede causar dolores de cabeza severos, hipotensión peligrosa, metahemoglobinemia (reduce oxígeno en sangre), quemaduras químicas, pérdida temporal de visión, y es MUY peligroso con Viagra/Cialis.',
        position: 'low',
        category: 'myths'
      },
      {
        id: 4,
        question: '¿Riesgos principales?',
        answer: 'Caída súbita de presión arterial, riesgo cardiovascular, quemaduras de piel y mucosas, pérdida de conocimiento, aspiración accidental (puede ser fatal), daño ocular, muerte súbita si se combina con medicamentos para disfunción eréctil.',
        position: 'low',
        category: 'risks'
      },
      {
        id: 5,
        question: 'Señales de uso problemático',
        answer: 'Uso frecuente en situaciones sexuales, dolores de cabeza crónicos, problemas de piel alrededor de nariz/boca, dependencia psicológica, uso a pesar de efectos adversos evidentes.',
        position: 'low',
        category: 'signals'
      },
      {
        id: 6,
        question: 'Reducción de daños',
        answer: 'NUNCA mezcles con Viagra/Cialis/Levitra (puede ser fatal), no ingieras ni apliques en piel, ventila bien el área, evita uso repetido en corto tiempo, siéntate al usarlo, nunca uses si tienes problemas cardíacos.',
        position: 'mid',
        category: 'reduction'
      }
    ]
  }
];
