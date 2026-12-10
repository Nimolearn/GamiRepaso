// ===== NIMOLEARN · Contenido de los mundos (Gamificación y Desarrollo de Habilidades: Evaluación y Retroalimentación) =====
// Tipos de prueba: situacion, analiza, clasifica, ordena, abierta, recurso, caso
const ASIGNATURA = "Gamificación y Desarrollo de Habilidades en el Estudiante: Evaluación y Retroalimentación";
const WORLDS = [
{
  id: 1, name: "Bosque Universal", tema: "Tema 1 · DUA e inclusión en la gamificación",
  theme: "forest", door: [3, 1],
  intro: "En este bosque cada senda está pensada para todo el mundo. Aquí se quitan barreras antes de que aparezcan: DUA 3.0, ACNEE, ACNEAE y metodologías inclusivas con juego.",
  challenges: [
    { id: "1a", type: "situacion", npc: "Profe Lía", look: 1, pos: [5, 4],
      title: "La gamificación que deja fuera",
      text: "Lía prepara una gamificación de Ciencias en 4.º de Primaria. Todos los retos son textos largos que hay que leer y responder por escrito. En clase hay una alumna con dislexia y un alumno que se incorporó hace poco y aún no domina el castellano. ¿Qué le propones?",
      options: [
        { t: "Hacer retos más fáciles solo para esos dos alumnos.", ok: false, fb: "Ojo: inclusión no es rebajar objetivos. Se quitan barreras, no exigencia." },
        { t: "Diseñar desde el principio los retos con varias formas de presentación (audio, imagen, texto) y varias formas de responder (oral, dibujo, digital), para toda la clase.", ok: true, fb: "¡Eso es DUA! Se diseña para todos desde el inicio: múltiples formas de presentación y de acción y expresión. Lo que ayuda a dos, ayuda a toda la clase." },
        { t: "Mantener los textos y dar más tiempo solo a esos dos alumnos.", ok: false, fb: "Más tiempo puede ayudar, pero la barrera sigue ahí: el único canal es leer y escribir." },
        { t: "Quitar la gamificación: con alumnado diverso es mejor la clase tradicional.", ok: false, fb: "Al revés: bien diseñada, la gamificación permite retos y recompensas ajustados a cada perfil." }
      ] },
    { id: "1b", type: "clasifica", npc: "Búho Sabio", look: 5, pos: [14, 4],
      title: "Los tres principios del DUA",
      text: "Clasifica cada decisión de diseño según el principio del DUA al que responde.",
      cats: ["Implicación (¿por qué?)", "Representación (¿qué?)", "Acción y expresión (¿cómo?)"],
      items: [
        { t: "Cada estudiante elige su avatar y el nombre de su personaje", c: 0 },
        { t: "Retos cooperativos que crean sentido de pertenencia al equipo", c: 0 },
        { t: "Las instrucciones del reto se pueden leer, escuchar o ver en vídeo subtitulado", c: 1 },
        { t: "Una línea del tiempo interactiva con imágenes para explicar el contenido", c: 1 },
        { t: "Se puede demostrar lo aprendido con un vídeo, un mapa o un texto", c: 2 },
        { t: "Se responde en Genially, en papel o de forma oral", c: 2 }
      ],
      fb: "Implicación = motivación, pertenencia y crecimiento emocional. Representación = varias formas de presentar la información. Acción y expresión = varias formas de demostrar lo aprendido." },
    { id: "1c", type: "analiza", npc: "Pergamino roto", look: 9, pos: [4, 10],
      title: "Apuntes del DUA 3.0",
      text: "Este pergamino resume el tema, pero tiene UNA afirmación incorrecta. Toca la que esté mal.",
      doc: { title: "Apuntes del Tema 1", lines: [
        "El DUA 3.0 incorpora la identidad y la interdependencia, y reconoce los sesgos como posibles barreras.",
        "El DUA se aplica solo cuando hay alumnado con necesidades educativas especiales en el aula.",
        "Las altas capacidades forman parte del alumnado ACNEAE.",
        "La gamificación complementa metodologías activas como el ABP, el aprendizaje cooperativo o el aprendizaje-servicio."
      ] },
      wrong: [1],
      fb: "El DUA es para TODO el alumnado: se diseña desde el inicio para quitar barreras, sin esperar a que haya un diagnóstico." },
    { id: "1d", type: "situacion", npc: "Marco", look: 2, pos: [15, 10],
      title: "Un escape room para todos",
      text: "Marco organiza un escape room en 2.º de ESO. En el grupo hay un alumno con TEA al que le cuestan los cambios bruscos y el ruido. ¿Qué medida es más inclusiva?",
      options: [
        { t: "Que ese alumno haga una ficha aparte mientras el resto juega.", ok: false, fb: "Eso es exclusión. Lo que buscamos es presencia, participación y aprendizaje en la misma actividad." },
        { t: "Anticipar la dinámica con apoyos visuales, darle un rol claro en el equipo según sus fortalezas y prever un rincón tranquilo si lo necesita.", ok: true, fb: "¡Perfecto! Anticipación, roles según fortalezas y un espacio flexible. Así participa en igualdad dentro del mismo reto." },
        { t: "Hacer el escape room igual para todos: tratar igual es ser justo.", ok: false, fb: "Equidad no es igualdad. Dar a todos lo mismo puede dejar fuera a quien necesita otros apoyos." },
        { t: "Suprimir el tiempo límite para toda la clase.", ok: false, fb: "Puede ayudar a algunos, pero no responde a la barrera concreta (cambios y ruido)." }
      ] },
    { id: "1e", type: "recurso", npc: "Cofre de recursos", look: 8, pos: [10, 7],
      title: "Minecraft e inclusión",
      text: "Abre el recurso del tema sobre Minecraft y la Fundación Numen (inclusión a través del juego con alumnado con parálisis cerebral). Échale un ojo y responde.",
      links: [
        { label: "Minecraft y Fundación Numen", url: "https://l3tcrafteducacion.com/minecraft-fundacion-numen/" },
        { label: "Pautas del DUA (CAST)", url: "https://udlguidelines.cast.org" }
      ],
      prompt: "¿Qué idea de este ejemplo usarías para que la EVALUACIÓN de tu gamificación sea más inclusiva? Escribe una idea concreta.",
      modelo: "Ejemplo: que el alumnado demuestre lo aprendido construyendo en Minecraft y explicándolo en un vídeo corto, evaluado con la misma rúbrica que el resto pero con otra forma de expresión." }
  ]
},
{
  id: 2, name: "Aldea del Talento", tema: "Tema 2 · Gamificación y altas capacidades",
  theme: "village", door: [7, 1],
  intro: "En esta aldea viven mentes que van muy rápido. Si el reto es pintura y puntos, se aburren. Si es un desafío de verdad, vuelan. Superdotación, talento, precocidad, aceleración y enriquecimiento.",
  challenges: [
    { id: "2a", type: "situacion", npc: "Alcaldesa Rut", look: 3, pos: [5, 4],
      title: "Termina en cinco minutos",
      text: "En la gamificación de Matemáticas de 5.º, Hugo (altas capacidades) termina todas las misiones en cinco minutos y luego molesta. La profe le da más fichas iguales para tenerlo ocupado. ¿Qué harías tú?",
      options: [
        { t: "Darle el doble de misiones para que sume más puntos.", ok: false, fb: "Más cantidad no es más reto. Es la típica \u0022capa de pintura\u0022 que desmotiva." },
        { t: "Ofrecerle misiones de enriquecimiento con más profundidad y complejidad (problemas abiertos, retos creativos o diseñar un reto para la clase), ligadas a sus intereses.", ok: true, fb: "¡Eso es! Enriquecimiento = más profundidad y complejidad, no más cantidad. Y si diseña retos para otros, trabaja también lo social." },
        { t: "Ponerle de ayudante para corregir a los demás todo el trimestre.", ok: false, fb: "Ayudar a veces está bien, pero no puede sustituir a su propio reto de aprendizaje." },
        { t: "Dejarle leer lo que quiera mientras los demás terminan.", ok: false, fb: "Sin reto ni seguimiento, se pierde la oportunidad de que siga aprendiendo." }
      ] },
    { id: "2b", type: "clasifica", npc: "Herrero Bruno", look: 4, pos: [15, 4],
      title: "¿Superdotación, talento o precocidad?",
      text: "Clasifica cada descripción en el perfil que corresponde.",
      cats: ["Superdotación", "Talento", "Precocidad"],
      items: [
        { t: "Capacidad intelectual muy alta en muchas áreas, con creatividad y persistencia", c: 0 },
        { t: "Rendimiento sobresaliente en múltiples ámbitos a la vez", c: 0 },
        { t: "Destaca muchísimo solo en música, pero no en el resto", c: 1 },
        { t: "Sobresale en una sola área concreta, como el dibujo o el deporte", c: 1 },
        { t: "Leía a los tres años, pero a los nueve rinde como su grupo", c: 2 },
        { t: "Desarrollo acelerado en los primeros años que puede igualarse con el tiempo", c: 2 }
      ],
      fb: "Superdotación = competencia global. Talento = un área concreta (y la prodigiosidad es su extremo). Precocidad = desarrollo temprano que puede igualarse o evolucionar." },
    { id: "2c", type: "ordena", npc: "Arquitecta Noa", look: 6, pos: [4, 10],
      title: "Diseña un reto para altas capacidades",
      text: "Ordena los pasos para adaptar una gamificación a un alumno con altas capacidades (arrastra o usa las flechas).",
      items: [
        "Conocer su perfil, intereses y el informe del equipo de orientación",
        "Definir el objetivo de aprendizaje y qué evidencias mostrarán su logro",
        "Diseñar misiones de enriquecimiento con más profundidad y elección",
        "Ajustar el instrumento de evaluación para valorar proceso y producto con más exigencia",
        "Dar feedback y ajustar el reto según cómo responda",
        "Reflexionar con él sobre lo aprendido y su siguiente meta"
      ],
      fb: "Del perfil al objetivo, del objetivo al reto, y de ahí a la evaluación, el feedback y la reflexión. Así el reto no es solo decoración." },
    { id: "2d", type: "abierta", npc: "Granjera Eva", look: 7, pos: [15, 10],
      title: "Del caso a una adaptación",
      text: "CASO: En tu aula hay una alumna con altas capacidades que solo participa si hay ranking y puntos. Cuando no gana, se desconecta y dice que el juego \u0022es para pequeños\u0022.",
      prompt: "Escribe UNA adaptación concreta para tu gamificación y explica por qué ayuda a esta alumna.",
      modelo: "Ejemplo: sustituir parte del ranking por misiones de elección con distintos niveles de complejidad y una insignia de \u0022investigadora\u0022 que se gana al proponer una solución alternativa. Así se apoya la motivación intrínseca (reto y autonomía) y no solo la recompensa externa.",
      checklist: ["Mi adaptación es concreta (se podría hacer mañana en clase)", "Apunta a la motivación intrínseca, no solo a los puntos", "Está ligada al problema del caso"] },
    { id: "2e", type: "recurso", npc: "Cofre de recursos", look: 8, pos: [10, 7],
      title: "Programas de enriquecimiento",
      text: "El tema propone programas de enriquecimiento como el PEAC de la Comunidad de Madrid. Abre uno de los recursos.",
      links: [
        { label: "Programa PEAC (Comunidad de Madrid)", url: "https://www.comunidad.madrid/transparencia/informacion-institucional/planesprogramas/programa-enriquecimiento-educativo-alumnos-altas" },
        { label: "APRES Educación (altas capacidades)", url: "https://www.apres.es/programa-de-altas-capacidades" }
      ],
      question: "Un programa de enriquecimiento funciona bien SI...",
      options: [
        { t: "...da más deberes del mismo tipo para que no se aburran.", ok: false },
        { t: "...amplía y profundiza en sus intereses con retos complejos y cuida también lo social y lo emocional.", ok: true },
        { t: "...los separa del grupo todo el tiempo.", ok: false }
      ],
      fb: "Enriquecer es profundizar y ampliar con sentido, sin olvidar el desarrollo social y emocional." }
  ]
},
{
  id: 3, name: "Biblioteca del Portafolio", tema: "Tema 3 · Tipos de evaluación y portafolio",
  theme: "library", door: [12, 1],
  intro: "En estas estanterías no se guardan notas: se guardan evidencias. Tipos de evaluación, evaluación formativa en gamificación y el portafolio digital que cuenta cómo aprendes.",
  challenges: [
    { id: "3a", type: "analiza", npc: "Bibliotecaria Inés", look: 3, pos: [5, 4],
      title: "¿Quién evalúa a quién?",
      text: "Esta ficha resume los tipos de evaluación según el agente. Tiene UNA afirmación incorrecta. Tócala.",
      doc: { title: "Según el agente evaluador", lines: [
        "Autoevaluación: el alumnado reflexiona sobre su propio aprendizaje.",
        "Evaluación entre iguales: los estudiantes valoran el trabajo de sus compañeros.",
        "Heteroevaluación: la hace el propio alumno sobre el trabajo del docente.",
        "Coevaluación: docente y alumnado definen juntos los parámetros de evaluación."
      ] },
      wrong: [2],
      fb: "La heteroevaluación la hacen agentes externos a quien es evaluado (docentes, familias...). Ojo: en este tema, \u0022coevaluación\u0022 es docente y alumnado definiendo juntos los criterios." },
    { id: "3b", type: "clasifica", npc: "Archivero Leo", look: 10, pos: [15, 4],
      title: "Momento y finalidad",
      text: "Clasifica cada acción de una gamificación según su finalidad.",
      cats: ["Diagnóstica", "Formativa", "Sumativa"],
      items: [
        { t: "Un reto inicial para ver qué saben antes de empezar la aventura", c: 0 },
        { t: "Detectar fortalezas y puntos de mejora al iniciar el trimestre", c: 0 },
        { t: "La barra de progreso que se llena con cada misión y avisa de lo que falta", c: 1 },
        { t: "Pistas y ajustes cuando un alumno se atasca en una misión", c: 1 },
        { t: "La prueba final del jefe que comprueba si se lograron los objetivos", c: 2 },
        { t: "La calificación del proyecto al terminar la unidad", c: 2 }
      ],
      fb: "Diagnóstica = de dónde partimos. Formativa = reforzar y ajustar durante el proceso (la clave en gamificación). Sumativa = resultado final frente a los objetivos." },
    { id: "3c", type: "situacion", npc: "Profe Sergio", look: 2, pos: [4, 10],
      title: "Puntos o evaluación gamificada",
      text: "Sergio dice: \u0022En mi gamificación, la nota final es la suma de puntos y ya está\u0022. Su compañera le propone otra cosa. ¿Qué idea del tema le falta a Sergio?",
      options: [
        { t: "Que hay que dar todavía más puntos para que se motiven.", ok: false, fb: "El problema no es la cantidad de puntos, sino qué evidencian." },
        { t: "Que no es lo mismo evaluar CON la gamificación (puntos = superación) que gamificar la EVALUACIÓN, y que los puntos deben estar ligados a criterios y evidencias de aprendizaje.", ok: true, fb: "¡Exacto! El tema distingue las dos cosas. Y en ambos casos, la evaluación no puede ser una capa decorativa: debe recoger evidencias reales." },
        { t: "Que la gamificación no se puede evaluar.", ok: false, fb: "Sí se puede, y además permite ver habilidades que en lo tradicional pasan desapercibidas." },
        { t: "Que es mejor poner un examen tradicional al final.", ok: false, fb: "No hace falta volver atrás; hace falta que el juego recoja evidencias del proceso." }
      ] },
    { id: "3d", type: "situacion", npc: "Profe Ana", look: 6, pos: [15, 10],
      title: "Un portafolio que no es archivador",
      text: "Ana pide a su clase un portafolio digital en Canva. Al final, todos han subido fotos de sus trabajos, pero nadie explica nada. ¿Qué le falta?",
      options: [
        { t: "Un diseño más bonito, con más plantillas.", ok: false, fb: "\u0022Menos es más\u0022. El diseño no es el problema." },
        { t: "La reflexión sobre cada evidencia (qué aprendí, qué me costó, qué mejoraría), con revisiones periódicas y acompañamiento del docente.", ok: true, fb: "¡Sí! Sin reflexión, un portafolio es solo un archivador. Revisión periódica, acompañamiento en cada fase y reflexión sobre el progreso." },
        { t: "Pedir más evidencias, al menos veinte.", ok: false, fb: "Más evidencias sin reflexión siguen sin contar cómo se aprende." },
        { t: "Ponerle nota solo al final del curso.", ok: false, fb: "El portafolio brilla como herramienta formativa durante el proceso." }
      ] },
    { id: "3e", type: "recurso", npc: "Cofre de recursos", look: 8, pos: [10, 7],
      title: "Ideas para tu e-portafolio",
      text: "El tema enseña varias herramientas para crear un portafolio digital. Abre un recurso.",
      links: [
        { label: "Portafolio educativo (Genially)", url: "https://blog.genially.com/portafolio-educativo/" },
        { label: "Kit educativo de Minecraft (Canva)", url: "https://portalderecursos.my.canva.site/kit-educativo-minecraft" }
      ],
      prompt: "¿Qué herramienta usarías para el portafolio de tu alumnado y qué elemento de juego le añadirías? Justifícalo en dos frases.",
      modelo: "Ejemplo: Google Sites, porque es gratis y fácil de compartir con las familias. Le añadiría una insignia por cada evidencia con reflexión, para que la recompensa premie la reflexión y no solo subir trabajos." }
  ]
},
{
  id: 4, name: "Lago de las Rúbricas", tema: "Tema 4 · Rúbricas, listas de cotejo y evaluación entre pares",
  theme: "lake", door: [16, 1],
  intro: "El lago refleja lo que haces con criterios claros. Rúbricas holísticas y analíticas, listas de cotejo con insignias y feedback entre iguales que ayuda de verdad.",
  challenges: [
    { id: "4a", type: "situacion", npc: "Pescadora Sol", look: 7, pos: [5, 4],
      title: "¿Holística o analítica?",
      text: "Sol quiere valorar por separado la investigación, la exposición oral y el trabajo en equipo en un proyecto gamificado sobre energías renovables. ¿Qué instrumento le encaja?",
      options: [
        { t: "Una rúbrica holística con una sola nota global.", ok: false, fb: "La holística valora el todo y tolera errores en partes concretas. Sol quiere ver cada criterio." },
        { t: "Una rúbrica analítica, con niveles descritos para cada criterio.", ok: true, fb: "¡Eso es! La analítica evalúa aspectos concretos con más detalle y orienta mejor la mejora." },
        { t: "Una lista de cotejo de sí o no para todo.", ok: false, fb: "La lista de cotejo sirve para comprobar si algo está o no, pero no gradúa la calidad." },
        { t: "Un examen tipo test sobre energías.", ok: false, fb: "No recogería evidencias de la exposición ni del trabajo en equipo." }
      ] },
    { id: "4b", type: "analiza", npc: "Rúbrica parlante", look: 10, pos: [15, 4],
      title: "Una rúbrica con trampa",
      text: "Estos son descriptores de una rúbrica para un mural. UNO no sigue las pautas del tema. Encuéntralo.",
      doc: { title: "Criterio: uso del color", lines: [
        "Nivel 4: combina los colores con intención y explica por qué los ha elegido.",
        "Nivel 3: usa una gama de colores coherente con el tema del mural.",
        "Nivel 2: los colores son feos y el trabajo está mal hecho.",
        "Nivel 1: empieza a usar el color para destacar alguna parte del mural."
      ] },
      wrong: [2],
      fb: "Redacción positiva: los niveles se escriben en lo que SÍ se logra y de forma constructiva, cuidando la autoestima. \u0022Feos\u0022 y \u0022mal hecho\u0022 no dicen cómo mejorar." },
    { id: "4c", type: "ordena", npc: "Pescador Teo", look: 4, pos: [4, 10],
      title: "Feedback entre iguales",
      text: "Ordena las preguntas guía para dar feedback a un compañero, tal como las propone el tema.",
      items: [
        "¿Qué está bien del trabajo de tu compañero?",
        "¿Qué se podría mejorar de lo que ha hecho?",
        "¿Por qué no está suficientemente bien?",
        "¿Cómo se podría mejorar?",
        "¿Qué le recomendarías?"
      ],
      fb: "Primero lo positivo, luego qué y por qué mejorar, y al final cómo hacerlo. Y recuerda (Wiliam): la evaluación entre pares, mejor con fines formativos, no para poner la nota." },
    { id: "4d", type: "abierta", npc: "Espíritu del lago", look: 9, pos: [15, 10],
      title: "Tu lista de cotejo gamificada",
      text: "CASO: En 6.º de Primaria trabajan la acentuación con \u0022El Principito\u0022. Quieres una lista de cotejo que, en vez de nota, dé niveles e insignias.",
      prompt: "Escribe DOS ítems de la lista de cotejo (observables, de sí o no) y la insignia que se gana al cumplirlos.",
      modelo: "Ejemplo: \u0022Acentúa bien las palabras agudas terminadas en vocal, n o s\u0022 (sí/no). \u0022Explica la regla que ha usado en cada tilde\u0022 (sí/no). Con los dos: insignia \u0022Guardián del asteroide B-612\u0022.",
      checklist: ["Mis ítems se pueden observar y contestar con sí o no", "No hay ambigüedad en cómo están escritos", "La insignia está ligada a lo que se aprende, no solo a terminar"] },
    { id: "4e", type: "recurso", npc: "Cofre de recursos", look: 8, pos: [10, 7],
      title: "CoRubrics",
      text: "El tema propone CoRubrics, un complemento de Google Sheets para rúbricas y coevaluación. Abre el recurso.",
      links: [
        { label: "CoRubrics en el INTEF", url: "https://intef.es/observatorio_tecno/corubrics-complemento-para-laevaluacion-mediante-rubricas/" },
        { label: "Listas de cotejo con ejemplos", url: "https://docentesaldia.com/2020/02/09/listas-de-cotejo-que-son-como-se-hacen-y-ejemplos-descargables/" }
      ],
      question: "Una herramienta como CoRubrics aporta más a la evaluación formativa SI...",
      options: [
        { t: "...se usa solo al final para sacar la nota automáticamente.", ok: false },
        { t: "...el alumnado conoce la rúbrica desde el inicio y la usa para autoevaluarse y evaluar a otros, con feedback que llega a tiempo.", ok: true },
        { t: "...tiene muchos criterios, cuantos más mejor.", ok: false }
      ],
      fb: "La herramienta ahorra tiempo, pero lo formativo está en compartir criterios desde el inicio y usar los resultados para mejorar." }
  ]
},
{
  id: 5, name: "Cueva Digital", tema: "Tema 5 · Herramientas digitales, accesibilidad y prompts",
  theme: "cave", door: [1, 5],
  intro: "En esta cueva brillan pantallas: Kahoot, Plickers, Quizizz, Educaplay... Pero solo iluminan si son accesibles y aportan datos útiles. Y al fondo, una IA que responde según cómo le preguntes.",
  challenges: [
    { id: "5a", type: "analiza", npc: "Minera Bea", look: 4, pos: [5, 4],
      title: "Un prompt con fallo",
      text: "Bea ha escrito los elementos de un buen prompt, pero uno está mal. Toca el incorrecto.",
      doc: { title: "Elementos de un buen prompt", lines: [
        "Rol: \u0022Actúa como un profesor de Matemáticas de Primaria\u0022.",
        "Objetivo y destinatarios: \u0022Explica las fracciones a un grupo de 3.º con dos alumnos con TDAH\u0022.",
        "Contexto y límites: \u0022En cinco pasos cortos, con un ejemplo de pizza y sin tecnicismos\u0022.",
        "Lo mejor es no dar contexto: así la IA es más creativa y acierta más."
      ] },
      wrong: [3],
      fb: "Sin contexto la IA responde de forma genérica. Rol, objetivo, para quién, contexto y límites: cuanto más claro, mejor." },
    { id: "5b", type: "clasifica", npc: "Gnomo técnico", look: 10, pos: [15, 4],
      title: "¿Qué herramienta encaja?",
      text: "Clasifica cada situación según la herramienta que mejor le encaja.",
      cats: ["Plickers", "Kahoot", "Educaplay"],
      items: [
        { t: "Un aula sin dispositivos para el alumnado: solo el móvil del docente", c: 0 },
        { t: "Respuestas con tarjetas de papel que el docente escanea", c: 0 },
        { t: "Concurso en directo con música y ranking tras cada pregunta", c: 1 },
        { t: "Repaso rápido en gran grupo con el proyector y los móviles", c: 1 },
        { t: "El alumnado crea sus propias ruletas de palabras", c: 2 },
        { t: "Actividades tipo crucigrama, sopa de letras o mapa interactivo", c: 2 }
      ],
      fb: "Plickers = sin dispositivos para el alumnado. Kahoot = concurso en directo. Educaplay = muchas plantillas de actividades que incluso puede crear el alumnado." },
    { id: "5c", type: "abierta", npc: "Eco de la cueva", look: 9, pos: [4, 10],
      title: "Tu prompt para la diversidad",
      text: "CASO: Necesitas tres versiones de un mismo reto de lectura para 4.º de ESO: una para un alumno con discapacidad visual leve, otra para el grupo y otra de enriquecimiento para una alumna con altas capacidades.",
      prompt: "Escribe el prompt que le darías a la IA, con rol, objetivo, para quién, contexto y límites.",
      modelo: "Ejemplo: \u0022Actúa como profesor de Lengua de 4.º de ESO. Crea tres versiones de un reto de comprensión sobre un texto de Bécquer: una con letra grande, alto contraste y apoyo en audio; otra estándar; y otra de enriquecimiento con una pregunta de análisis crítico. Máximo 5 preguntas por versión, con la respuesta y un feedback breve. Lenguaje claro y sin tecnicismos\u0022.",
      checklist: ["Tiene rol y objetivo", "Dice para quién es (con sus necesidades)", "Pone contexto y límites (extensión, formato)"] },
    { id: "5d", type: "situacion", npc: "Profe Iván", look: 7, pos: [15, 10],
      title: "Un Genially poco accesible",
      text: "Iván ha creado un Genially precioso: texto gris claro sobre fondo blanco, vídeos sin subtítulos e imágenes sin descripción. Un alumno con hipoacusia y otra con baja visión no pueden seguirlo. ¿Qué cambia primero?",
      options: [
        { t: "Añade más animaciones para que llame más la atención.", ok: false, fb: "Más animaciones pueden ser otra barrera." },
        { t: "Sube el contraste, añade subtítulos a los vídeos y texto alternativo a las imágenes, con una estructura clara y vocabulario adaptado.", ok: true, fb: "¡Eso es! Pautas de accesibilidad digital: contraste, subtítulos, descripciones, estructura lógica y vocabulario adaptado. Ayudan a todos." },
        { t: "Les da a esos dos alumnos el contenido en papel y al resto el Genially.", ok: false, fb: "Mejor diseñar un recurso accesible para todos que separar." },
        { t: "Lo deja igual: el resto de la clase sí lo puede usar.", ok: false, fb: "La accesibilidad digital va de igualdad de oportunidades." }
      ] },
    { id: "5e", type: "recurso", npc: "Cofre de recursos", look: 8, pos: [10, 7],
      title: "Educaplay",
      text: "El tema propone Educaplay para crear actividades evaluables y que el alumnado cree las suyas. Abre el recurso.",
      links: [
        { label: "Educaplay en el INTEF", url: "https://intef.es/observatorio_tecno/educaplay-y-si-todo-fuese-un-juego/" },
        { label: "Educaplay", url: "https://es.educaplay.com/" }
      ],
      question: "Una herramienta digital ayuda de verdad a evaluar SI...",
      options: [
        { t: "...es la más nueva del mercado.", ok: false },
        { t: "...registra las respuestas, da feedback personalizado, es accesible y sus datos se usan para ajustar la enseñanza.", ok: true },
        { t: "...tiene un ranking con mucha música.", ok: false }
      ],
      fb: "Registro, feedback personalizado, accesibilidad y analíticas en tiempo real que el docente usa para decidir." }
  ]
},
{
  id: 6, name: "Isla del Canvas", tema: "Tema 6 · Integración de la gamificación en el currículo",
  theme: "island", door: [1, 9],
  intro: "En esta isla cada mecánica tiene un porqué curricular. Gamification Model Canvas, seguimiento y control de la clase, retracción, puntos con sentido y casos reales por áreas.",
  challenges: [
    { id: "6a", type: "situacion", npc: "Capitana Mar", look: 3, pos: [5, 4],
      title: "Mi primera gamificación",
      text: "Mar nunca ha gamificado y quiere empezar con una aventura de todo el curso con 40 mecánicas distintas. ¿Qué le aconsejarías según el tema?",
      options: [
        { t: "Que adelante: cuantas más mecánicas, más motivación.", ok: false, fb: "La mera presencia de componentes no garantiza la participación. Y cuanto más largo, más hay que crear." },
        { t: "Empezar con algo corto (una sesión, un escape room o un Breakout), con objetivos claros y alcanzables y pocas mecánicas bien elegidas.", ok: true, fb: "¡Eso es! Temporalización acorde a tu experiencia, objetivos claros y alcanzables, y mecánicas con sentido." },
        { t: "Copiar tal cual una gamificación de internet.", ok: false, fb: "Hay que tener en cuenta la idiosincrasia de tu alumnado, su diversidad y sus familias." },
        { t: "Gastar en materiales tecnológicos antes de pensar en los objetivos.", ok: false, fb: "La tecnología es recomendable, pero no indispensable. Primero los objetivos." }
      ] },
    { id: "6b", type: "clasifica", npc: "Cartógrafo Kai", look: 10, pos: [15, 4],
      title: "Los bloques del Canvas",
      text: "Clasifica cada decisión en el bloque del Gamification Model Canvas al que pertenece.",
      cats: ["Players", "Mechanics", "Components", "Behaviors"],
      items: [
        { t: "Alumnado de 3.º de ESO al que le encantan los videojuegos de aventuras", c: 0 },
        { t: "Hay dos alumnos con TDAH y una alumna con altas capacidades", c: 0 },
        { t: "Regla: cada misión superada desbloquea el siguiente mapa", c: 1 },
        { t: "Los niveles suben de dificultad cada semana", c: 1 },
        { t: "Insignias, puntos de experiencia y un tablero de progreso", c: 2 },
        { t: "Cartas con poderes que se ganan al completar tareas", c: 2 },
        { t: "Que entreguen a tiempo y ayuden a su equipo", c: 3 },
        { t: "Que participen más en los debates de clase", c: 3 }
      ],
      fb: "Players = quién juega. Mechanics = reglas. Components = elementos visibles (puntos, insignias, tableros). Behaviors = conductas que queremos fomentar." },
    { id: "6c", type: "situacion", npc: "Pescador Ulises", look: 4, pos: [4, 10],
      title: "La retracción",
      text: "En una gamificación, Lucas no entregó la misión de la semana y pierde temporalmente su carta de \u0022comodín\u0022. ¿Qué mecánica es y cuándo es formativa?",
      options: [
        { t: "Es un castigo; nunca debería usarse.", ok: false, fb: "Bien diseñada, no es castigo: es un retroceso controlado que se puede recuperar." },
        { t: "Es la retracción: un retroceso controlado que es formativo si se puede recuperar con esfuerzo y ayuda a la autorregulación y la responsabilidad.", ok: true, fb: "¡Exacto! La retracción refuerza conductas y anima a recuperar lo perdido, en un entorno seguro para el error." },
        { t: "Es un ranking; sirve para que compita más.", ok: false, fb: "No hay comparación con otros: es pérdida de un privilegio propio." },
        { t: "Es una insignia negativa que se queda para siempre.", ok: false, fb: "Si no se puede recuperar, desmotiva. La clave es que el retroceso sea reversible." }
      ] },
    { id: "6d", type: "situacion", npc: "Bióloga Dana", look: 6, pos: [15, 10],
      title: "Seguimiento que sirve",
      text: "Dana usa un tablero de comportamiento en su gamificación. Quiere que el seguimiento sirva para aprender. ¿Qué característica es la MÁS importante?",
      options: [
        { t: "Que se vea muy bonito en la pared.", ok: false, fb: "La estética ayuda, pero no es lo que hace útil el seguimiento." },
        { t: "Metas claras, medibles y escalables, con retroalimentación constante para docente, alumnado e incluso familias, y un ambiente seguro para el error.", ok: true, fb: "¡Sí! Así lo plantea el tema: metas claras y medibles, escalables, feedback constante y espacio seguro para equivocarse." },
        { t: "Que solo se actualice al final del trimestre.", ok: false, fb: "Sin feedback durante el proceso, no hay ajuste ni aprendizaje." },
        { t: "Que haya premios caros.", ok: false, fb: "Las recompensas deben ser significativas, no caras." }
      ] },
    { id: "6e", type: "recurso", npc: "Cofre de recursos", look: 8, pos: [10, 7],
      title: "El Gamification Model Canvas",
      text: "Abre la plantilla del Canvas y uno de los casos reales del tema.",
      links: [
        { label: "Gamification Model Canvas (PDF)", url: "https://gecon.es/wp-content/uploads/2016/04/gamification_model_canvas_v02.pdf" },
        { label: "Superhéroes al rescate de las abejas (Infantil)", url: "https://view.genially.com/5e91fe940a072f0d964fbc8c/presentationsuperheroes-al-rescate-de-las-abejas" }
      ],
      prompt: "Elige un área curricular y escribe en una frase qué pondrías en el bloque \u0022Behaviors\u0022 y en el bloque \u0022Simplicity\u0022 de tu Canvas.",
      modelo: "Ejemplo (Inglés, 5.º): Behaviors: que hablen en inglés durante las misiones de equipo. Simplicity: reglas en una sola tarjeta con iconos, para que nadie se pierda." }
  ]
},
{
  id: 7, name: "Observatorio de Datos", tema: "Tema 7 · Analítica del aprendizaje e IA",
  theme: "observatory", door: [18, 5],
  intro: "Bajo las estrellas, los datos cuentan historias... si sabes leerlos. Diagnóstico, preguntas bisagra, pases de salida, analíticas, aceleradores de aprendizaje y agentes de IA. La decisión final es siempre docente.",
  challenges: [
    { id: "7a", type: "clasifica", npc: "Astrónoma Vega", look: 6, pos: [5, 4],
      title: "Cada técnica en su momento",
      text: "Clasifica cada técnica según el momento en que se usa.",
      cats: ["Diagnóstica", "Formativa", "Resultados finales"],
      items: [
        { t: "Verdadero o falso argumentado", c: 0 },
        { t: "Q-SORT", c: 0 },
        { t: "Elige al intruso", c: 0 },
        { t: "Pregunta bisagra", c: 1 },
        { t: "Pase de salida", c: 1 },
        { t: "Parada de 3 minutos", c: 1 },
        { t: "Informe cualitativo", c: 2 },
        { t: "Autoinforme o entrevista personal", c: 2 }
      ],
      fb: "Diagnóstica: V/F argumentado, Q-SORT, elige al intruso. Formativa: bisagra, pase de salida, parada de 3 minutos. Final: informes cualitativos, entrevistas, presentaciones públicas y autoinformes." },
    { id: "7b", type: "situacion", npc: "Telescopio", look: 11, pos: [15, 4],
      title: "Una buena pregunta bisagra",
      text: "Estás a mitad de una misión sobre la llegada de Colón a América y quieres decidir si sigues o te paras. ¿Qué pregunta bisagra es mejor?",
      options: [
        { t: "¿En qué año llegó Colón a América? A) 1958 B) 1492 C) 1942 D) 1879", ok: false, fb: "No fomenta la comprensión y el error no te dice nada útil." },
        { t: "¿Cuál fue el factor más decisivo? A) Una ruta alternativa a Asia B) El apoyo de los Reyes Católicos C) Las ambiciones de la época D) Los avances en navegación", ok: true, fb: "¡Esa! Cada opción revela una forma de pensar y abre el debate. Se responde en 3-5 minutos y te ayuda a decidir." },
        { t: "Escribid una redacción de dos páginas sobre Colón.", ok: false, fb: "Demasiado larga: una bisagra se resuelve en pocos minutos." },
        { t: "¿Os ha gustado la sesión?", ok: false, fb: "Es sobre la satisfacción, no sobre el aprendizaje." }
      ] },
    { id: "7c", type: "situacion", npc: "Robot IA", look: 11, pos: [4, 10],
      title: "El agente de evaluación",
      text: "Has creado en Copilot un \u0022Mentor de evaluación gamificada\u0022. Te devuelve un feedback que menciona un error que el alumno NO cometió. ¿Qué haces?",
      options: [
        { t: "Lo envío igual: la IA sabe más que yo.", ok: false, fb: "La decisión final es docente. La IA puede equivocarse o inventar." },
        { t: "Reviso el feedback con la evidencia real, lo corrijo y ajusto las instrucciones del agente (crear, probar, revisar, ajustar).", ok: true, fb: "¡Eso es! Supervisión docente y ciclo de mejora del agente. La IA apoya, no sustituye el juicio profesional." },
        { t: "Dejo de usar la IA para siempre.", ok: false, fb: "No hace falta: con buenas instrucciones y revisión, es una ayuda útil." },
        { t: "Le pido que ponga también la nota numérica.", ok: false, fb: "Justo lo contrario: entre sus límites está no inventar ni calificar si no se pide." }
      ] },
    { id: "7d", type: "situacion", npc: "Profe Elsa", look: 3, pos: [15, 10],
      title: "Datos para atender la diversidad",
      text: "Las analíticas de Google Classroom muestran que cinco alumnos no entregan las misiones de lectura y que su progreso en Reading Progress (Teams) está estancado. ¿Qué decisión tomas?",
      options: [
        { t: "Les pongo un cero y sigo con el temario.", ok: false, fb: "Los datos sirven para decidir cómo ayudar, no solo para calificar." },
        { t: "Analizo qué les frena, ajusto la misión (nivel, formato, apoyos) y hago seguimiento para ver si mejoran.", ok: true, fb: "¡Perfecto! La analítica sirve para personalizar y atender la diversidad: detectar, ajustar y volver a mirar." },
        { t: "Publico el ranking para que se motiven.", ok: false, fb: "Exponer a quien va por detrás suele desmotivar más." },
        { t: "Espero a final de trimestre a ver si mejoran solos.", ok: false, fb: "El feedback debe llegar cuando aún hay motivos para mejorar." }
      ] },
    { id: "7e", type: "abierta", npc: "Oráculo de datos", look: 9, pos: [10, 7],
      title: "Instrucciones para tu agente",
      text: "CASO: Quieres un agente de IA (Copilot o Gemini Gems) que te ayude a dar feedback a las misiones de tu gamificación.",
      prompt: "Escribe sus instrucciones con los seis elementos: función, tarea, contexto, criterios, formato y límites.",
      modelo: "Ejemplo: \u0022Eres un asistente de evaluación educativa y gamificación (función). Analiza la evidencia del estudiante y propón feedback (tarea). Son misiones de una gamificación de 2.º de ESO (contexto). Usa solo la rúbrica que te doy (criterios). Responde en fortalezas, mejoras y próximo reto (formato). No inventes evidencias ni pongas nota (límites)\u0022.",
      checklist: ["Tiene los seis elementos", "Usa solo los criterios o la rúbrica del docente", "Deja claro qué NO debe hacer"] }
  ]
},
{
  id: 8, name: "Ciudadela de los Casos", tema: "Tema 8 · Casos de éxito en evaluación gamificada inclusiva",
  theme: "castle", door: [18, 9],
  intro: "En la ciudadela se guardan las gamificaciones que funcionaron. ¿Por qué? Porque conocían a su alumnado, alineaban objetivos, daban feedback inmediato y evaluaban dentro de la historia.",
  challenges: [
    { id: "8a", type: "ordena", npc: "Arquitecto Gael", look: 4, pos: [5, 4],
      title: "Elementos del éxito",
      text: "Ordena los primeros pasos para diseñar una evaluación gamificada de éxito, según el tema.",
      items: [
        "Conocer a fondo al alumnado: características, intereses y necesidades",
        "Definir objetivos de aprendizaje claros",
        "Diseñar mecánicas y dinámicas adecuadas a esos objetivos",
        "Crear una narrativa envolvente que dé sentido a los retos",
        "Elegir herramientas digitales para el seguimiento",
        "Dar feedback efectivo y feed-forward durante el proceso"
      ],
      fb: "Del alumnado a los objetivos, a las mecánicas y la narrativa, y de ahí a herramientas y feedback. Sin olvidar la flexibilidad, la evaluación integrada y la formación del profesorado." },
    { id: "8b", type: "situacion", npc: "Reina Alba", look: 3, pos: [15, 4],
      title: "Insignias que funcionan",
      text: "En un estudio con alumnado de Ingeniería, quienes recibían insignias (virtuales o en 3D) por sacar más de un 9 tenían menos abandono. Un compañero concluye: \u0022Pues pongo insignias y ya está\u0022. ¿Qué le respondes?",
      options: [
        { t: "Que tiene razón: las insignias por sí solas lo arreglan todo.", ok: false, fb: "En los casos de éxito las insignias estaban ligadas a logros concretos y a feedback inmediato." },
        { t: "Que funcionan cuando están ligadas a logros de aprendizaje claros, con feedback inmediato y dentro de un diseño coherente con los objetivos.", ok: true, fb: "¡Sí! No importa tanto si son virtuales o físicas: importa qué reconocen y cómo se integran en la evaluación." },
        { t: "Que las de 3D funcionan mucho mejor que las virtuales.", ok: false, fb: "El estudio no encontró diferencias importantes entre las dos." },
        { t: "Que solo sirven en la universidad.", ok: false, fb: "El tema muestra casos con insignias en todas las etapas." }
      ] },
    { id: "8c", type: "clasifica", npc: "Cronista Bruno", look: 2, pos: [4, 10],
      title: "Cada caso, su etapa",
      text: "Clasifica cada caso real del tema en su etapa educativa.",
      cats: ["Infantil", "Primaria", "Secundaria", "Universidad"],
      items: [
        { t: "\u0022Somos Artistas\u0022: recuperar los colores con Hervé Tullet", c: 0 },
        { t: "\u0022Superhéroes al rescate de las abejas\u0022", c: 0 },
        { t: "Matechallenge: duelos de cálculo mental por parejas", c: 1 },
        { t: "\u0022Las aventuras de Sherlock ORT\u0022, pequeños detectives de errores", c: 1 },
        { t: "Proyecto FERD: narrativa de aventuras con Classroom y Kahoot", c: 2 },
        { t: "ESDLA en cuatro materias a la vez", c: 2 },
        { t: "Insignias impresas en 3D en Bases de Datos", c: 3 },
        { t: "Academia de detectives en un máster", c: 3 }
      ],
      fb: "Hay gamificación de éxito en todas las etapas. Lo común: evaluación integrada en la narrativa y feedback inmediato." },
    { id: "8d", type: "situacion", npc: "Maestra Elena", look: 7, pos: [15, 10],
      title: "Evaluar en Infantil",
      text: "En \u0022Somos Artistas\u0022 (Infantil), ¿cómo se evalúa mejor el progreso de los niños y niñas?",
      options: [
        { t: "Con una ficha final puntuada de 0 a 10.", ok: false, fb: "En Infantil importa el proceso más que la precisión del resultado." },
        { t: "Con observación del proceso creativo y de la participación, priorizando la experimentación y la expresión por encima del resultado.", ok: true, fb: "¡Eso es! Observación del proceso, participación y expresión, y ajustar las experiencias según cómo responden." },
        { t: "Con un ranking de quién termina antes.", ok: false, fb: "No aporta nada al desarrollo sensorial ni a la creatividad." },
        { t: "No se evalúa: en Infantil solo se juega.", ok: false, fb: "Se evalúa, pero de forma adecuada a la etapa: observando." }
      ] },
    { id: "8e", type: "recurso", npc: "Cofre de recursos", look: 8, pos: [10, 7],
      title: "Claves de la gamificación con éxito",
      text: "Abre uno de los recursos del tema sobre gamificación con éxito.",
      links: [
        { label: "Claves de la gamificación con éxito (UOC)", url: "https://www.uoc.edu/es/news/2023/232-claves-de-la-gamificacion-en-educacion-conexito" },
        { label: "Proyecto FERD (Fernández y Herranz)", url: "https://revista.grupocieg.org/wpcontent/uploads/2021/06/Ed.49166-181-Fernandez-y-Herranz.pdf" }
      ],
      prompt: "Piensa en una gamificación que conozcas o hayas hecho. ¿Qué elemento clave del éxito le faltaba y cómo lo añadirías?",
      modelo: "Ejemplo: a mi escape room le faltaba feedback durante el juego. Añadiría una pista y una explicación breve tras cada candado, para que el error sirva para aprender y no solo para perder tiempo." }
  ]
}
];

