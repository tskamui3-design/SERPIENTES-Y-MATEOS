// Banco de preguntas compartido por Serpientes y Escaleras y Juego de la Oca.
// Para agregar más preguntas, añade bloques { category, q, options, answer } antes del cierre ];
// Recuerda: answer es 0 (1.ª opción), 1 (2.ª), 2 (3.ª) o 3 (4.ª).

const QUESTIONS = [
  // Matemáticas
  { category: "Matemáticas", q: "¿Cuánto es 8 × 7?", options: ["54", "56", "64", "48"], answer: 1 },
  { category: "Matemáticas", q: "¿Cuánto es 9 × 6?", options: ["54", "45", "63", "56"], answer: 0 },
  { category: "Matemáticas", q: "Si tienes 45 canicas y regalas 18, ¿cuántas te quedan?", options: ["27", "33", "23", "37"], answer: 0 },
  { category: "Matemáticas", q: "¿Cuántos minutos hay en 2 horas y media?", options: ["120 minutos", "130 minutos", "150 minutos", "180 minutos"], answer: 2 },
  { category: "Matemáticas", q: "¿Cuál de estos números es el mayor?", options: ["3,098", "3,908", "3,890", "3,089"], answer: 1 },
  { category: "Matemáticas", q: "Un triángulo con todos sus lados iguales se llama:", options: ["Isósceles", "Escaleno", "Equilátero", "Rectángulo"], answer: 2 },
  { category: "Matemáticas", q: "Si repartes 24 dulces entre 4 niños en partes iguales, ¿cuántos tocan a cada uno?", options: ["5", "6", "7", "8"], answer: 1 },
  { category: "Matemáticas", q: "¿Qué número sigue en la serie: 15, 30, 45, 60, ___?", options: ["65", "70", "75", "80"], answer: 2 },
  { category: "Matemáticas", q: "Si compras algo de $38 y pagas con un billete de $100, ¿cuánto te dan de cambio?", options: ["$52", "$62", "$68", "$72"], answer: 1 },
  { category: "Matemáticas", q: "¿Cuántos lados tiene un hexágono?", options: ["5", "6", "7", "8"], answer: 1 },
  { category: "Matemáticas", q: "¿Cuánto es la mitad de 150?", options: ["65", "70", "75", "85"], answer: 2 },
  { category: "Matemáticas", q: "En el número 4,829, ¿qué valor representa el 8?", options: ["8 unidades", "80", "800", "8,000"], answer: 2 },
  { category: "Matemáticas", q: "Una caja tiene 6 filas con 5 lápices cada una. ¿Cuántos lápices hay en total?", options: ["25", "30", "35", "11"], answer: 1 },

  // Ciencias y Mundo Marino
  { category: "Ciencias", q: "¿Cuál es el planeta más grande del Sistema Solar?", options: ["Saturno", "Marte", "Júpiter", "Neptuno"], answer: 2 },
  { category: "Ciencias", q: "¿Qué parte de la planta absorbe agua de la tierra?", options: ["El tallo", "La raíz", "La hoja", "La flor"], answer: 1 },
  { category: "Ciencias", q: "Los animales que comen plantas y carne se llaman:", options: ["Herbívoros", "Carnívoros", "Omnívoros", "Insectívoros"], answer: 2 },
  { category: "Ciencias", q: "¿En qué estado se encuentra el agua cuando es hielo?", options: ["Líquido", "Gaseoso", "Sólido", "Vapor"], answer: 2 },
  { category: "Ciencias", q: "¿Qué órgano bombea la sangre en el cuerpo?", options: ["Los pulmones", "El cerebro", "El estómago", "El corazón"], answer: 3 },
  { category: "Ciencias", q: "¿Cómo se llaman los órganos por donde respiran los peces bajo el agua?", options: ["Pulmones", "Branquias", "Aletas", "Escamas"], answer: 1 },
  { category: "Ciencias", q: "¿Cuál de estos animales marinos NO es un pez, sino un mamífero?", options: ["Tiburón blanco", "Pez payaso", "Delfín", "Atún"], answer: 2 },
  { category: "Ciencias", q: "¿Cuántos brazos o tentáculos tiene un pulpo?", options: ["6", "8", "10", "12"], answer: 1 },
  { category: "Ciencias", q: "¿Cómo fabrican las plantas verdes su alimento con la luz del Sol?", options: ["Fotosíntesis", "Digestión", "Evaporación", "Hibernación"], answer: 0 },
  { category: "Ciencias", q: "¿Cuál es el animal terrestre más rápido del mundo?", options: ["León", "Guepardo", "Caballo", "Canguro"], answer: 1 },
  { category: "Ciencias", q: "¿Cómo se llaman los animales que nacen de un huevo?", options: ["Vivíparos", "Ovíparos", "Mamíferos", "Vertebrados"], answer: 1 },
  { category: "Ciencias", q: "¿Qué planeta es conocido como el 'planeta rojo'?", options: ["Venus", "Júpiter", "Marte", "Mercurio"], answer: 2 },
  { category: "Ciencias", q: "¿Cuál de estos materiales es atraído por un imán?", options: ["Madera", "Plástico", "Hierro", "Vidrio"], answer: 2 },

  // Lengua y Lectura
  { category: "Lengua", q: "¿Cuál palabra es un sinónimo de 'veloz'?", options: ["Lento", "Rápido", "Pesado", "Tranquilo"], answer: 1 },
  { category: "Lengua", q: "¿Cuál palabra es el antónimo (lo contrario) de 'antiguo'?", options: ["Viejo", "Moderno", "Grande", "Roto"], answer: 1 },
  { category: "Lengua", q: "¿Qué tipo de palabra es 'nadar'?", options: ["Un sustantivo", "Un adjetivo", "Un verbo", "Un artículo"], answer: 2 },
  { category: "Lengua", q: "¿Cuál de estas palabras lleva tilde correctamente?", options: ["Arbol", "Árbol", "Arból", "Arboĺ"], answer: 1 },
  { category: "Lengua", q: "¿Cuál palabra está escrita correctamente?", options: ["Balleña", "Ballena", "Bayena", "Vallena"], answer: 1 },
  { category: "Lengua", q: "¿Qué signos se usan al inicio y final de una pregunta?", options: ["¡ !", "¿ ?", "( )", "« »"], answer: 1 },
  { category: "Lengua", q: "¿Cuántas sílabas tiene la palabra 'mariposa'?", options: ["3", "4", "5", "2"], answer: 1 },
  { category: "Lengua", q: "En 'El pez naranja nada rápido', ¿qué palabra describe cómo es el pez?", options: ["Pez", "Nada", "Naranja", "El"], answer: 2 },
  { category: "Lengua", q: "¿Cómo se llaman las palabras que tienen el mismo significado?", options: ["Sinónimos", "Antónimos", "Rimas", "Sílabas"], answer: 0 },
  { category: "Lengua", q: "¿Cuál de estas palabras es un sustantivo propio y va con mayúscula?", options: ["río", "escuela", "méxico", "tortuga"], answer: 2 },

  // Geografía, Cultura y Lógica
  { category: "Mundo", q: "¿Cuál es el océano más grande de la Tierra?", options: ["Atlántico", "Índico", "Pacífico", "Ártico"], answer: 2 },
  { category: "Mundo", q: "¿En qué continente se encuentra Egipto?", options: ["Asia", "África", "Europa", "América"], answer: 1 },
  { category: "Mundo", q: "¿Cuál es el satélite natural de la Tierra?", options: ["El Sol", "Marte", "La Luna", "Venus"], answer: 2 },
  { category: "Mundo", q: "¿Cuál es el río más caudaloso del mundo, en Sudamérica?", options: ["Río Nilo", "Río Amazonas", "Río Bravo", "Río Misisipi"], answer: 1 },
  { category: "Mundo", q: "¿Cuáles son los cuatro puntos cardinales?", options: ["Arriba, abajo, izquierda, derecha", "Norte, Sur, Este, Oeste", "Primavera, Verano, Otoño, Invierno", "Sol, Luna, Tierra, Marte"], answer: 1 },
  { category: "Mundo", q: "¿En qué continente se encuentra México?", options: ["Europa", "Asia", "América", "Oceanía"], answer: 2 },
  { category: "Cultura", q: "¿Cuántos colores tiene el arcoíris tradicional?", options: ["5", "6", "7", "8"], answer: 2 },
  { category: "Cultura", q: "¿Qué instrumento musical tiene teclas blancas y negras?", options: ["Guitarra", "Flauta", "Piano", "Violín"], answer: 2 },
  { category: "Lógica", q: "¿Cuántos días tiene un año bisiesto?", options: ["364", "365", "366", "360"], answer: 2 },
  { category: "Lógica", q: "Si hoy es miércoles, ¿qué día será pasado mañana?", options: ["Jueves", "Viernes", "Sábado", "Martes"], answer: 1 },
  { category: "Lógica", q: "¿Cuántas patas tienen en total 3 arañas? (8 cada una)", options: ["18", "24", "32", "16"], answer: 1 },
  { category: "Lógica", q: "En una carrera adelantas al que va en segundo lugar. ¿En qué lugar quedas?", options: ["Primero", "Segundo", "Tercero", "Cuarto"], answer: 1 },
  { category: "Lógica", q: "Tengo agujas pero no coso, tengo números pero no cuento. ¿Qué soy?", options: ["Una regla", "Un reloj", "Un cactus", "Un libro"], answer: 1 },
  { category: "Lógica", q: "¿Qué pesa más: un kilo de plumas o un kilo de piedras?", options: ["Las piedras", "Las plumas", "Pesan lo mismo", "Depende del tamaño"], answer: 2 }
];

  window.AVENTURA_BANCO = {
  word: [
    {
      kind: "Sinónimo",
      clue: "Regla: significado igual o muy parecido.",
      q: "Sinónimo de VALIENTE:",
      opts: ["Cobarde", "Intrépido", "Tímido", "Lento"],
      ans: 1
    },
    {
      kind: "Antónimo",
      clue: "Regla: significado opuesto o contrario.",
      q: "Antónimo de ANTIGUO:",
      opts: ["Viejo", "Moderno", "Eterno", "Lejano"],
      ans: 1
    },
    {
      kind: "Sinónimo",
      clue: "Regla: significado igual o muy parecido.",
      q: "Sinónimo de OBSCURO:",
      opts: ["Luminoso", "Sombrío", "Claro", "Radiante"],
      ans: 1
    },
    {
      kind: "Antónimo",
      clue: "Regla: significado opuesto o contrario.",
      q: "Antónimo de ASCENDER:",
      opts: ["Subir", "Escalar", "Descender", "Elevar"],
      ans: 2
    },
    {
      kind: "Oración",
      clue: "Elige la palabra que completa mejor la frase.",
      q: "El barco cruzó el mar ___ sin detenerse.",
      opts: ["velozmente", "apagado", "cuadrado", "dormido"],
      ans: 0
    },
    {
      kind: "Antónimo",
      clue: "Regla: significado opuesto o contrario.",
      q: "Antónimo de GENEROSO:",
      opts: ["Amable", "Tacaño", "Solidario", "Atento"],
      ans: 1
    }
  ],

  boss: [
    {
      kind: "Jefe · Vocabulario",
      clue: "Piensa en el sentido contrario exacto.",
      q: "¿Cuál es el antónimo de FRÁGIL?",
      opts: ["Delicado", "Resistente", "Quebradizo", "Ligero"],
      ans: 1
    },
    {
      kind: "Jefe · Cálculo",
      clue: "Resuelve primero la multiplicación o división.",
      q: "¿Cuánto es (12 × 3) - 6?",
      opts: ["30", "36", "24", "42"],
      ans: 0
    },
    {
      kind: "Jefe · Fracciones",
      clue: "Mitad de una mitad.",
      q: "¿Cuánto es la mitad de 1/2?",
      opts: ["1/3", "1/4", "2/4", "3/4"],
      ans: 1
    }
  ]
};

