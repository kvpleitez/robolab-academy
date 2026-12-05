import type { Concept } from "@/types";

export const concepts: Concept[] = [
  {
    slug: "inteligencia-artificial",
    name: "Inteligencia artificial",
    category: "inteligencia-artificial",
    summary: "Programas capaces de realizar tareas que normalmente requieren inteligencia humana.",
    explanation:
      "La inteligencia artificial (IA) es la rama de la tecnología que busca que las computadoras hagan cosas que asociamos con pensar: reconocer imágenes, entender el lenguaje, tomar decisiones o resolver problemas. No tiene mente ni emociones: sigue patrones aprendidos de muchísimos datos.",
    purpose:
      "Sirve para automatizar tareas complejas, encontrar patrones que a una persona le tomarían años y ayudar a tomar mejores decisiones.",
    howItWorks: [
      "Se reúnen muchos ejemplos (datos) sobre el problema.",
      "Un programa analiza esos ejemplos y detecta patrones.",
      "Con lo aprendido, responde ante situaciones nuevas.",
      "Las personas revisan los resultados y mejoran el sistema.",
    ],
    example:
      "Cuando tu teléfono agrupa las fotos donde sale la misma persona, está usando IA para reconocer rostros sin que tú se lo expliques foto por foto.",
    applications: [
      "Asistentes de voz en el teléfono",
      "Recomendaciones de series y música",
      "Detección de fraudes en pagos con tarjeta",
      "Apoyo al diagnóstico por imágenes médicas",
    ],
    funFact:
      "El término «inteligencia artificial» se usó por primera vez en 1956, en un taller de verano en una universidad de Estados Unidos.",
    related: ["machine-learning", "ia-generativa", "automatizacion"],
    diagram: {
      title: "De los datos a la decisión",
      steps: ["Datos", "Patrones", "Modelo", "Decisión"],
    },
  },
  {
    slug: "machine-learning",
    name: "Machine Learning",
    category: "inteligencia-artificial",
    summary: "La forma de enseñar a una computadora con ejemplos en lugar de reglas escritas a mano.",
    explanation:
      "Machine Learning (aprendizaje automático) es una técnica de la IA en la que el programa aprende a partir de ejemplos. En vez de escribir una regla para cada caso, le mostramos miles de casos y él descubre qué tienen en común.",
    purpose:
      "Sirve para resolver problemas donde es imposible escribir todas las reglas, como distinguir un gato de un perro en una foto.",
    howItWorks: [
      "Se prepara un conjunto de ejemplos con su respuesta correcta.",
      "El modelo intenta adivinar y compara su respuesta con la correcta.",
      "Ajusta sus «perillas» internas para equivocarse menos.",
      "Repite el proceso muchas veces hasta acertar con frecuencia.",
    ],
    example:
      "Es como aprender a distinguir frutas: después de ver muchas manzanas y peras, reconoces una nueva aunque nunca hayas visto esa exacta.",
    applications: [
      "Filtros de correo no deseado",
      "Predicción del tráfico en mapas",
      "Recomendaciones de compras en tiendas en línea",
      "Traducción automática de idiomas",
    ],
    funFact:
      "Un modelo puede ver millones de ejemplos en pocas horas, algo que a una persona le tomaría toda la vida.",
    related: ["inteligencia-artificial", "python", "ia-generativa"],
    diagram: {
      title: "Ciclo de aprendizaje",
      steps: ["Ejemplos", "Entrenar", "Probar", "Mejorar"],
    },
  },
  {
    slug: "que-es-un-robot",
    name: "¿Qué es un robot?",
    category: "robotica",
    summary: "Una máquina que percibe su entorno, decide y actúa para cumplir una tarea.",
    explanation:
      "Un robot es una máquina programable que puede sentir lo que pasa a su alrededor, procesar esa información y realizar acciones físicas. No siempre tiene forma humana: puede ser un brazo en una fábrica o una aspiradora que se mueve sola.",
    purpose:
      "Sirve para hacer tareas repetitivas, peligrosas o que requieren mucha precisión, liberando a las personas para trabajos más creativos.",
    howItWorks: [
      "Los sensores captan información del entorno.",
      "El controlador (el «cerebro») procesa esos datos.",
      "El programa decide qué hacer.",
      "Los actuadores, como motores, ejecutan el movimiento.",
    ],
    example:
      "Una aspiradora robot detecta una pared con un sensor, decide girar y sus ruedas la llevan a otra dirección.",
    applications: [
      "Brazos robóticos en fábricas de autos",
      "Robots de almacén que mueven paquetes",
      "Exploradores en otros planetas",
      "Aspiradoras y cortadoras de césped automáticas",
    ],
    funFact: "La palabra «robot» nació en una obra de teatro de 1920 y viene de un término checo que significa trabajo forzado.",
    related: ["sensores-y-actuadores", "arduino", "robots-humanoides"],
    diagram: {
      title: "Percibir, pensar, actuar",
      steps: ["Sensores", "Controlador", "Actuadores", "Acción"],
    },
  },
  {
    slug: "sensores-y-actuadores",
    name: "Sensores y actuadores",
    category: "robotica",
    summary: "Los «sentidos» y los «músculos» de un robot.",
    explanation:
      "Los sensores convierten algo del mundo real (luz, distancia, temperatura, movimiento) en una señal eléctrica que un controlador puede leer. Los actuadores hacen lo contrario: reciben una señal y producen una acción, como girar un motor o encender una luz.",
    purpose:
      "Sirven para que una máquina conozca su entorno y pueda reaccionar a él.",
    howItWorks: [
      "Un sensor mide una magnitud del entorno.",
      "Envía el valor medido al controlador.",
      "El controlador compara el valor con lo que debería hacer.",
      "Si hace falta, ordena a un actuador moverse o encenderse.",
    ],
    example:
      "La puerta automática de un supermercado usa un sensor de movimiento para notarte y un motor (actuador) para abrirse.",
    applications: [
      "Sensores de estacionamiento en autos",
      "Termostatos que encienden el aire acondicionado",
      "Servomotores que mueven brazos robóticos",
      "Luces que se encienden al detectar oscuridad",
    ],
    funFact: "Tu teléfono tiene decenas de sensores: acelerómetro, giroscopio, brújula, luz ambiental y más.",
    related: ["que-es-un-robot", "arduino", "automatizacion"],
    diagram: {
      title: "Sentir y reaccionar",
      steps: ["Sensor", "Señal", "Controlador", "Actuador"],
    },
  },
  {
    slug: "arduino",
    name: "Arduino",
    category: "electronica",
    summary: "Una placa pequeña y económica para aprender electrónica y crear prototipos.",
    explanation:
      "Arduino es una plataforma abierta formada por una placa con un microcontrolador y un entorno para programarla. Se le conectan luces, sensores y motores, y se le escribe un programa corto que le dice cómo comportarse.",
    purpose:
      "Sirve para aprender y construir proyectos electrónicos sin ser ingeniero: desde encender un LED hasta un robot sencillo.",
    howItWorks: [
      "Conectas componentes a los pines de la placa.",
      "Escribes un programa en tu computadora.",
      "Lo cargas a la placa con un cable USB.",
      "La placa ejecuta el programa una y otra vez.",
    ],
    example:
      "Puedes hacer un semáforo de juguete: tres LEDs conectados a la placa que se encienden en orden cada pocos segundos.",
    applications: [
      "Prototipos de robots educativos",
      "Estaciones meteorológicas caseras",
      "Sistemas de riego para plantas",
      "Instalaciones de arte interactivo",
    ],
    funFact: "Arduino nació en una escuela de diseño de Italia para que los estudiantes pudieran crear prototipos baratos.",
    related: ["esp32", "sensores-y-actuadores", "algoritmos"],
    diagram: {
      title: "De la idea a la placa",
      steps: ["Conectar", "Programar", "Cargar", "Funciona"],
    },
  },
  {
    slug: "esp32",
    name: "ESP32",
    category: "electronica",
    summary: "Una placa económica con Wi-Fi y Bluetooth, ideal para objetos conectados.",
    explanation:
      "El ESP32 es un microcontrolador pequeño que ya trae Wi-Fi y Bluetooth integrados. Eso lo hace perfecto para proyectos que necesitan comunicarse con el teléfono o con internet sin agregar piezas extra.",
    purpose:
      "Sirve para crear dispositivos conectados, como sensores que envían datos o lámparas que se controlan desde el celular.",
    howItWorks: [
      "Se conectan sensores o actuadores a sus pines.",
      "Se programa con herramientas similares a las de Arduino.",
      "La placa se conecta a tu red Wi-Fi o al Bluetooth del teléfono.",
      "Envía o recibe información y reacciona.",
    ],
    example:
      "Un ESP32 con un sensor de humedad puede avisarte al celular cuando tu planta necesita agua.",
    applications: [
      "Luces y enchufes inteligentes",
      "Monitores de temperatura que reportan por Wi-Fi",
      "Relojes y pulseras sencillas",
      "Controles remotos por Bluetooth",
    ],
    funFact: "Con un costo de pocos dólares, el ESP32 es una de las placas con conexión inalámbrica más populares del mundo.",
    related: ["arduino", "internet-de-las-cosas", "python"],
    diagram: {
      title: "Un objeto conectado",
      steps: ["Sensor", "ESP32", "Wi-Fi", "Tu celular"],
    },
  },
  {
    slug: "python",
    name: "Python",
    category: "programacion",
    summary: "Un lenguaje de programación claro y legible, muy usado en IA y robótica.",
    explanation:
      "Python es un lenguaje de programación diseñado para ser fácil de leer, casi como si escribieras instrucciones en inglés. Por eso es muy recomendado para empezar, y también lo usan profesionales en ciencia de datos e inteligencia artificial.",
    purpose:
      "Sirve para darle instrucciones a una computadora: automatizar tareas, analizar datos, crear juegos y entrenar modelos de IA.",
    howItWorks: [
      "Escribes instrucciones en un archivo de texto.",
      "Un programa llamado intérprete las lee una por una.",
      "La computadora ejecuta cada instrucción en orden.",
      "Ves el resultado y corriges lo que haga falta.",
    ],
    example:
      "Podrías escribir un programa que renombre cien fotos de tu carpeta en pocos segundos, en lugar de hacerlo una por una.",
    applications: [
      "Entrenamiento de modelos de machine learning",
      "Análisis de datos científicos",
      "Automatización de tareas de oficina",
      "Programación de robots y placas compatibles",
    ],
    funFact: "Python no se llama así por la serpiente, sino por el grupo de comedia británico Monty Python.",
    related: ["algoritmos", "machine-learning", "esp32"],
    diagram: {
      title: "Cómo corre un programa",
      steps: ["Escribir", "Intérprete", "Ejecutar", "Resultado"],
    },
  },
  {
    slug: "algoritmos",
    name: "Algoritmos",
    category: "programacion",
    summary: "Una receta paso a paso para resolver un problema.",
    explanation:
      "Un algoritmo es una lista ordenada de pasos claros que lleva de un punto de partida a un resultado. No es exclusivo de las computadoras: una receta de cocina o las instrucciones para armar un mueble también son algoritmos.",
    purpose:
      "Sirve para planear cómo resolver un problema antes de programarlo, de forma que cualquiera (o cualquier máquina) pueda seguir los pasos.",
    howItWorks: [
      "Se define claramente qué problema hay que resolver.",
      "Se dividen las tareas en pasos pequeños y ordenados.",
      "Se agregan decisiones («si pasa esto, haz aquello») y repeticiones.",
      "Se prueba el resultado y se mejora.",
    ],
    example:
      "Preparar una taza de té es un algoritmo: hervir agua, poner la bolsita, esperar tres minutos, retirarla y servir.",
    applications: [
      "Buscadores que ordenan resultados",
      "Aplicaciones de mapas que calculan la ruta más corta",
      "Redes sociales que ordenan tu muro",
      "Robots que esquivan obstáculos",
    ],
    funFact: "La palabra «algoritmo» viene del nombre de un matemático persa del siglo IX, Al-Juarismi.",
    related: ["python", "arduino", "inteligencia-artificial"],
    diagram: {
      title: "Receta de un algoritmo",
      steps: ["Entrada", "Pasos", "Decisiones", "Salida"],
    },
  },
  {
    slug: "internet-de-las-cosas",
    name: "Internet de las cosas (IoT)",
    category: "sistemas-inteligentes",
    summary: "Objetos cotidianos conectados a internet que recogen y comparten datos.",
    explanation:
      "El Internet de las cosas, o IoT, es la idea de conectar objetos comunes (bombillas, relojes, refrigeradoras, sensores) a internet para que puedan enviar información y recibir órdenes a distancia.",
    purpose:
      "Sirve para monitorear y controlar cosas sin estar presente, y para tomar mejores decisiones con los datos que esos objetos recogen.",
    howItWorks: [
      "Un objeto tiene un sensor que mide algo.",
      "Un chip con conexión envía el dato a internet.",
      "Una aplicación o servidor lo recibe y lo muestra.",
      "Desde ahí puedes enviar una orden de vuelta al objeto.",
    ],
    example:
      "Una bombilla inteligente se enciende desde tu celular, aunque estés en otra ciudad.",
    applications: [
      "Casas con luces y cerraduras inteligentes",
      "Agricultura con sensores de humedad del suelo",
      "Relojes que monitorean la actividad física",
      "Ciudades con semáforos y alumbrado conectados",
    ],
    funFact: "Se estima que hay más dispositivos conectados a internet que personas en el planeta.",
    related: ["esp32", "automatizacion", "sensores-y-actuadores"],
    diagram: {
      title: "Del objeto a tu pantalla",
      steps: ["Objeto", "Internet", "Aplicación", "Tú"],
    },
  },
  {
    slug: "automatizacion",
    name: "Automatización",
    category: "sistemas-inteligentes",
    summary: "Lograr que un proceso se haga solo, con poca o ninguna intervención humana.",
    explanation:
      "Automatizar es dejar que una máquina o un programa realice por sí mismo una tarea que antes hacía una persona. Puede ser algo tan simple como un riego programado o tan complejo como una línea de producción completa.",
    purpose:
      "Sirve para ahorrar tiempo, reducir errores y mantener la constancia en tareas repetitivas.",
    howItWorks: [
      "Se identifica una tarea repetitiva y sus pasos.",
      "Se define qué la dispara: una hora, un sensor o un evento.",
      "Se programa la acción que debe ocurrir.",
      "El sistema la ejecuta solo y avisa si algo falla.",
    ],
    example:
      "Un sistema de riego que se activa cada mañana a las seis, o antes si el sensor detecta la tierra seca.",
    applications: [
      "Líneas de ensamblaje en fábricas",
      "Termostatos programables",
      "Respuestas automáticas de correo",
      "Cajeros automáticos",
    ],
    funFact: "Uno de los primeros sistemas automáticos fue el regulador de bolas de las máquinas de vapor, hace más de 200 años.",
    related: ["internet-de-las-cosas", "sensores-y-actuadores", "que-es-un-robot"],
    diagram: {
      title: "Un proceso automático",
      steps: ["Disparador", "Regla", "Acción", "Aviso"],
    },
  },
  {
    slug: "ia-generativa",
    name: "Inteligencia artificial generativa",
    category: "tecnologias-emergentes",
    summary: "IA que crea contenido nuevo: texto, imágenes, música y más.",
    explanation:
      "La IA generativa es un tipo de inteligencia artificial que, tras aprender de enormes cantidades de ejemplos, puede producir contenido original: escribir un texto, dibujar una imagen o componer una melodía a partir de una descripción.",
    purpose:
      "Sirve para acelerar la creatividad: generar borradores, ideas, resúmenes o imágenes que luego una persona revisa y mejora.",
    howItWorks: [
      "El modelo se entrena con muchísimos textos, imágenes o sonidos.",
      "Aprende qué suele ir con qué.",
      "Tú le das una instrucción, llamada prompt.",
      "El modelo construye una respuesta nueva pieza por pieza.",
    ],
    example:
      "Le pides «dibuja un robot sonriente en una playa» y obtienes una imagen que no existía antes.",
    applications: [
      "Asistentes de escritura y resumen",
      "Creación de imágenes y diseños",
      "Ayuda para programar",
      "Tutores virtuales para estudiar",
    ],
    funFact: "Puede equivocarse con total seguridad, por eso conviene siempre verificar lo importante.",
    related: ["inteligencia-artificial", "machine-learning", "robots-humanoides"],
    diagram: {
      title: "De una idea a un contenido",
      steps: ["Prompt", "Modelo", "Generación", "Revisión"],
    },
  },
  {
    slug: "robots-humanoides",
    name: "Robots humanoides",
    category: "tecnologias-emergentes",
    summary: "Robots con forma parecida a la humana: cabeza, torso, brazos y piernas.",
    explanation:
      "Un robot humanoide tiene un cuerpo con proporciones similares a las nuestras. Su forma permite que use herramientas, puertas y espacios hechos para personas, aunque caminar en dos piernas y mantener el equilibrio es un gran reto técnico.",
    purpose:
      "Sirve para trabajar en entornos pensados para humanos, ayudar en tareas físicas y estudiar cómo nos movemos.",
    howItWorks: [
      "Sensores de equilibrio y cámaras perciben el entorno.",
      "El controlador calcula cómo mover cada articulación.",
      "Motores en brazos y piernas ejecutan el movimiento.",
      "El robot corrige su postura constantemente para no caer.",
    ],
    example:
      "Imagina un robot que sube las escaleras de tu casa y lleva una caja a otra habitación, igual que lo haría una persona.",
    applications: [
      "Investigación en universidades",
      "Pruebas en almacenes y fábricas",
      "Compañía y atención en eventos",
      "Educación en robótica",
    ],
    funFact: "Mantener el equilibrio al caminar es tan difícil que los primeros humanoides necesitaban pasos muy lentos.",
    related: ["que-es-un-robot", "ia-generativa", "sensores-y-actuadores"],
    diagram: {
      title: "Cómo se mantiene en pie",
      steps: ["Ver", "Equilibrar", "Mover", "Corregir"],
    },
  },
];

export function getConcept(slug: string): Concept | undefined {
  return concepts.find((c) => c.slug === slug);
}

export function getRelated(concept: Concept): Concept[] {
  return concept.related
    .map((slug) => getConcept(slug))
    .filter((c): c is Concept => Boolean(c));
}