// Torre final: dudas del foro + estrategia de examen
const TOWER = {
  id: 9, name: "Torre de las Dudas", tema: "Repaso final · Vuestras dudas del foro",
  theme: "tower", door: [10, 13],
  intro: "En lo alto de la torre os esperan las dudas que pedisteis en el foro para el último día. Subid juntos: aquí se practica el examen.",
  challenges: [] // se rellena en forum.js
};

// Estructura del examen (modelo público): 2 situaciones prácticas de 5 puntos, cada una con 2 cuestiones; 2 caras por situación; libro abierto.
const EXAM = {
  a: "Cuestión 1 · explica el concepto, propón cómo lo aplicarías en la gamificación y justifícalo",
  b: "Cuestión 2 · elige una herramienta digital y describe el recurso que crearías (y cómo lo usarías para dar feedback o decidir)",
  crit: ["Defino bien el concepto que me piden", "Respondo a todo lo que pide cada cuestión, en orden", "Propongo medidas concretas y coherentes con el caso", "Justifico cada decisión (qué barrera quita, qué mejora)", "Nombro la herramienta digital y por qué la elijo", "El recurso está completo (criterios, niveles, preguntas, evidencias...)", "Explico cómo usaría el recurso para dar feedback o tomar decisiones", "Recuerdo dar la URL pública y una captura", "Me ajusto a 2 caras por caso", "Cuido la ortografía y la redacción (restan puntos)"],
  aviso: "En el examen: 2 casos prácticos de 5 puntos. Cuestión 1 (2 p): explicar y justificar. Cuestión 2 (3 p): \u0022selecciona una herramienta digital y crea…\u0022 un recurso con su URL pública y una captura. Libro abierto, 2 caras por caso. Las faltas de ortografía restan."
};

