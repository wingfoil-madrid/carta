"use strict";

// ---------------------------------------------------------------------------
// Plantilla de la carta (RP-001). Es el texto de "Carta a firmar.pdf" sin
// nombre, DNI ni firma, con la errata "intalaciones" corregida.
// ---------------------------------------------------------------------------
const DESTINO = "valmayor.iniciativa@gmail.com";
const NOMBRE_ARCHIVO = "carta-valmayor.pdf";
const TEXTO_COMPARTIR =
  "Para: valmayor.iniciativa@gmail.com — Carta de apoyo a la reapertura de Valmayor";

const TEXTO = {
  inicio: "Yo D/Dña",
  medio: " con dni nº ",
  parrafo1:
    "APOYO la iniciativa de la reapertura de las instalaciones del embalse de Valmayor para la ",
  parrafo2:
    "navegación a vela y a remo desde las instalaciones existentes y actualmente sin uso.",
  pie: "Firma",
};
const HUECO_NOMBRE = 48; // guiones bajos del modelo para el nombre
const HUECO_DNI = 13; // guiones bajos del modelo para el DNI

// Posiciones medidas en el modelo (puntos, origen abajo a la izquierda).
const PDF = {
  x: 56.76,
  yLinea1: 746.4,
  yParrafo1: 718.8,
  yParrafo2: 705.0,
  yFirmaTexto: 663.6,
  tamTexto: 12,
  tamDatos: 11,
  firmaArriba: 657,
  firmaAnchoMax: 170,
  firmaAltoMax: 60,
};

const $ = (id) => document.getElementById(id);
const campoNombre = $("nombre");
const campoDni = $("dni");
const lienzo = $("firma");
const aviso = $("aviso");
const botonEnviar = $("enviar");
const botonCompartirOtraVez = $("compartir-otra-vez");

// ---------------------------------------------------------------------------
// Texto de la carta en pantalla (RF-001)
// ---------------------------------------------------------------------------
function mostrarTexto() {
  const caja = $("texto-carta");
  caja.replaceChildren();
  const lineas = [
    TEXTO.inicio + " _______________" + TEXTO.medio + "_______",
    TEXTO.parrafo1 + TEXTO.parrafo2,
    TEXTO.pie,
  ];
  for (const linea of lineas) {
    const p = document.createElement("p");
    p.textContent = linea;
    caja.append(p);
  }
}

// ---------------------------------------------------------------------------
// Firma con el dedo (RF-003)
// ---------------------------------------------------------------------------
const ctx = lienzo.getContext("2d");
let hayFirma = false;
let dibujando = false;
let ultimo = null;
let caja = null; // rectángulo que ocupan los trazos, para recortar la firma

function prepararLienzo() {
  const r = lienzo.getBoundingClientRect();
  const escala = window.devicePixelRatio || 1;
  lienzo.width = Math.round(r.width * escala);
  lienzo.height = Math.round(r.height * escala);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 2.5 * escala;
}

function punto(ev) {
  const r = lienzo.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) * lienzo.width) / r.width,
    y: ((ev.clientY - r.top) * lienzo.height) / r.height,
  };
}

function ampliarCaja(p) {
  const m = ctx.lineWidth;
  if (!caja) caja = { x1: p.x, y1: p.y, x2: p.x, y2: p.y };
  caja.x1 = Math.max(0, Math.min(caja.x1, p.x - m));
  caja.y1 = Math.max(0, Math.min(caja.y1, p.y - m));
  caja.x2 = Math.min(lienzo.width, Math.max(caja.x2, p.x + m));
  caja.y2 = Math.min(lienzo.height, Math.max(caja.y2, p.y + m));
}

lienzo.addEventListener("pointerdown", (ev) => {
  ev.preventDefault();
  lienzo.setPointerCapture(ev.pointerId);
  dibujando = true;
  ultimo = punto(ev);
  // Un toque sin mover también deja marca.
  ctx.beginPath();
  ctx.arc(ultimo.x, ultimo.y, ctx.lineWidth / 2, 0, Math.PI * 2);
  ctx.fillStyle = "#000";
  ctx.fill();
  ampliarCaja(ultimo);
  hayFirma = true;
  limpiarError("firma");
});

lienzo.addEventListener("pointermove", (ev) => {
  if (!dibujando) return;
  ev.preventDefault();
  const p = punto(ev);
  ctx.beginPath();
  ctx.moveTo(ultimo.x, ultimo.y);
  ctx.lineTo(p.x, p.y);
  ctx.stroke();
  ampliarCaja(p);
  ultimo = p;
});

for (const tipo of ["pointerup", "pointercancel", "lostpointercapture"]) {
  lienzo.addEventListener(tipo, () => {
    dibujando = false;
    ultimo = null;
  });
}