window.AVENTURA_MATH = function randomMathChallenge() {
  const mode = Math.floor(Math.random() * 4);
  let a, b, ans, text, clue;

  if (mode === 0) {
    a = Math.floor(Math.random() * 60) + 25;
    b = Math.floor(Math.random() * 40) + 15;
    ans = a + b;
    clue = "Suma por decenas para ir más rápido.";
    text = `¿Cuánto es ${a} + ${b}?`;
  } else if (mode === 1) {
    a = Math.floor(Math.random() * 80) + 40;
    b = Math.floor(Math.random() * 35) + 10;
    ans = a - b;
    clue = "Completa de la resta hacia el número mayor.";
    text = `¿Cuánto es ${a} - ${b}?`;
  } else if (mode === 2) {
    a = Math.floor(Math.random() * 10) + 3;
    b = Math.floor(Math.random() * 9) + 2;
    ans = a * b;
    clue = "Recuerda la tabla del " + b + ".";
    text = `¿Cuánto es ${a} × ${b}?`;
  } else {
    b = Math.floor(Math.random() * 9) + 2; // divisor 2..10
    ans = Math.floor(Math.random() * 11) + 2;
    a = b * ans;
    clue = `¿Qué número por ${b} da ${a}?`;
    text = `¿Cuánto es ${a} ÷ ${b}?`;
  }

  const optsSet = new Set([ans]);
  while (optsSet.size < 4) {
    const delta = Math.floor(Math.random() * 13) - 6;
    if (delta !== 0 && ans + delta > 0) optsSet.add(ans + delta);
  }
  const opts = [...optsSet].sort(() => Math.random() - 0.5);

  return {
    kind: "Matemáticas",
    clue,
    q: text,
    opts: opts.map(String),
    ans: opts.indexOf(ans)
  };
};