// Banco de situaciones para practicar (inventadas, con el formato del examen: C1 explicar, C2 crear un recurso)
const EXAM_CASES = [
  "Tus misiones se presentan solo con textos largos y se entregan por escrito, y hay alumnado con dificultades lectoras y con el idioma. C1: explica la diferencia entre inclusión e integración y propón dos medidas de representación del DUA. C2: con una herramienta digital, crea una tarjeta de misión multiformato con tres opciones de entrega.",
  "Dos estudiantes con altas capacidades terminan antes que nadie y solo se esfuerzan si hay ranking. C1: explica por qué más actividades iguales no funcionan y qué es la participación condicional. C2: con una herramienta digital, crea un mapa de tres retos legendarios de profundidad creciente.",
  "El alumnado sube sus trabajos a una carpeta y nadie los vuelve a mirar. C1: explica los tipos de evaluación según quién evalúa y cuándo usarías dos. C2: con una herramienta digital, crea la portada y una página de misión de un portafolio con reflexión guiada.",
  "En un proyecto por equipos, el alumnado no sabe qué se valora hasta que llega la nota. C1: explica la diferencia entre rúbrica holística y analítica y cuál usarías. C2: con una herramienta digital, crea una rúbrica analítica gamificada (3 criterios, 4 niveles en positivo).",
  "Usas cuestionarios digitales pero solo miras la media, y la IA te da preguntas genéricas. C1: explica los elementos de un buen prompt educativo y dos riesgos de la IA en la evaluación. C2: con una herramienta de IA, crea un asistente que genere 5 preguntas con su feedback.",
  "Es tu primera gamificación y quieres que dure todo el curso con muchas cartas y ranking. C1: da tres recomendaciones (objetivos, temporalización, seguimiento) y explica por qué los componentes no bastan. C2: con una herramienta digital, crea el Gamification Model Canvas de una gamificación breve.",
  "Descubres tarde que varios estudiantes llevaban semanas sin avanzar en el juego. C1: explica para qué sirve la analítica del aprendizaje y dos estrategias formativas rápidas. C2: con una herramienta digital, crea un panel de seguimiento con semáforo y tres indicadores.",
  "Tu claustro cree que la gamificación \u0022es solo diversión\u0022. C1: explica dos elementos de las experiencias de éxito y cómo cambia la evaluación entre Infantil y Secundaria. C2: con una herramienta digital, crea un mapa de logros desbloqueables ligados a evidencias.",
  "Hay un alumno con TEA y dos alumnas con TDAH, y varios se desconectan a mitad de sesión. C1: propón dos mecánicas que favorezcan la autorregulación y justifícalas. C2: con una herramienta digital, crea una agenda visual de misión con autocomprobación final.",
  "Tus equipos trabajan en misiones cooperativas, pero siempre hablan los mismos. C1: explica dos estrategias para que todos participen y cómo evaluarías la aportación individual. C2: con una herramienta digital, crea tres tarjetas de reto con distinta forma de resolverlo y su criterio de logro."
];

