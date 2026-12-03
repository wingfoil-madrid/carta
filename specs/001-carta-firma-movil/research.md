# Investigación (Fase 0): Carta v0

## 1. Cómo llega el PDF al correo

- **Decisión**: al pulsar Enviar, copiar `valmayor.iniciativa@gmail.com` al portapapeles y abrir
  el menú Compartir del sistema con el PDF como archivo. La persona elige su app de correo y
  pega la dirección en "Para".
- **Motivo**: un enlace `mailto:` rellena destinatario y asunto pero no puede adjuntar archivos
  en Gmail ni en el Correo de iPhone; el menú Compartir sí adjunta el archivo pero no puede
  fijar el destinatario. Elegido por el responsable el 2026-12-03.
- **Alternativas descartadas**: envío automático con un servicio de correo (necesita servidor y
  claves; contradice la elección del firmante como remitente); descargar el PDF y abrir
  `mailto:` para adjuntarlo a mano (el paso de adjuntar es el que más gente fallaría).
- **Texto compartido**: junto al PDF se comparte el texto "Para: valmayor.iniciativa@gmail.com
  — Carta de apoyo a la reapertura de Valmayor", para que la dirección también esté a la vista.

## 2. Si el móvil no permite compartir archivos

- **Decisión**: si el navegador no puede compartir archivos, se descarga el PDF y se muestra en
  pantalla "Adjunta el PDF descargado a un correo para valmayor.iniciativa@gmail.com".
- **Motivo**: es el caso límite de la spec; resolverlo con una descarga es lo más simple.
- **Alternativas descartadas**: bloquear el envío (la persona se quedaría sin poder firmar).

## 3. Cómo se crea el PDF

- **Decisión**: crear el PDF en el propio navegador con pdf-lib, dibujando el texto fijo de la
  carta en una página A4 con la letra Times, en las mismas posiciones que el modelo, y
  colocando encima el nombre, el DNI y la imagen de la firma.
- **Motivo**: nada sale del móvil hasta que la persona envía su correo (RF-008); pdf-lib es
  una librería única, sin dependencias, que funciona en Android e iPhone.
- **Alternativas descartadas**: editar el PDF modelo original para borrar los datos (frágil:
  el nombre y la firma están incrustados en el archivo); generar el PDF en un servidor (exige
  servidor y enviar los datos personales fuera del móvil).

## 4. La plantilla (RP-001)

- **Decisión**: la "plantilla vacía" es el texto del modelo escrito una sola vez en `carta.js`,
  con la errata "intalaciones" corregida. No se guarda un PDF vacío aparte.
- **Motivo**: un solo sitio donde está el texto; es lo más simple y cumple RP-001 (el resultado
  es la carta modelo sin nombre, DNI ni firma).
- **Comprobación**: con los campos vacíos, el PDF generado debe parecerse al modelo sin datos
  (ver [quickstart.md](quickstart.md)).

## 5. La zona de firma

- **Decisión**: un lienzo de dibujo en la página con eventos de puntero (dedo, lápiz o ratón),
  unas 30 líneas de código propio y un botón Borrar firma. La firma se guarda como imagen PNG
  con fondo transparente y se coloca bajo "Firma".
- **Motivo**: es poco código y evita una segunda librería.
- **Alternativas descartadas**: librería `signature_pad` (añade una dependencia para algo que
  se resuelve en pocas líneas).
- **Detalle importante**: mientras se firma, la página no debe desplazarse con el dedo.

## 6. Dónde se publica

- **Decisión**: GitHub Pages, publicando la carpeta `docs/` del repositorio; da un enlace HTTPS
  gratuito que se puede compartir por WhatsApp.
- **Motivo**: gratis, HTTPS incluido (necesario para Copiar y Compartir), sin servidor propio.
- **Alternativas consideradas**: Netlify (arrastrar la carpeta; igual de válido si se prefiere
  no usar GitHub).
- **Pendiente para el responsable**: crear el repositorio en GitHub y activar Pages; es una
  acción pública que decide el responsable.

## 7. Pruebas

- **Decisión**: pruebas manuales con móviles reales siguiendo [quickstart.md](quickstart.md).
- **Motivo**: principio III (verificable por una persona no técnica) y principio I (sin
  framework de pruebas para una sola página).
