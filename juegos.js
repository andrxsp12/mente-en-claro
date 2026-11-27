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
// === JUEGO DEL CARRITO (VERSIÓN BLINDADA) ===
(function iniciarJuegoCarrito() {
  const canvas = document.getElementById("canvasCarrito");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const overlay = document.getElementById("overlay-carrito");
  const tituloOverlay = overlay ? overlay.querySelector("h3") : null;
  const textoOverlay = overlay ? overlay.querySelector("p") : null;
  const btnIniciar = document.getElementById("btn-iniciar-carrito");
  const preguntaEl = document.querySelector(".caja-pregunta-carrito");
  const puntosEl = document.getElementById("carrito-puntos");
  const vidasEl = document.getElementById("carrito-vidas");
  const nivelEl = document.getElementById("carrito-nivel") || document.getElementById("carrito-progreso");

  const bancoCarrito = [
    { q: "¿Qué parte del cerebro adolescente aún está en desarrollo?", izq: "Corteza prefrontal", der: "El cerebelo", ok: "izq" },
    { q: "¿Cómo actúan la mayoría de las drogas en el cerebro?", izq: "Mejoran la memoria", der: "Alteran la dopamina", ok: "der" },
    { q: "Un producto que dice «100% natural»...", izq: "Puede ser muy tóxico", der: "Nunca hace daño", ok: "izq" },
    { q: "¿Qué aumenta el riesgo al mezclar distintas sustancias?", izq: "Se anulan entre sí", der: "Potencia daños graves", ok: "der" },
    { q: "El consumo en la adolescencia afecta principalmente...", izq: "Atención y control", der: "Solo el sentido del oído", ok: "izq" },
    { q: "¿Cuál es una fuente confiable sobre salud y prevención?", izq: "Rumores en redes", der: "OMS, NIDA o médicos", ok: "der" }
  ];

  let jugando = false, puntos = 0, vidas = 3, idx = 0, carril = 0, autoX = 270, portonY = -90, vel = 3.2, lineaOffset = 0;

  function actualizarHUD() {
    if (puntosEl) puntosEl.textContent = puntos;
    if (vidasEl) vidasEl.textContent = "❤️".repeat(Math.max(0, vidas)) || "💔";
    if (nivelEl) nivelEl.textContent = `${Math.min(idx + 1, bancoCarrito.length)}/${bancoCarrito.length}`;
  }

  function cargarPregunta() {
    if (idx >= bancoCarrito.length) {
      jugando = false;
      if (overlay) overlay.style.display = "flex";
      if (tituloOverlay) tituloOverlay.textContent = "¡Meta Alcanzada!";
      if (textoOverlay) textoOverlay.textContent = `Completaste el circuito con ${puntos} puntos.`;
      if (btnIniciar) btnIniciar.textContent = "Jugar de Nuevo";
      return;
    }
    if (preguntaEl) preguntaEl.textContent = bancoCarrito[idx].q;
    portonY = -90;
    actualizarHUD();
  }

  function dibujarCarretera() {
    ctx.fillStyle = "#070b19"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#111827"; ctx.fillRect(140, 0, 520, canvas.height);
    ctx.strokeStyle = "#00f0ff"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(140, 0); ctx.lineTo(140, canvas.height); ctx.moveTo(660, 0); ctx.lineTo(660, canvas.height); ctx.stroke();
    ctx.strokeStyle = "rgba(139, 92, 246, 0.65)"; ctx.lineWidth = 4;
    ctx.setLineDash([28, 22]); ctx.lineDashOffset = -lineaOffset;
    ctx.beginPath(); ctx.moveTo(400, 0); ctx.lineTo(400, canvas.height); ctx.stroke();
    ctx.setLineDash([]);
  }

  function dibujarAuto(x, y) {
    ctx.save(); ctx.shadowBlur = 16; ctx.shadowColor = "#00f0ff"; ctx.fillStyle = "#00f0ff";
    ctx.beginPath(); ctx.roundRect(x - 26, y - 42, 52, 84, 12); ctx.fill();
    ctx.shadowBlur = 0; ctx.fillStyle = "#0f172a";
    ctx.beginPath(); ctx.roundRect(x - 19, y - 22, 38, 22, 6); ctx.fill();
    ctx.fillStyle = "#fef08a"; ctx.fillRect(x - 20, y - 44, 10, 4); ctx.fillRect(x + 10, y - 44, 10, 4);
    ctx.restore();
  }

  function dibujarPortones() {
    const p = bancoCarrito[idx];
    if (!p) return;
    const lados = [{ x: 155, texto: p.izq }, { x: 415, texto: p.der }];
    lados.forEach((lado) => {
      ctx.fillStyle = "rgba(30, 41, 59, 0.92)"; ctx.strokeStyle = "#8b5cf6"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(lado.x, portonY, 230, 62, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(lado.texto, lado.x + 115, portonY + 31, 210);
    });
  }

  function loop() {
    if (!jugando) return;
    lineaOffset = (lineaOffset + vel * 1.5) % 50;
    portonY += vel;
    const objetivoX = carril === 0 ? 270 : 530;
    autoX += (objetivoX - autoX) * 0.2;

    dibujarCarretera();
    dibujarPortones();
    dibujarAuto(autoX, 360);

    if (portonY >= 295) {
      const elegido = carril === 0 ? "izq" : "der";
      if (elegido === bancoCarrito[idx].ok) { puntos += 100; vel += 0.25; }
      else { vidas--; }
      idx++;
      if (vidas <= 0) {
        jugando = false; actualizarHUD();
        if (overlay) overlay.style.display = "flex";
        if (tituloOverlay) tituloOverlay.textContent = "Sin Vidas";
        if (textoOverlay) textoOverlay.textContent = `Obtuviste ${puntos} puntos. ¡Inténtalo de nuevo!`;
        if (btnIniciar) btnIniciar.textContent = "Reintentar";
        return;
      }
      cargarPregunta();
    }
    requestAnimationFrame(loop);
  }

  if (btnIniciar) {
    btnIniciar.onclick = () => {
      jugando = true; puntos = 0; vidas = 3; idx = 0; carril = 0; autoX = 270; vel = 3.2;
      if (overlay) overlay.style.display = "none";
      cargarPregunta();
      requestAnimationFrame(loop);
    };
  }

    document.addEventListener("keydown", (e) => {
    if (!jugando) return;
    const tecla = e.key.toLowerCase();
    if (e.key === "ArrowLeft" || tecla === "a") carril = 0;
    if (e.key === "ArrowRight" || tecla === "d") carril = 1;
  });

  const btnIzq = document.getElementById("btn-izq");
  const btnDer = document.getElementById("btn-der");
  if (btnIzq) btnIzq.onclick = () => { if (jugando) carril = 0; };
  if (btnDer) btnDer.onclick = () => { if (jugando) carril = 1; };

  dibujarCarretera();
  dibujarAuto(270, 360);
})();