// Habitantes con dudas rápidas (verdadero/falso). 2 por mundo.
const QUICK = {
  1: [ { q: "\u0022El DUA consiste en hacer adaptaciones individuales cuando un alumno ya tiene dificultades.\u0022", a: false, fb: "El DUA se diseña desde el inicio para todos, quitando barreras antes de que aparezcan." },
       { q: "\u0022Las altas capacidades forman parte del alumnado ACNEAE.\u0022", a: true, fb: "Sí: necesidad específica de apoyo educativo, como el retraso madurativo o la incorporación tardía." } ],
  2: [ { q: "\u0022Para un alumno con altas capacidades, la mejor adaptación es darle más ejercicios del mismo tipo.\u0022", a: false, fb: "Enriquecimiento = más profundidad y complejidad, no más cantidad." },
       { q: "\u0022Una gamificación solo con puntos y ranking puede generar participación condicional en altas capacidades.\u0022", a: true, fb: "Solo participan si hay recompensa. Mejor reto, autonomía y motivación intrínseca." } ],
  3: [ { q: "\u0022En gamificación, la evaluación formativa es la pieza clave.\u0022", a: true, fb: "Recoge información durante el proceso, da feedback y permite ajustar retos." },
       { q: "\u0022Un portafolio digital sin reflexión ya es una buena evaluación.\u0022", a: false, fb: "Sin reflexión es solo un archivador de trabajos." } ],
  4: [ { q: "\u0022La lista de cotejo sirve para graduar la calidad en cuatro niveles.\u0022", a: false, fb: "Eso es la rúbrica. La lista de cotejo comprueba si algo está o no está." },
       { q: "\u0022Wiliam recomienda no usar la evaluación entre pares con fines sumativos.\u0022", a: true, fb: "Podría convertirse en un concurso de popularidad." } ],
  5: [ { q: "\u0022Plickers permite evaluar aunque el alumnado no tenga dispositivos.\u0022", a: true, fb: "Usan tarjetas de papel y el docente las escanea con su móvil." },
       { q: "\u0022Un buen prompt es corto y sin contexto, para no limitar a la IA.\u0022", a: false, fb: "Rol, objetivo, para quién, contexto y límites: así la respuesta se ajusta." } ],
  6: [ { q: "\u0022Si es tu primera gamificación, mejor algo corto como un escape room.\u0022", a: true, fb: "Temporalización acorde a tu experiencia." },
       { q: "\u0022Cuantos más componentes tenga una gamificación, más participa el alumnado.\u0022", a: false, fb: "Su mera presencia no garantiza la participación: deben tener sentido." } ],
  7: [ { q: "\u0022Un pase de salida es una tarea breve al final de clase, sin calificación.\u0022", a: true, fb: "Sirve para comprobar el aprendizaje y detectar confusiones." },
       { q: "\u0022Si un agente de IA da feedback, el docente ya no necesita revisarlo.\u0022", a: false, fb: "La decisión final sigue siendo docente: la IA puede equivocarse." } ],
  8: [ { q: "\u0022En los casos de éxito, la evaluación estaba integrada en la narrativa del juego.\u0022", a: true, fb: "Los logros desbloqueaban partes de la historia y había feedback inmediato." },
       { q: "\u0022Las insignias impresas en 3D funcionaron mucho mejor que las virtuales.\u0022", a: false, fb: "No hubo diferencias importantes: ambas mejoraron motivación y rendimiento." } ],
  9: [ { q: "\u0022En el examen, si nombras conceptos pero no los aplicas al caso, sacas la máxima nota.\u0022", a: false, fb: "Hay que relacionar cada concepto con el caso y dar ejemplos concretos." },
       { q: "\u0022Es buena idea justificar cada decisión con el tema del que sale.\u0022", a: true, fb: "Así demuestras que sabes por qué lo haces, no solo qué haces." } ]
};

