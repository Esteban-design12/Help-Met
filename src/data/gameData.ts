export interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

export interface DecisionScenario {
  id: number;
  situation: string;
  options: DecisionOption[];
}

export interface DecisionOption {
  text: string;
  consequence: string;
  isResponsible: boolean;
  points: number;
}

export interface MythStatement {
  id: number;
  statement: string;
  isMyth: boolean;
  explanation: string;
}

export const triviaQuestions: TriviaQuestion[] = [
  {
    id: 1,
    question: '¿Qué porcentaje de usuarios de cannabis desarrolla dependencia si comienzan en la adolescencia?',
    options: ['5%', '10%', '17%', '25%'],
    correctAnswer: 2,
    explanation: 'Aproximadamente el 17% de quienes comienzan a usar cannabis en la adolescencia desarrollan dependencia, comparado con el 9% de los adultos.',
    category: 'Cannabis'
  },
  {
    id: 2,
    question: '¿Cuánto tiempo permanece el alcohol afectando tu capacidad de conducir después del último trago?',
    options: ['1 hora', '2-3 horas', '4-6 horas', 'Más de 6 horas'],
    correctAnswer: 3,
    explanation: 'El alcohol puede afectar tu capacidad de conducir por más de 6 horas, dependiendo de la cantidad consumida y tu metabolismo.',
    category: 'Alcohol'
  },
  {
    id: 3,
    question: '¿Cuál es el principal riesgo de mezclar popper con medicamentos para disfunción eréctil?',
    options: ['Dolor de cabeza', 'Náuseas', 'Caída peligrosa de presión arterial', 'Mareo leve'],
    correctAnswer: 2,
    explanation: 'La combinación puede causar una caída súbita y peligrosa de la presión arterial que puede ser fatal.',
    category: 'Popper'
  },
  {
    id: 4,
    question: '¿Qué sustancia es la causa prevenible de muerte más importante a nivel mundial?',
    options: ['Cocaína', 'Alcohol', 'Tabaco', 'Heroína'],
    correctAnswer: 2,
    explanation: 'El tabaco mata a más de 8 millones de personas al año, siendo la causa prevenible de muerte más importante globalmente.',
    category: 'Tabaco'
  },
  {
    id: 5,
    question: '¿Cuánto duran típicamente los efectos del LSD?',
    options: ['1-2 horas', '4-6 horas', '8-12 horas', '24 horas'],
    correctAnswer: 2,
    explanation: 'Los efectos del LSD típicamente duran entre 8 y 12 horas, siendo uno de los psicodélicos de mayor duración.',
    category: 'LSD'
  },
  {
    id: 6,
    question: '¿Qué contiene realmente la mayoría del "tusi" o "cocaína rosa"?',
    options: ['2C-B puro', 'Cocaína rosa', 'Mezcla de ketamina, MDMA y otros', 'LSD'],
    correctAnswer: 2,
    explanation: 'Estudios muestran que la mayoría del tusi NO contiene 2C-B, sino una mezcla impredecible de ketamina, MDMA, cafeína y otros componentes.',
    category: 'Tusi'
  },
  {
    id: 7,
    question: '¿Puede una sola dosis de cocaína causar problemas cardíacos graves?',
    options: ['No, solo con uso prolongado', 'Solo en personas mayores', 'Sí, desde el primer consumo', 'Solo si se mezcla con alcohol'],
    correctAnswer: 2,
    explanation: 'Sí, incluso una sola dosis puede causar infarto, arritmias cardíacas fatales o accidente cerebrovascular.',
    category: 'Cocaína'
  },
  {
    id: 8,
    question: '¿Qué riesgo existe al confundir hongos psilocibios con otras especies?',
    options: ['Efectos más débiles', 'Mal sabor', 'Intoxicación potencialmente mortal', 'No hay riesgo'],
    correctAnswer: 2,
    explanation: 'Algunas especies de hongos son altamente tóxicas y pueden ser mortales. La identificación incorrecta es extremadamente peligrosa.',
    category: 'Hongos'
  },
  {
    id: 9,
    question: '¿El alcohol realmente ayuda a dormir mejor?',
    options: ['Sí, siempre', 'Sí, en dosis bajas', 'No, fragmenta el sueño', 'Solo en adultos mayores'],
    correctAnswer: 2,
    explanation: 'Aunque puede facilitar el inicio del sueño, el alcohol fragmenta el sueño REM y reduce su calidad general.',
    category: 'Alcohol'
  },
  {
    id: 10,
    question: '¿A qué edad el consumo de cannabis causa mayor daño al desarrollo cerebral?',
    options: ['No causa daño', 'A cualquier edad igual', 'En la adolescencia', 'Solo después de los 30'],
    correctAnswer: 2,
    explanation: 'El cerebro se desarrolla hasta aproximadamente los 25 años. El consumo en la adolescencia puede afectar significativamente este desarrollo.',
    category: 'Cannabis'
  }
];

