import type { TriviaQuestion, Curiosity } from "@/types";

export const trivia: TriviaQuestion[] = [
  {
    id: 1,
    question: "¿Qué hace un sensor en un robot?",
    options: ["Mueve las ruedas", "Capta información del entorno", "Guarda la batería", "Pinta la carcasa"],
    correctIndex: 1,
    explanation: "Los sensores son los «sentidos» del robot: miden luz, distancia, temperatura y más.",
  },
  {
    id: 2,
    question: "¿Cómo aprende un modelo de Machine Learning?",
    options: ["Leyendo un manual de reglas", "Viendo muchos ejemplos", "Por intuición", "Copiando a otro robot en vivo"],
    correctIndex: 1,
    explanation: "Aprende de ejemplos: detecta patrones y ajusta su funcionamiento para equivocarse menos.",
  },
  {
    id: 3,
    question: "¿Cuál es una característica clave del ESP32?",
    options: ["No tiene conexión", "Trae Wi-Fi y Bluetooth", "Solo funciona con baterías solares", "Es un lenguaje de programación"],
    correctIndex: 1,
    explanation: "El ESP32 integra Wi-Fi y Bluetooth, ideal para objetos conectados.",
  },
  {
    id: 4,
    question: "Una receta de cocina paso a paso es un ejemplo de…",
    options: ["Algoritmo", "Sensor", "Actuador", "Placa electrónica"],
    correctIndex: 0,
    explanation: "Un algoritmo es una secuencia ordenada de pasos para lograr un resultado.",
  },
  {
    id: 5,
    question: "¿Qué significan las siglas IoT?",
    options: ["Internet of Things", "Input of Tools", "Intelligence of Tech", "Integrated Online Terminal"],
    correctIndex: 0,
    explanation: "IoT es el «Internet de las cosas»: objetos cotidianos conectados a la red.",
  },
  {
    id: 6,
    question: "¿Qué es un actuador?",
    options: ["Un sensor muy pequeño", "Un componente que produce una acción, como un motor", "Un tipo de programa", "Una red social"],
    correctIndex: 1,
    explanation: "Los actuadores convierten señales en acciones: movimiento, luz o sonido.",
  },
  {
    id: 7,
    question: "¿Qué puede crear la IA generativa?",
    options: ["Solo números", "Contenido nuevo como texto o imágenes", "Únicamente copias exactas", "Nada, solo apaga equipos"],
    correctIndex: 1,
    explanation: "La IA generativa produce contenido original a partir de lo que aprendió.",
  },
  {
    id: 8,
    question: "¿Por qué Python es buen lenguaje para empezar?",
    options: ["Es fácil de leer", "Solo lo usan expertos", "No necesita computadora", "Solo sirve para videojuegos"],
    correctIndex: 0,
    explanation: "Su sintaxis es clara y legible, lo que facilita dar los primeros pasos.",
  },
  {
    id: 9,
    question: "¿Cuál es el reto principal de un robot humanoide?",
    options: ["Tener ojos", "Mantener el equilibrio", "Hablar idiomas", "Usar electricidad"],
    correctIndex: 1,
    explanation: "Caminar en dos piernas exige corregir la postura constantemente para no caer.",
  },
  {
    id: 10,
    question: "Un riego que se activa solo cuando la tierra está seca es un ejemplo de…",
    options: ["Automatización", "Magia", "Almacenamiento", "Diseño gráfico"],
    correctIndex: 0,
    explanation: "Automatizar es lograr que un proceso se ejecute solo según reglas definidas.",
  },
];

export const curiosities: Curiosity[] = [
  {
    emoji: "🎭",
    title: "Un nombre de teatro",
    text: "La palabra «robot» apareció en una obra de teatro de 1920.",
  },
  {
    emoji: "📱",
    title: "Tu bolsillo es un laboratorio",
    text: "Un teléfono moderno trae decenas de sensores trabajando a la vez.",
  },
  {
    emoji: "🐍",
    title: "Python y la comedia",
    text: "El lenguaje Python debe su nombre a un grupo de comedia británico.",
  },
  {
    emoji: "📡",
    title: "Más cosas que personas",
    text: "Hay más dispositivos conectados a internet que habitantes en el planeta.",
  },
  {
    emoji: "⚖️",
    title: "Caminar no es tan simple",
    text: "Para un robot, mantener el equilibrio en dos piernas es un desafío enorme.",
  },
];
