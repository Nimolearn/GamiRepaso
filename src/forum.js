// ===== Torre de las Dudas: lo que pidió el alumnado en el foro (sesión de repaso) =====
// Petición: repasar lo clave de cada tema y CÓMO aplicarlo a un caso; el razonamiento para
// analizar un caso, elegir estrategias e instrumentos de evaluación y justificarlos, con ejemplos;
// y practicar con situaciones parecidas a las del examen.
TOWER.challenges = [
  { id: "9a", type: "ordena", npc: "Nimo", look: 12, pos: [10, 3],
    title: "El razonamiento ante un caso",
    text: "DUDA DEL FORO: \u0022¿Qué razonamiento seguimos para analizar un caso?\u0022 Ordena los pasos.",
    items: [
      "Leer el caso y subrayar el problema: qué falla y qué se quiere conseguir",
      "Identificar al alumnado: etapa, curso y necesidades (NEE, altas capacidades, audición...)",
      "Elegir los temas y conceptos que responden a ese problema",
      "Diseñar la propuesta: retos, mecánicas, adaptaciones DUA y roles",
      "Elegir instrumentos y momentos de evaluación coherentes, con feedback",
      "Justificar cada decisión con el tema y un ejemplo concreto",
      "Anticipar riesgos y proponer mejoras",
      "Revisar la coherencia entre todos los apartados antes de entregar"
    ],
    fb: "Problema → alumnado → conceptos → diseño → evaluación → justificación → riesgos. Y siempre coherencia: cada decisión responde al caso." },
  { id: "9b", type: "clasifica", npc: "Bibliotecario", look: 4, pos: [4, 5],
    title: "Cada concepto, su tema",
    text: "DUDA DEL FORO: \u0022¿Qué es lo fundamental de cada tema?\u0022 Une cada concepto clave con su tema.",
    cats: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8"],
    items: [
      { t: "Principios del DUA 3.0, ACNEE y ACNEAE", c: 0 },
      { t: "Superdotación, talento, precocidad y enriquecimiento", c: 1 },
      { t: "Tipos de evaluación y portafolio digital", c: 2 },
      { t: "Rúbricas, listas de cotejo y evaluación entre pares", c: 3 },
      { t: "Kahoot, Plickers, accesibilidad digital y prompts", c: 4 },
      { t: "Gamification Model Canvas y retracción", c: 5 },
      { t: "Pregunta bisagra, analíticas y agentes de IA", c: 6 },
      { t: "Casos de éxito y elementos clave de la evaluación gamificada", c: 7 }
    ],
    fb: "¡Este es tu mapa! Ante un caso, piensa qué temas responden a su problema y tira de estos conceptos." },
  { id: "9c", type: "recurso", npc: "Pergamino", look: 9, pos: [16, 5],
    title: "La chuleta de los 8 temas",
    text: "DUDA DEL FORO: \u0022¿Cómo aplico cada tema a un caso?\u0022 Lee esta chuleta y responde.",
    sheet: [
      ["T1", "Si hay diversidad o alguien queda fuera → DUA (implicación, representación, acción y expresión), roles, apoyos."],
      ["T2", "Si hay altas capacidades o alguien se aburre → enriquecimiento (profundidad, no cantidad), elección, reto real."],
      ["T3", "Si solo hay nota final o puntos sin sentido → evaluación formativa, barra de progreso, portafolio con reflexión."],
      ["T4", "Si no saben qué se espera o evalúan por amistad → rúbrica compartida, lista de cotejo, preguntas guía entre pares."],
      ["T5", "Si hay herramientas o recursos poco accesibles → herramienta adecuada, accesibilidad digital, prompts con contexto."],
      ["T6", "Si la gamificación no encaja en el currículo → Canvas, objetivos claros, seguimiento, retracción, puntos con sentido."],
      ["T7", "Si hay datos o IA → bisagra, pase de salida, analíticas para decidir; agente con límites y revisión docente."],
      ["T8", "Si hay que convencer de que funciona → casos de éxito y sus claves: alumnado, objetivos, narrativa, feedback."]
    ],
    question: "Caso: \u0022Una alumna con altas capacidades solo participa si hay ranking y, cuando no gana, se desconecta\u0022. ¿Qué temas son los protagonistas?",
    options: [
      { t: "T5 y T7", ok: false },
      { t: "T2 (enriquecimiento y motivación intrínseca) y T3/T6 (evaluación formativa y mecánicas con sentido, más allá del ranking)", ok: true },
      { t: "Solo T8", ok: false }
    ],
    fb: "Altas capacidades y participación condicional (T2) + evaluación formativa y mecánicas ligadas a objetivos (T3 y T6)." },
  { id: "9d", type: "situacion", npc: "Examinadora", look: 3, pos: [4, 9],
    title: "Justificar pedagógicamente",
    text: "DUDA DEL FORO: \u0022¿Cómo justifico mis decisiones?\u0022 Caso: para un alumno con hipoacusia leve, decides subtitular todos los vídeos de la aventura. ¿Qué justificación es mejor?",
    options: [
      { t: "\u0022Subtitulo los vídeos porque es lo que se suele hacer.\u0022", ok: false, fb: "Genérico: no dice para qué ni lo relaciona con el caso." },
      { t: "\u0022Subtitulo todos los vídeos porque el alumno pierde parte del audio: así accede a las instrucciones de cada misión igual que el resto. Es un medio múltiple de representación del DUA (Tema 1) y una pauta de accesibilidad digital (Tema 5) que ayuda a toda la clase.\u0022", ok: true, fb: "¡Así! Problema del caso → decisión → por qué ayuda → concepto del tema." },
      { t: "\u0022Subtitulo los vídeos porque me lo dice la ley.\u0022", ok: false, fb: "No es una justificación pedagógica." }
    ] },
  { id: "9e", type: "analiza", npc: "Corrector", look: 2, pos: [16, 9],
    title: "Detecta la incoherencia",
    text: "Esta propuesta para una gamificación de Ciencias en 5.º de Primaria tiene UN elemento incoherente con el resto. Tócalo.",
    doc: { title: "Propuesta de un compañero", lines: [
      "Contexto: 5.º de Primaria, 24 alumnos, uno con altas capacidades y otra con TDAH. Tema: el sistema solar.",
      "DUA: instrucciones en audio, texto e imagen; se puede responder con maqueta, vídeo o texto.",
      "Altas capacidades: misión extra de investigación sobre exoplanetas, que presenta a la clase.",
      "Evaluación formativa: un único examen tipo test al final del trimestre.",
      "Feedback: barra de progreso por misión y comentario breve con el siguiente paso."
    ] },
    wrong: [3],
    fb: "Un único test al final no es evaluación formativa: llega tarde y no deja ajustar. Mejor lista de cotejo por misión, portafolio o rúbrica compartida." },
  { id: "9f", type: "caso", npc: "Guardiana de la Torre", look: 11, pos: [10, 7],
    title: "Caso tipo examen",
    text: "DUDA DEL FORO: \u0022Practicar con casos parecidos a los del examen\u0022. Te toca un caso. Esquematiza tu respuesta y autoevalúate con los criterios." }
];