// Tienda de atuendos. El primero es gratis.
const SKINS = [
  { id: "aprendiz", name: "Aprendiz", price: 0, shirt: "#9aa0a6", pants: "#5f6368", hat: null, desc: "Tal como llegas. ¡Todo por ganar!" },
  { id: "exploradora", name: "Exploradora", price: 120, shirt: "#5aa05a", pants: "#7a5a3a", hat: "cap", hatc: "#d9a441", desc: "Para recorrer los 8 mundos." },
  { id: "maga", name: "Maga del Feedback", price: 200, shirt: "#6c4bd1", pants: "#3b2a7a", hat: "wizard", hatc: "#6c4bd1", cape: "#3b2a7a", desc: "Convierte comentarios en magia." },
  { id: "caballero", name: "Caballero Rúbrica", price: 280, shirt: "#b8c0cc", pants: "#6f7b8a", hat: "helmet", hatc: "#d0d6de", desc: "Armadura de criterios claros." },
  { id: "pirata", name: "Pirata Gamificada", price: 360, shirt: "#e8e8e8", pants: "#2c3e8a", hat: "bandana", hatc: "#d63a3a", desc: "Busca tesoros... de aprendizaje." },
  { id: "astro", name: "Astronauta de Datos", price: 440, shirt: "#f2f2f2", pants: "#c9c9c9", hat: "space", hatc: "#9ad8ff", desc: "Lee la analítica desde el espacio." },
  { id: "ninja", name: "Ninja Formativo", price: 520, shirt: "#2a2a3a", pants: "#2a2a3a", hat: "ninja", hatc: "#2a2a3a", desc: "Feedback rápido y certero." },
  { id: "robot", name: "Robot IA", price: 600, shirt: "#7f8fa6", pants: "#57606f", hat: "antenna", hatc: "#ff6b6b", desc: "Agente de IA... bajo supervisión docente." },
  { id: "zorro", name: "Zorro Nimo", price: 760, shirt: "#f15a24", pants: "#ffffff", hat: "fox", hatc: "#f15a24", desc: "El traje oficial de @NimoLearn." },
  { id: "leyenda", name: "Leyenda Dorada", price: 960, shirt: "#f5c542", pants: "#b8860b", hat: "crown", hatc: "#ffd700", cape: "#c0392b", desc: "Solo para quien domina la evaluación gamificada." }
];