export const decisionScenarios: DecisionScenario[] = [
  {
    id: 1,
    situation: 'Estás en una fiesta y un amigo te ofrece probar una sustancia que nunca has usado. No sabes exactamente qué es.',
    options: [
      {
        text: 'Aceptar para no quedar mal con el grupo',
        consequence: 'Consumir sustancias desconocidas es extremadamente peligroso. Tu seguridad es más importante que la presión social.',
        isResponsible: false,
        points: 0
      },
      {
        text: 'Preguntar qué es exactamente y rechazar educadamente',
        consequence: '¡Excelente decisión! Conocer qué consumes y tener el valor de decir no es fundamental para tu seguridad.',
        isResponsible: true,
        points: 10
      },
      {
        text: 'Probar solo un poco "para experimentar"',
        consequence: 'Incluso dosis pequeñas de sustancias desconocidas pueden ser peligrosas. No sabes cómo reaccionará tu cuerpo.',
        isResponsible: false,
        points: 0
      }
    ]
  },
  {
    id: 2,
    situation: 'Un amigo ha bebido alcohol y quiere conducir para llevar a todos a casa.',
    options: [
      {
        text: 'Dejarle conducir porque dice que se siente bien',
        consequence: 'Conducir bajo efectos del alcohol es extremadamente peligroso. Pueden morir o causar la muerte de otros.',
        isResponsible: false,
        points: 0
      },
      {
        text: 'Quitarle las llaves y llamar a un taxi o familiar',
        consequence: '¡Salvaste vidas! Intervenir cuando un amigo está en peligro es un acto de verdadera amistad.',
        isResponsible: true,
        points: 15
      },
      {
        text: 'Acompañarlo porque "no está tan mal"',
        consequence: 'Estar en el auto no reduce el riesgo. Nunca subas a un vehículo con alguien que ha consumido alcohol.',
        isResponsible: false,
        points: 0
      }
    ]
  },
  {
    id: 3,
    situation: 'Notas que un amigo cercano ha empezado a consumir con mucha frecuencia y está descuidando sus estudios.',
    options: [
      {
        text: 'Ignorarlo, es su vida y sus decisiones',
        consequence: 'Los buenos amigos se preocupan. La indiferencia puede empeorar la situación.',
        isResponsible: false,
        points: 0
      },
      {
        text: 'Hablar con él en privado y ofrecerle apoyo',
        consequence: '¡Excelente! Una conversación sincera y sin juicios puede hacer una gran diferencia.',
        isResponsible: true,
        points: 10
      },
      {
        text: 'Contarle a todo el mundo para que lo presionen',
        consequence: 'Exponer a alguien públicamente puede empeorar las cosas. La privacidad y el apoyo son claves.',
        isResponsible: false,
        points: 0
      }
    ]
  },
  {
    id: 4,
    situation: 'Te sientes triste y ansioso últimamente. Alguien te sugiere que consumir te ayudará a sentirte mejor.',
    options: [
      {
        text: 'Probar para ver si realmente ayuda',
        consequence: 'Usar sustancias para manejar emociones puede llevar a dependencia. No es una solución saludable.',
        isResponsible: false,
        points: 0
      },
      {
        text: 'Buscar apoyo profesional o hablar con alguien de confianza',
        consequence: '¡Decisión sabia! Buscar ayuda profesional es la forma más efectiva de manejar problemas emocionales.',
        isResponsible: true,
        points: 15
      },
      {
        text: 'Consumir solo cuando me sienta muy mal',
        consequence: 'Esto es un patrón de consumo problemático desde el inicio. Las emociones no se resuelven con sustancias.',
        isResponsible: false,
        points: 0
      }
    ]
  },
  {
    id: 5,
    situation: 'Estás en un lugar donde alguien está teniendo una reacción adversa grave a una sustancia y parece perder la consciencia.',
    options: [
      {
        text: 'Esperar a ver si se recupera solo para evitar problemas',
        consequence: 'Esperar puede ser fatal. En emergencias, cada minuto cuenta.',
        isResponsible: false,
        points: 0
      },
      {
        text: 'Llamar inmediatamente a emergencias (123) y mantenerlo consciente',
        consequence: '¡Salvaste una vida! En emergencias médicas, actuar rápido es crucial. Los servicios de emergencia están para ayudar.',
        isResponsible: true,
        points: 20
      },
      {
        text: 'Darle agua y más sustancias para contrarrestar',
        consequence: 'Nunca des más sustancias a alguien en crisis. Esto puede empeorar gravemente la situación.',
        isResponsible: false,
        points: 0
      }
    ]
  }
];

