const preguntas = [
  {texto:"¿Qué es un neurotransmisor?", opciones:["Un mensajero químico entre neuronas","Un tipo de hueso","Una célula de la piel"], correcta:0, explicacion:"Los neurotransmisores son sustancias químicas que permiten transmitir señales entre neuronas."},
  {texto:"¿Qué estructura participa en la comunicación entre neuronas?", opciones:["La sinapsis","La uña","El esmalte dental"], correcta:0, explicacion:"La sinapsis es la zona de comunicación funcional entre una neurona y otra célula."},
  {texto:"¿Todas las sustancias psicoactivas actúan de la misma manera?", opciones:["Sí, todas tienen el mismo mecanismo","No, sus mecanismos pueden ser diferentes","Solo depende de su nombre"], correcta:1, explicacion:"Cada sustancia tiene propiedades y mecanismos propios; por eso no se deben generalizar sus efectos."},
  {texto:"¿Qué demuestra que una publicación es confiable?", opciones:["Que tenga muchas visitas","Que use frases llamativas","Que presente fuentes verificables y evidencia"], correcta:2, explicacion:"La popularidad no prueba que algo sea cierto. Es importante revisar las fuentes y la evidencia."},
  {texto:"¿Qué es recomendable hacer ante una duda sobre salud?", opciones:["Consultar fuentes oficiales y un profesional","Seguir cualquier consejo viral","Probar para comprobarlo"], correcta:0, explicacion:"Las fuentes oficiales y los profesionales de salud ofrecen orientación más segura y basada en evidencia."}
];

let indice = 0;
let puntos = 0;
let respondida = false;

const preguntaElemento = document.getElementById("pregunta");
const opcionesElemento = document.getElementById("opciones");
const retroElemento = document.getElementById("retroalimentacion");
const siguienteBoton = document.getElementById("siguiente");
const reiniciarBoton = document.getElementById("reiniciar");

function mostrarPregunta() {
  const actual = preguntas[indice];
  respondida = false;
  preguntaElemento.textContent = actual.texto;
  document.getElementById("numeroPregunta").textContent = `Pregunta ${indice + 1} de ${preguntas.length}`;
  document.getElementById("barraProgreso").style.width = `${(indice / preguntas.length) * 100}%`;
  document.getElementById("marcador").textContent = `Puntuación: ${puntos}`;
  retroElemento.textContent = "";
  retroElemento.className = "retroalimentacion";
  siguienteBoton.hidden = true;
  reiniciarBoton.hidden = true;
  opcionesElemento.innerHTML = "";

  actual.opciones.forEach((opcion, numero) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = opcion;
    boton.addEventListener("click", () => comprobarRespuesta(numero));
    opcionesElemento.appendChild(boton);
  });
}

function comprobarRespuesta(seleccion) {
  if (respondida) return;
  respondida = true;
  const actual = preguntas[indice];
  const botones = opcionesElemento.querySelectorAll("button");
  botones.forEach((boton, numero) => {
    boton.disabled = true;
    if (numero === actual.correcta) boton.style.borderColor = "#66e3ad";
    if (numero === seleccion && seleccion !== actual.correcta) boton.style.borderColor = "#ff8294";
  });

  if (seleccion === actual.correcta) {
    puntos++;
    retroElemento.textContent = `¡Correcto! ${actual.explicacion}`;
    retroElemento.className = "retroalimentacion visible correcto";
  } else {
    retroElemento.textContent = `Todavía puedes aprender. ${actual.explicacion}`;
    retroElemento.className = "retroalimentacion visible incorrecto";
  }
  document.getElementById("marcador").textContent = `Puntuación: ${puntos}`;
  document.getElementById("barraProgreso").style.width = `${((indice + 1) / preguntas.length) * 100}%`;
  if (indice < preguntas.length - 1) siguienteBoton.hidden = false;
  else {
    retroElemento.textContent += ` Resultado final: ${puntos} de ${preguntas.length} respuestas correctas.`;
    reiniciarBoton.hidden = false;
  }
}

function avanzarPregunta() {
  indice++;
  mostrarPregunta();
}

function reiniciarJuego() {
  indice = 0;
  puntos = 0;
  mostrarPregunta();
}

siguienteBoton.addEventListener("click", avanzarPregunta);
reiniciarBoton.addEventListener("click", reiniciarJuego);
mostrarPregunta();

document.querySelectorAll(".boton-revelar").forEach((boton) => {
  boton.addEventListener("click", () => {
    const respuesta = boton.parentElement.querySelector(".respuesta");
    const mostrar = respuesta.hidden;
    respuesta.hidden = !mostrar;
    boton.textContent = mostrar ? "Ocultar" : "Comprobar";
    boton.setAttribute("aria-expanded", String(mostrar));
  });
});