function borrarFirma() {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  hayFirma = false;
  caja = null;
}

$("borrar-firma").addEventListener("click", borrarFirma);

// ---------------------------------------------------------------------------
// Comprobar que no falta nada (RF-004)
// ---------------------------------------------------------------------------
const MENSAJES = {
  nombre: "Escribe tu nombre y apellidos",
  dni: "Escribe tu DNI",
  firma: "Falta tu firma",
};
const ELEMENTOS = { nombre: campoNombre, dni: campoDni, firma: lienzo };

function ponerError(clave) {
  $("error-" + clave).textContent = MENSAJES[clave];
  ELEMENTOS[clave].setAttribute("aria-invalid", "true");
}

function limpiarError(clave) {
  $("error-" + clave).textContent = "";
  ELEMENTOS[clave].removeAttribute("aria-invalid");
}

function validar() {
  const faltan = [];
  if (!campoNombre.value.trim()) faltan.push("nombre");
  if (!campoDni.value.trim()) faltan.push("dni");
  if (!hayFirma) faltan.push("firma");
  for (const clave of Object.keys(MENSAJES)) {
    if (faltan.includes(clave)) ponerError(clave);
    else limpiarError(clave);
  }
  if (faltan.length) {
    const primero = ELEMENTOS[faltan[0]];
    if (primero === lienzo) primero.scrollIntoView({ block: "center", behavior: "smooth" });
    else primero.focus();
  }
  return faltan.length === 0;
}

campoNombre.addEventListener("input", () => limpiarError("nombre"));
campoDni.addEventListener("input", () => limpiarError("dni"));

// ---------------------------------------------------------------------------
// Crear el PDF (RF-005)
// ---------------------------------------------------------------------------

// Cambia por "?" las letras que la fuente no puede escribir.
function aptoParaFuente(texto, fuente) {
  let salida = "";
  for (const c of texto) {
    try {
      fuente.encodeText(c);
      salida += c;
    } catch {
      salida += "?";
    }
  }
  return salida;
}

// Reduce la letra lo justo para que el texto quepa siempre en el ancho dado.
function tamanoQueCabe(texto, fuente, ancho) {
  const anchoNormal = fuente.widthOfTextAtSize(texto, PDF.tamDatos);
  if (anchoNormal <= ancho) return PDF.tamDatos;
  return (PDF.tamDatos * ancho) / anchoNormal;
}

// Devuelve la firma recortada a sus trazos, como PNG.
function firmaRecortada() {
  const ancho = Math.max(1, Math.ceil(caja.x2 - caja.x1));
  const alto = Math.max(1, Math.ceil(caja.y2 - caja.y1));
  const tmp = document.createElement("canvas");
  tmp.width = ancho;
  tmp.height = alto;
  tmp.getContext("2d").drawImage(lienzo, caja.x1, caja.y1, ancho, alto, 0, 0, ancho, alto);
  return tmp.toDataURL("image/png");
}

async function crearPdf(nombre, dni) {
  const { PDFDocument, StandardFonts, rgb } = PDFLib;
  const doc = await PDFDocument.create();
  doc.setTitle("Carta de apoyo a la reapertura de Valmayor");
  const pagina = doc.addPage([595.32, 841.92]); // A4, como el modelo
  const times = await doc.embedFont(StandardFonts.TimesRoman);
  const helvetica = await doc.embedFont(StandardFonts.Helvetica);
  const negro = rgb(0, 0, 0);
  const T = PDF.tamTexto;

  const huecoNombre = "_".repeat(HUECO_NOMBRE);
  const huecoDni = "_".repeat(HUECO_DNI);
  const linea1 = TEXTO.inicio + huecoNombre + TEXTO.medio + huecoDni;
  pagina.drawText(linea1, { x: PDF.x, y: PDF.yLinea1, size: T, font: times, color: negro });
  pagina.drawText(TEXTO.parrafo1.trimEnd(), { x: PDF.x, y: PDF.yParrafo1, size: T, font: times, color: negro });
  pagina.drawText(TEXTO.parrafo2, { x: PDF.x, y: PDF.yParrafo2, size: T, font: times, color: negro });
  pagina.drawText(TEXTO.pie, { x: PDF.x, y: PDF.yFirmaTexto, size: T, font: times, color: negro });

  // Nombre sobre su hueco
  const xNombre = PDF.x + times.widthOfTextAtSize(TEXTO.inicio, T) + 2;
  const anchoNombre = times.widthOfTextAtSize(huecoNombre, T) - 4;
  const textoNombre = aptoParaFuente(nombre, helvetica);
  pagina.drawText(textoNombre, {
    x: xNombre,
    y: PDF.yLinea1 + 0.5,
    size: tamanoQueCabe(textoNombre, helvetica, anchoNombre),
    font: helvetica,
    color: negro,
  });

  // DNI sobre su hueco
  const xDni =
    PDF.x + times.widthOfTextAtSize(TEXTO.inicio + huecoNombre + TEXTO.medio, T) + 2;
  const anchoDni = times.widthOfTextAtSize(huecoDni, T) - 4;
  const textoDni = aptoParaFuente(dni, helvetica);
  pagina.drawText(textoDni, {
    x: xDni,
    y: PDF.yLinea1 + 0.5,
    size: tamanoQueCabe(textoDni, helvetica, anchoDni),
    font: helvetica,
    color: negro,
  });

  // Firma bajo "Firma", manteniendo la proporción
  const imagen = await doc.embedPng(firmaRecortada());
  const escala = Math.min(PDF.firmaAnchoMax / imagen.width, PDF.firmaAltoMax / imagen.height);
  const w = imagen.width * escala;
  const h = imagen.height * escala;
  pagina.drawImage(imagen, { x: PDF.x, y: PDF.firmaArriba - h, width: w, height: h });

  return doc.save();
}