// Letreros 🪧: 6 ideas clave por tema
const TEMA_RESUMEN = {
  1: { t: "DUA e inclusión en la gamificación", ideas: ["El DUA diseña desde el inicio para todo el alumnado: quita barreras, no rebaja objetivos.", "Tres principios: implicación (¿por qué?), representación (¿qué?) y acción y expresión (¿cómo?).", "El DUA 3.0 suma identidad, interdependencia, juego y aprendizaje colectivo, y mira los sesgos como barreras.", "ACNEAE incluye NEE, altas capacidades, incorporación tardía, vulnerabilidad...; ACNEE, discapacidad o trastornos graves.", "La gamificación complementa ABP, cooperativo, ABR, flipped o escape room, con retos ajustados a cada perfil.", "Estrategias: roles según fortalezas, agrupamientos flexibles, tutoría entre iguales, TIC y espacios flexibles."] },
  2: { t: "Gamificación y altas capacidades", ideas: ["Altas capacidades: superdotación (global), talento (un área) y precocidad (desarrollo temprano).", "Necesitan retos auténticos: ritmo rápido, ideas complejas, creatividad y alta sensibilidad emocional.", "La gamificación ayuda si es reto de verdad; si es \u0022capa de pintura\u0022, desmotiva.", "Riesgo: participación condicional por puntos y ranking. Mejor motivación intrínseca y autonomía.", "Medidas: aceleración, flexibilización y enriquecimiento (más profundidad, no más cantidad).", "Evaluación flexible (DUA): elegir formato, más exigencia intelectual y valorar proceso y resultado."] },
  3: { t: "Tipos de evaluación y portafolio", ideas: ["Por momento: inicial, continua y final. Por finalidad: diagnóstica, formativa y sumativa.", "Por agente: autoevaluación, entre iguales, coevaluación y heteroevaluación.", "No es lo mismo evaluar CON la gamificación que gamificar la EVALUACIÓN.", "La evaluación formativa es la pieza clave: feedback continuo, pistas y ajustes (barra de progreso, medallas).", "El portafolio recoge evidencias Y reflexión; sin reflexión es solo un archivador.", "E-portafolio: elegir plataforma, objetivos, elementos de juego, probar, ajustar y compartir."] },
  4: { t: "Rúbricas, listas de cotejo y pares", ideas: ["Rúbrica holística (el todo) frente a analítica (criterio a criterio, más detalle).", "Buena rúbrica: criterios jerarquizados, niveles graduados, indicadores, redacción positiva y diseño colaborativo.", "Lista de cotejo: sí o no, rápida y objetiva; se puede gamificar con niveles e insignias en vez de nota.", "\u0022Más feedback y menos notas\u0022 (Morales y Fernández).", "Evaluación entre pares con preguntas guía: qué está bien, qué mejorar, por qué, cómo y qué recomiendas.", "Técnicas: dos estrellas y un deseo, pregunta a tres antes que a mí, yo-tú-nosotros, clasificación de errores."] },
  5: { t: "Herramientas digitales, accesibilidad y prompts", ideas: ["Las herramientas registran respuestas, dan feedback personalizado y ofrecen analíticas en tiempo real.", "Kahoot (en directo), Plickers (sin dispositivos), Quizizz (también en papel) y Educaplay (plantillas).", "Lo que importa son las TAC y TEP: usar la tecnología para aprender y participar.", "Accesibilidad digital: estructura clara, texto alternativo, contraste, subtítulos y vocabulario adaptado.", "Buen prompt: rol, objetivo, para quién, contexto y límites.", "La IA permite adaptar retos a distintos perfiles y necesidades."] },
  6: { t: "Gamificación en el currículo", ideas: ["Gamification Model Canvas: plataformas, mecánicas, dinámicas, estética, jugadores, componentes, comportamientos...", "Empieza con objetivos claros y alcanzables y algo corto si es tu primera vez (escape room, Breakout).", "Conoce a tu alumnado, su diversidad y sus familias; los componentes por sí solos no motivan.", "Seguimiento: metas claras, medibles y escalables, feedback constante y espacio seguro para el error.", "Retracción: retroceso controlado y recuperable que fomenta la responsabilidad.", "Lo que importa de los puntos es cómo se ganan y qué evidencian; hay casos de éxito en todas las áreas."] },
  7: { t: "Analítica del aprendizaje e IA", ideas: ["Feedback de calidad: criterios compartidos, cualitativo, concreto, a tiempo y con opción de rehacer.", "Diagnóstico con sentido: V/F argumentado, Q-SORT y elige al intruso.", "Formativa: pregunta bisagra, pase de salida y parada de 3 minutos.", "Resultados finales: informes cualitativos, entrevistas, presentaciones públicas y autoinformes.", "Analíticas de Classroom y aceleradores de Teams para personalizar y atender la diversidad.", "Agente de IA: función, tarea, contexto, criterios, formato y límites. La decisión final es docente."] },
  8: { t: "Casos de éxito en evaluación gamificada", ideas: ["Casos reales: FERD, insignias digitales, Tec de Monterrey, badges en Ingeniería.", "En todos, la evaluación está integrada en la historia y el feedback es inmediato.", "Claves: conocer al alumnado, objetivos claros, mecánicas adecuadas y narrativa envolvente.", "Más claves: herramientas digitales, feedback y feed-forward, flexibilidad y evaluación coherente.", "La formación y el compromiso del profesorado son decisivos.", "Hay casos de éxito en Infantil, Primaria, Secundaria y universidad, cada uno evaluado según su etapa."] }
};
// Enlaces del campus (PROVISIONALES: revisar con el profe)
const CAMPUS = {
  temas: "https://campusvirtual.educacion.unir.net/mod/lti/view.php?id=354699",
  docs: "https://campusvirtual.educacion.unir.net/mod/folder/view.php?id=372967",
  clases: "https://campusvirtual.educacion.unir.net/mod/lti/view.php?id=354702",
  clasePdfs: {},
  videos: {
    1: "https://unir.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=404047d3-5123-4023-b17d-b28d0158b199",
    2: "https://unir.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=416d3143-39a1-4903-87c1-b28d015a66f6",
    3: "https://unir.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=815c1515-f82a-4907-a9ef-b2870144c739",
    4: "https://unir.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=eaf38129-4cc7-4a73-959f-b28b015ae8c1",
    5: "https://unir.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=fa45c9b4-b653-4293-ac3f-b28c00ecc122",
    6: "https://unir.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=1aaf35fb-81b4-459d-8cae-b28c01258bfc",
    8: "https://unir.cloud.panopto.eu/Panopto/Pages/Embed.aspx?id=16d8605d-123d-44d7-a621-b28d00ef4054"
  }
};
const PETS = [
  { id: "miau", name: "Miau", price: 140, power: "coins", desc: "Encuentra monedas: +3 🪙 extra en cada reto." },
  { id: "gotita", name: "Gotita", price: 220, power: "veiled", desc: "Mira de reojo la buena respuesta (sin decirla) una vez por reto." },
  { id: "zorrito", name: "Zorrito", price: 300, power: "hint", desc: "Te da una pista del concepto clave antes de responder." },
  { id: "buho", name: "Búho", price: 360, power: "links", desc: "Te lleva al tema, al vídeo del campus y a la documentación." },
  { id: "bip", name: "Bip", price: 480, power: "remove", desc: "Tacha una opción incorrecta en cada reto." },
  { id: "chispa", name: "Chispa", price: 640, power: "heal", desc: "Recupera 1 ❤️ cada vez que superas un reto." }
];