const temas = [
  "¿Qué es una sinapsis?",
  "¿Cómo verificarías una noticia?",
  "¿Qué hacen los neurotransmisores?",
  "¿Por qué no debemos generalizar?",
  "¿Qué fuente consultarías?"
];
document.getElementById("girar").addEventListener("click", () => {
  const boton = document.getElementById("girar");
  boton.disabled = true;
  document.getElementById("temaRuleta").textContent = "…";
  document.getElementById("resultadoRuleta").textContent = "La ruleta está girando.";
  setTimeout(() => {
    const tema = temas[Math.floor(Math.random() * temas.length)];
    document.getElementById("temaRuleta").textContent = "¡Listo!";
    document.getElementById("resultadoRuleta").textContent = tema;
    boton.disabled = false;
  }, 900);
});

document.querySelectorAll(".opcion-detective").forEach((boton, indiceOpcion) => {
  boton.addEventListener("click", () => {
    const resultado = document.getElementById("respuestaDetective");
    resultado.className = "retroalimentacion visible " + (indiceOpcion === 1 ? "correcto" : "incorrecto");
    resultado.textContent = indiceOpcion === 1
      ? "¡Muy bien! Contrastar con fuentes originales y organismos científicos es una buena práctica de verificación."
      : "No es suficiente. Las visitas y los comentarios no demuestran que una afirmación sea cierta. Busca fuentes verificables.";
  });
});