export const mythStatements: MythStatement[] = [
  {
    id: 1,
    statement: 'El cannabis no es adictivo porque es natural',
    isMyth: true,
    explanation: 'MITO: Aproximadamente el 9% de usuarios desarrolla dependencia, aumentando al 17% si comienza en la adolescencia. "Natural" no significa "no adictivo".'
  },
  {
    id: 2,
    statement: 'El tabaco mata a más de 8 millones de personas al año',
    isMyth: false,
    explanation: 'REALIDAD: El tabaco es la causa prevenible de muerte más importante globalmente, causando más de 8 millones de muertes anuales.'
  },
  {
    id: 3,
    statement: 'El alcohol ayuda a dormir mejor',
    isMyth: true,
    explanation: 'MITO: Aunque puede facilitar quedarse dormido, el alcohol fragmenta el sueño REM y reduce la calidad del descanso.'
  },
  {
    id: 4,
    statement: 'Los hongos psilocibios son seguros porque son naturales',
    isMyth: true,
    explanation: 'MITO: Pueden causar experiencias traumáticas, y existe riesgo de confundirlos con especies tóxicas y mortales. Natural ≠ Seguro.'
  },
  {
    id: 5,
    statement: 'Una sola dosis de cocaína puede causar un infarto',
    isMyth: false,
    explanation: 'REALIDAD: Incluso el primer consumo puede causar problemas cardíacos graves, incluyendo infarto o arritmias fatales.'
  },
  {
    id: 6,
    statement: 'El LSD hace que veas cosas completamente inexistentes',
    isMyth: true,
    explanation: 'MITO PARCIAL: Más que crear objetos nuevos, el LSD distorsiona lo existente: colores intensos, patrones en movimiento. Las alucinaciones "verdaderas" son menos comunes.'
  },
  {
    id: 7,
    statement: 'El "tusi" generalmente NO contiene 2C-B real',
    isMyth: false,
    explanation: 'REALIDAD: Estudios muestran que la mayoría del tusi es una mezcla de ketamina, MDMA, cafeína y otros, raramente contiene 2C-B.'
  },
  {
    id: 8,
    statement: 'Mezclar popper con Viagra puede ser fatal',
    isMyth: false,
    explanation: 'REALIDAD: La combinación puede causar una caída peligrosa de presión arterial que puede resultar en muerte.'
  },
  {
    id: 9,
    statement: 'Los cigarrillos electrónicos son completamente seguros',
    isMyth: true,
    explanation: 'MITO: Aunque pueden tener menos químicos dañinos que cigarrillos tradicionales, aún contienen nicotina altamente adictiva y sustancias potencialmente peligrosas.'
  },
  {
    id: 10,
    statement: 'El cerebro continúa desarrollándose hasta aproximadamente los 25 años',
    isMyth: false,
    explanation: 'REALIDAD: El cerebro, especialmente la corteza prefrontal (toma de decisiones), continúa desarrollándose hasta mediados de los 20 años.'
  },
  {
    id: 11,
    statement: 'Beber café ayuda a estar sobrio más rápido',
    isMyth: true,
    explanation: 'MITO: El café puede hacerte sentir más alerta, pero NO reduce el nivel de alcohol en sangre ni mejora tu capacidad de conducir.'
  },
  {
    id: 12,
    statement: 'El consumo de cannabis en adolescentes puede afectar el desarrollo cerebral',
    isMyth: false,
    explanation: 'REALIDAD: El consumo durante la adolescencia puede afectar significativamente el desarrollo cerebral, especialmente memoria y aprendizaje.'
  }
];