// Casos prácticos (3 opciones razonadas, una es la mejor). En los mundos (NPC \u0022Caso práctico\u0022) y en la Sala del Desafío.
const CASOS = {
  1: [
    { q: "Vas a gamificar una unidad de Historia en 1.º de ESO con un alumno con hipoacusia leve. ¿Qué medida aplica mejor el DUA?", o: ["Todos los vídeos de la aventura llevan subtítulos y las pistas se dan también por escrito y con imágenes, para toda la clase.", "El alumno se sienta delante y el resto sigue igual.", "El alumno hace la versión en papel mientras los demás juegan."], ok: 0, fb: "Múltiples formas de representación desde el diseño, para todos. Sentarlo delante ayuda, pero no quita la barrera del audio." },
    { q: "En un ABP gamificado de 3.º de Primaria, una alumna con discapacidad motriz no puede manipular las piezas del reto. ¿Qué haces?", o: ["Le ofreces otra forma de acción y expresión (versión digital o dar instrucciones a su equipo) con el mismo objetivo.", "La eximes de ese reto y le das los puntos.", "Cambias el objetivo del reto solo para ella."], ok: 0, fb: "Se cambia la forma de participar, no el objetivo. Regalar los puntos no da evidencias de aprendizaje." },
    { q: "¿Qué idea define mejor la educación inclusiva según el tema?", o: ["El foco está en el entorno y la respuesta educativa, no en las limitaciones de la persona.", "Es la educación específica para el alumnado con NEE.", "Consiste en poner a todo el mundo en la misma aula sin cambiar nada."], ok: 0, fb: "La inclusión mira el entorno y la respuesta del centro. Estar en la misma aula sin ajustes es integración, no inclusión." },
    { q: "Del foro: ofreces retos multinivel (fácil, intermedio, difícil) para que cada alumno elija su nivel de desafío. ¿Qué principio del DUA aplicas sobre todo?", o: ["Implicación: ajustas el desafío para que cada uno se enganche sin aburrirse ni frustrarse.", "Representación: das la información de varias formas.", "Acción y expresión: cambias cómo entrega lo aprendido."], ok: 0, fb: "Mejor como opciones flexibles, sin asignar un nivel fijo a nadie. Acción y expresión sería dejar responder con audio, texto o imágenes." },
    { q: "Del foro: ¿cómo se relacionan ACNEAE, ACNEE y TEA?", o: ["ACNEAE es el paraguas; dentro están las NEE (ACNEE), y el TEA es una de las causas de NEE.", "Son tres nombres para lo mismo.", "El TEA forma parte de las altas capacidades, no de las NEE."], ok: 0, fb: "ACNEAE incluye NEE, retraso madurativo, TDAH, altas capacidades, incorporación tardía... El DUA es otra cosa: un marco de diseño para todo el alumnado." }
  ],
  2: [
    { q: "Un alumno con altas capacidades se aburre en tu gamificación de Lengua. ¿Qué adaptación es mejor?", o: ["Misiones de enriquecimiento con más profundidad, como crear un reto para la clase o investigar un tema de su interés.", "El doble de misiones iguales.", "Que corrija las misiones de sus compañeros todo el trimestre."], ok: 0, fb: "Profundidad y elección, no cantidad. Crear retos para otros añade reto cognitivo y social." },
    { q: "¿Cuál es un límite de la gamificación con altas capacidades?", o: ["Si es superficial (puntos y decoración en tareas simples), puede desmotivar y generar participación condicional.", "No sirve porque estos alumnos no juegan.", "Siempre los aísla del grupo."], ok: 0, fb: "La \u0022capa de pintura\u0022 y las recompensas externas son el gran riesgo. Bien diseñada, encaja muy bien con su perfil." },
    { q: "¿Qué inconveniente puede tener la aceleración si no se acompaña bien?", o: ["Aislamiento de su grupo de edad y presión académica excesiva.", "Que aprendan demasiado.", "Ninguno: siempre funciona."], ok: 0, fb: "Por eso se recomienda combinarla con enriquecimiento y apoyo emocional." }
  ],
  3: [
    { q: "En una gamificación de Inglés quieres que la evaluación formativa se vea. ¿Qué haces?", o: ["Una barra de progreso que se llena con cada misión y feedback que dice qué falta para el siguiente nivel.", "Una nota numérica cada viernes sin comentarios.", "Un examen al final de la aventura."], ok: 0, fb: "La barra de progreso con feedback es un recurso clásico de evaluación formativa gamificada." },
    { q: "¿Qué convierte un portafolio en herramienta de evaluación formativa?", o: ["Recoger evidencias con reflexión y revisarlo de forma periódica con acompañamiento docente.", "Que tenga muchas plantillas bonitas.", "Entregarlo una vez al final del curso."], ok: 0, fb: "Evidencias + reflexión + revisión periódica + acompañamiento en cada fase." },
    { q: "\u0022Coevaluación\u0022, según el tema, es...", o: ["Docente y alumnado definen juntos los criterios de evaluación.", "Solo la evaluación que hace el docente.", "Que las familias pongan la nota."], ok: 0, fb: "Ojo con los términos del tema: la evaluación entre iguales es la de compañeros; la coevaluación es docente y alumnado juntos." },
    { q: "Del foro: \u0022tipos de evaluación\u0022. ¿Qué pareja está bien clasificada?", o: ["Por el momento: inicial, procesual (formativa) y final. Por el agente: autoevaluación, entre iguales, heteroevaluación y coevaluación.", "Por el momento: autoevaluación y heteroevaluación.", "Por el agente: inicial y final."], ok: 0, fb: "Momento = cuándo evalúo. Agente = quién evalúa. En el examen, nombra el tipo y di para qué lo usas en el caso." }
  ],
  4: [
    { q: "Quieres comprobar rápido si cada alumno ha cumplido los pasos de un experimento. ¿Qué instrumento usas?", o: ["Una lista de cotejo con los pasos (sí o no).", "Una rúbrica holística.", "Un portafolio de todo el curso."], ok: 0, fb: "Lista de cotejo: rápida, objetiva y perfecta para comprobar si algo se hace o no." },
    { q: "¿Cuándo es mejor compartir la rúbrica con el alumnado?", o: ["Al inicio, para que sepan qué se espera y puedan autorregularse.", "Solo al final, junto con la nota.", "Nunca, para que no copien criterios."], ok: 0, fb: "Propósito formativo: la rúbrica orienta antes, no solo califica después." },
    { q: "En la técnica \u0022yo-tú-nosotros\u0022, ¿qué evalúa cada estudiante?", o: ["Su aportación, la de un compañero y la del grupo.", "Solo la nota del grupo.", "Lo que ha hecho el docente."], ok: 0, fb: "Une autoevaluación, evaluación entre iguales y reflexión sobre el equipo." }
  ],
  5: [
    { q: "Tu aula no tiene dispositivos para el alumnado y quieres datos de cada uno en tiempo real. ¿Qué herramienta eliges?", o: ["Plickers.", "Kahoot con móviles.", "Un Genially individual."], ok: 0, fb: "Plickers: tarjetas de papel que escanea el docente con su móvil." },
    { q: "¿Qué pauta mejora más la accesibilidad de un recurso digital?", o: ["Subtítulos, texto alternativo en imágenes y buen contraste.", "Muchas animaciones.", "Fuentes decorativas muy pequeñas."], ok: 0, fb: "Accesibilidad digital: alternativas en la visualización, contraste y estructura clara." },
    { q: "¿Qué prompt dará un resultado más útil?", o: ["\u0022Actúa como profe de 2.º de Primaria. Crea 5 preguntas sobre los animales vertebrados para un grupo con dos alumnos con dislexia: frases cortas y con imagen.\u0022", "\u0022Hazme preguntas de animales.\u0022", "\u0022Escribe todo lo que sepas sobre animales.\u0022"], ok: 0, fb: "Rol, objetivo, para quién, contexto y límites." },
    { q: "Del foro: tu mapa de progresión en Genially no guarda lo que ha hecho cada estudiante al volver a abrirlo. ¿Qué haces?", o: ["Registras el progreso fuera (formulario, hoja o la plataforma de aula) y el mapa solo lo muestra.", "Le pides al alumnado que no cierre nunca la pestaña.", "Quitas el mapa de progresión porque no sirve."], ok: 0, fb: "Genially no guarda el progreso individual. La evaluación necesita un registro de evidencias aparte." }
  ],
  6: [
    { q: "Estás empezando el Gamification Model Canvas de tu proyecto. ¿Qué defines antes que los componentes?", o: ["Los jugadores (quién es tu alumnado) y los comportamientos que quieres fomentar.", "El diseño de las insignias.", "El precio de los premios."], ok: 0, fb: "Primero a quién y para qué. Los componentes vienen después y al servicio de eso." },
    { q: "En tu gamificación, quien no entrega pierde temporalmente un poder, pero puede recuperarlo. ¿Qué mecánica es?", o: ["Retracción.", "Ranking.", "Narrativa."], ok: 0, fb: "Retroceso controlado y recuperable que fomenta la responsabilidad." },
    { q: "¿Qué caracteriza un buen sistema de puntos?", o: ["Lo importante es cómo se obtienen y gestionan, ligados a conductas y aprendizajes concretos.", "Que se den muchos puntos para que todo el mundo esté contento.", "Que solo los gane el mejor de la clase."], ok: 0, fb: "Los puntos no motivan por sí solos: valen por lo que reconocen." },
    { q: "Del foro: gamificación, ludificación, ABJ y serious games. ¿Qué afirmación es correcta?", o: ["Gamificar (o ludificar) es usar elementos del juego en un contexto no lúdico; el ABJ aprende con juegos ya hechos; un serious game es un juego creado con un fin formativo.", "Son lo mismo con nombres distintos.", "El ABJ es poner puntos e insignias a las tareas de clase."], ok: 0, fb: "Ludificación es la traducción de gamificación. Puntos e insignias en tareas de clase = gamificación, no ABJ." }
  ],
  7: [
    { q: "El pase de salida muestra que el 60 % confunde dos conceptos. ¿Qué decides?", o: ["Empezar la siguiente sesión con una actividad específica sobre esa confusión.", "Seguir con el temario.", "Poner un examen sorpresa."], ok: 0, fb: "Los datos solo valen si se convierten en decisiones." },
    { q: "Quieres conocer las ideas previas del grupo de forma que todos participen. ¿Qué usas?", o: ["Un Q-SORT o un verdadero/falso argumentado.", "Un examen final del tema.", "Una rúbrica de exposición."], ok: 0, fb: "Técnicas de diagnóstico con sentido: hacen pensar y abren diálogo." },
    { q: "¿Qué debe incluir el apartado \u0022límites\u0022 de un agente de IA de evaluación?", o: ["No inventar evidencias ni poner nota si no se pide.", "Que responda siempre en inglés.", "Que corrija sin rúbrica."], ok: 0, fb: "Función, tarea, contexto, criterios, formato y límites. Y la decisión final, docente." }
  ],
  8: [
    { q: "¿Qué tenían en común los casos de éxito del tema?", o: ["La evaluación integrada en la narrativa y el feedback inmediato.", "Usaban todos la misma herramienta.", "Eran todos de universidad."], ok: 0, fb: "Narrativa, logros que desbloquean la historia y feedback inmediato." },
    { q: "Vas a diseñar tu primera evaluación gamificada. ¿Cuál es el primer elemento clave?", o: ["Conocer a fondo al alumnado.", "Elegir las insignias.", "Comprar una plataforma de pago."], ok: 0, fb: "Entender al usuario para diseñar a medida (Arnedo, 2023)." },
    { q: "¿Cómo se evalúa mejor una gamificación en Infantil?", o: ["Observando el proceso, la participación y la expresión.", "Con un test escrito.", "Con un ranking semanal."], ok: 0, fb: "Evaluación adecuada a la etapa: observar y ajustar." }
  ]
};