const menuMovil = document.getElementById("menuMovil");
const enlaces = document.getElementById("enlaces");
menuMovil.addEventListener("click", () => {
  const abierto = enlaces.classList.toggle("abierto");
  menuMovil.setAttribute("aria-expanded", String(abierto));
});
enlaces.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    enlaces.classList.remove("abierto");
    menuMovil.setAttribute("aria-expanded", "false");
  });
});
// === JUEGO DEL CARRITO CON DOS PUERTAS ===
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("canvasCarrito");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const overlay = document.getElementById("overlay-carrito");
  const tituloOverlay = document.getElementById("titulo-overlay");
  const textoOverlay = document.getElementById("texto-overlay");
  const btnIniciar = document.getElementById("btn-iniciar-carrito");
  const preguntaEl = document.getElementById("carrito-pregunta");
  const puntosEl = document.getElementById("carrito-puntos");
  const vidasEl = document.getElementById("carrito-vidas");
  const progresoEl = document.getElementById("carrito-progreso");

  const preguntasCarrito = [
    {
      pregunta: "¿Qué mensajeros químicos usan las neuronas para comunicarse?",
      izq: "Neurotransmisores",
      der: "Glóbulos rojos",
      correcta: "izq",
      dato: "Las neuronas liberan neurotransmisores en la sinapsis."
    },
    {
      pregunta: "Si una sustancia es de origen natural, ¿significa que es 100% segura?",
      izq: "Sí, no tiene riesgos",
      der: "No, también conlleva riesgos",
      correcta: "der",
      dato: "Natural no equivale a inofensivo; muchas toxinas son naturales."
    },
    {
      pregunta: "¿Qué debes hacer ante un video viral que promete efectos milagrosos?",
      izq: "Verificar en fuentes científicas",
      der: "Creerlo si tiene muchos likes",
      correcta: "izq",
      dato: "La popularidad en redes no garantiza validez científica."
    },
    {
      pregunta: "¿Qué sistema del cuerpo alteran principalmente las sustancias psicoactivas?",
      izq: "Sistema digestivo",
      der: "Sistema nervioso central",
      correcta: "der",
      dato: "Actúan sobre el cerebro y el sistema nervioso central."
    },
    {
      pregunta: "¿Todas las sustancias psicoactivas producen el mismo efecto en todos?",
      izq: "No, varía según la persona",
      der: "Sí, el efecto es idéntico",
      correcta: "izq",
      dato: "Influyen factores biológicos, dosis y contexto."
    },
    {
      pregunta: "¿Cuál es una fuente confiable para consultar sobre salud y prevención?",
      izq: "Cadenas anónimas de chat",
      der: "Organismos como la OMS o NIDA",
      correcta: "der",
      dato: "La OMS y el NIDA publican evidencia científica revisada."
    }
  ];

  let indice = 0;
  let puntos = 0;
  let vidas = 3;
  let carril = 0; // 0 = izquierda, 1 = derecha
  let carX = 260;
  let puertaY = -120;
  let velocidad = 2.6;
  let jugando = false;
  let offsetLinea = 0;
  let mensajeFeedback = "";
  let colorFeedback = "#00f0ff";
  let timerFeedback = 0;

  function actualizarHUD() {
    puntosEl.textContent = puntos;
    vidasEl.textContent = "❤️".repeat(Math.max(0, vidas));
    progresoEl.textContent = `${Math.min(indice + 1, preguntasCarrito.length)}/${preguntasCarrito.length}`;
  }

  function iniciarJuego() {
    indice = 0;
    puntos = 0;
    vidas = 3;
    carril = 0;
    carX = 260;
    puertaY = -120;
    velocidad = 2.6;
    jugando = true;
    mensajeFeedback = "";
    overlay.style.display = "none";
    preguntaEl.textContent = preguntasCarrito[0].pregunta;
    actualizarHUD();
    requestAnimationFrame(bucleJuego);
  }

  function moverCarril(nuevoCarril) {
    if (!jugando) return;
    carril = nuevoCarril;
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") moverCarril(0);
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") moverCarril(1);
  });

  document.getElementById("btn-izq").addEventListener("click", () => moverCarril(0));
  document.getElementById("btn-der").addEventListener("click", () => moverCarril(1));
  btnIniciar.addEventListener("click", iniciarJuego);

  function dibujarCarretera() {
    // Fondo oscuro espacial
    ctx.fillStyle = "#070b19";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Pista en perspectiva
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.moveTo(220, 0);
    ctx.lineTo(580, 0);
    ctx.lineTo(740, canvas.height);
    ctx.lineTo(60, canvas.height);
    ctx.closePath();
    ctx.fill();

    // Bordes neón
    ctx.strokeStyle = "#00f0ff";
    ctx.lineWidth = 4;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#00f0ff";
    ctx.beginPath();
    ctx.moveTo(220, 0);
    ctx.lineTo(60, canvas.height);
    ctx.moveTo(580, 0);
    ctx.lineTo(740, canvas.height);
    ctx.stroke();

    // Línea divisoria animada
    ctx.strokeStyle = "#8b5cf6";
    ctx.shadowColor = "#8b5cf6";
    ctx.setLineDash([30, 25]);
    ctx.lineDashOffset = -offsetLinea;
    ctx.beginPath();
    ctx.moveTo(400, 0);
    ctx.lineTo(400, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.shadowBlur = 0;
  }

  function dibujarPuertas(q) {
    const progreso = Math.max(0, Math.min(1, (puertaY + 120) / 480));
    const escala = 0.55 + progreso * 0.45;
    const ancho = 260 * escala;
    const alto = 75 * escala;

    const xIzq = 400 - (140 * escala) - ancho / 2;
    const xDer = 400 + (140 * escala) - ancho / 2;

    // Puerta Izquierda
    dibujarPortal(xIzq, puertaY, ancho, alto, q.izq, "#00f0ff");
    // Puerta Derecha
    dibujarPortal(xDer, puertaY, ancho, alto, q.der, "#c084fc");
  }

  function dibujarPortal(x, y, w, h, texto, color) {
    ctx.save();
    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.shadowBlur = 15;
    ctx.shadowColor = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffffff";
    ctx.font = `bold ${Math.max(11, Math.floor(w / 17))}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(texto, x + w / 2, y + h / 2, w - 16);
    ctx.restore();
  }

  function dibujarAuto(x, y) {
    ctx.save();
    // Estela de turbo
    ctx.fillStyle = "rgba(0, 240, 255, 0.3)";
    ctx.beginPath();
    ctx.moveTo(x - 18, y + 65);
    ctx.lineTo(x + 18, y + 65);
    ctx.lineTo(x, y + 95 + Math.random() * 15);
    ctx.closePath();
    ctx.fill();

    // Carrocería deportiva neón
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#00f0ff";
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#00f0ff";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x - 28, y, 56, 70, 14);
    ctx.fill();
    ctx.stroke();

    // Parabrisas brillante
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.roundRect(x - 20, y + 16, 40, 22, 6);
    ctx.fill();

    // Luces delanteras
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x - 22, y + 2, 10, 5);
    ctx.fillRect(x + 12, y + 2, 10, 5);
    ctx.restore();
  }

  function verificarColision() {
    const q = preguntasCarrito[indice];
    const eleccion = carril === 0 ? "izq" : "der";
    if (eleccion === q.correcta) {
      puntos += 100;
      velocidad += 0.12;
      mensajeFeedback = "¡Correcto! " + q.dato;
      colorFeedback = "#22c55e";
    } else {
      vidas--;
      mensajeFeedback = "Incorrecto: " + q.dato;
      colorFeedback = "#ef4444";
    }
    timerFeedback = 110;
    indice++;
    actualizarHUD();

    if (vidas <= 0 || indice >= preguntasCarrito.length) {
      jugando = false;
      overlay.style.display = "flex";
      tituloOverlay.textContent = vidas > 0 ? "¡Carrera Completada!" : "¡Fin del recorrido!";
      textoOverlay.textContent = `Obtuviste ${puntos} puntos. ${vidas > 0 ? "¡Excelente trabajo demostrando lo aprendido!" : "Inténtalo de nuevo para superar el reto."}`;
      btnIniciar.textContent = "Jugar de nuevo";
    } else {
      puertaY = -380;
      preguntaEl.textContent = preguntasCarrito[indice].pregunta;
    }
  }

  function bucleJuego() {
    if (!jugando) return;

    offsetLinea = (offsetLinea + velocidad * 2) % 55;
    puertaY += velocidad;

    const destinoX = carril === 0 ? 250 : 550;
    carX += (destinoX - carX) * 0.18;

    dibujarCarretera();
    dibujarPuertas(preguntasCarrito[indice]);
    dibujarAuto(carX, 340);

    if (timerFeedback > 0) {
      ctx.fillStyle = colorFeedback;
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(mensajeFeedback, 400, 35);
      timerFeedback--;
    }

    if (puertaY >= 325) {
      verificarColision();
    }

    if (jugando) requestAnimationFrame(bucleJuego);
  }

  dibujarCarretera();
  dibujarAuto(250, 340);
});