// ---------------------------------------------------------------------------
// Enviar: copiar dirección y abrir Compartir (RF-006)
// ---------------------------------------------------------------------------
let archivoPendiente = null;

async function copiarDireccion() {
  try {
    await navigator.clipboard.writeText(DESTINO);
    return true;
  } catch {
    return false;
  }
}

function descargar(archivo) {
  const url = URL.createObjectURL(archivo);
  const a = document.createElement("a");
  a.href = url;
  a.download = NOMBRE_ARCHIVO;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

// Devuelve "ok", "cancelado", "bloqueado" o "no-soportado".
async function compartir(archivo) {
  if (!(navigator.canShare && navigator.canShare({ files: [archivo] }))) {
    return "no-soportado";
  }
  try {
    await navigator.share({ files: [archivo], text: TEXTO_COMPARTIR });
    return "ok";
  } catch (err) {
    if (err && err.name === "AbortError") return "cancelado";
    if (err && err.name === "NotAllowedError") return "bloqueado";
    throw err;
  }
}

async function enviar() {
  aviso.textContent = "";
  botonCompartirOtraVez.hidden = true;
  if (!validar()) return;

  botonEnviar.disabled = true;
  try {
    // La copia se lanza ya, mientras se crea el PDF, para no perder el
    // permiso que da el toque en el botón.
    const copia = copiarDireccion();
    const bytes = await crearPdf(campoNombre.value.trim(), campoDni.value.trim());
    const archivo = new File([bytes], NOMBRE_ARCHIVO, { type: "application/pdf" });
    const copiada = await copia;

    aviso.textContent = copiada
      ? "Dirección copiada: pégala en 'Para' de tu correo"
      : "Escribe esta dirección en 'Para' de tu correo: " + DESTINO;

    const resultado = await compartir(archivo);
    if (resultado === "no-soportado") {
      descargar(archivo);
      aviso.textContent = "Adjunta el PDF descargado a un correo para " + DESTINO;
    } else if (resultado === "bloqueado") {
      // Algunos móviles piden un toque nuevo para abrir Compartir.
      archivoPendiente = archivo;
      botonCompartirOtraVez.hidden = false;
    }
  } catch (err) {
    console.error(err);
    aviso.textContent = "No se ha podido crear la carta. Vuelve a pulsar Enviar.";
  } finally {
    botonEnviar.disabled = false;
  }
}

botonEnviar.addEventListener("click", enviar);

botonCompartirOtraVez.addEventListener("click", async () => {
  if (!archivoPendiente) return;
  try {
    const resultado = await compartir(archivoPendiente);
    if (resultado === "ok") botonCompartirOtraVez.hidden = true;
    if (resultado === "no-soportado" || resultado === "bloqueado") {
      descargar(archivoPendiente);
      aviso.textContent = "Adjunta el PDF descargado a un correo para " + DESTINO;
      botonCompartirOtraVez.hidden = true;
    }
  } catch (err) {
    console.error(err);
  }
});

// ---------------------------------------------------------------------------
// Empezar siempre vacía (RF-008): sin guardar nada en el navegador.
// ---------------------------------------------------------------------------
function vaciar() {
  campoNombre.value = "";
  campoDni.value = "";
  for (const clave of Object.keys(MENSAJES)) limpiarError(clave);
  aviso.textContent = "";
  botonCompartirOtraVez.hidden = true;
  archivoPendiente = null;
  prepararLienzo();
  borrarFirma();
}

mostrarTexto();
window.addEventListener("pageshow", vaciar);
