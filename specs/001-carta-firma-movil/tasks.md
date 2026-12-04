# Tareas: Carta v0 — rellenar, firmar y enviar la carta desde el móvil

**Entrada**: documentos de diseño en `specs/001-carta-firma-movil/`

**Requisitos previos**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/interfaz.md](contracts/interfaz.md),
[quickstart.md](quickstart.md)

**Pruebas**: la spec no pide pruebas automáticas. La comprobación es manual, con el móvil,
siguiendo [quickstart.md](quickstart.md) (principio III de la constitución).

**Organización**: tareas agrupadas por historia de usuario.

## Formato: `[ID] [P?] [Historia] Descripción`

- **[P]**: se puede hacer en paralelo (otro archivo, sin depender de tareas pendientes)
- **[US1]/[US2]**: historia de usuario de la spec a la que pertenece

## Rutas

Todo el código vive en `docs/` (raíz del repositorio): `docs/index.html`, `docs/carta.js`,
`docs/lib/pdf-lib.min.js`. Nada más.

---

## Fase 1: Preparación

**Propósito**: crear la carpeta de la web y traer la única librería.

- [X] T001 Crear las carpetas `docs/` y `docs/lib/` en la raíz del repositorio
- [X] T002 [P] Descargar pdf-lib versión 1.17.1 desde `https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js` y guardarla como `docs/lib/pdf-lib.min.js`; comprobar que el archivo empieza por código JavaScript (no una página de error) y que define el objeto global `PDFLib`

---

## Fase 2: Base (bloquea las historias)

**Propósito**: la página y el texto fijo de la carta, que usan las dos historias.

**⚠️ Ninguna historia puede empezar hasta terminar esta fase.**

- [X] T003 Crear `docs/index.html`: `<html lang="es">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, título "Carta de apoyo a la reapertura de Valmayor", estilos en un `<style>` dentro del propio archivo (una columna, ancho máximo ~600 px, letra mínima 16 px para que el móvil no haga zoom, botones de al menos 44 px de alto). Contenido de arriba abajo según [contracts/interfaz.md](contracts/interfaz.md): título; bloque `#texto-carta` (lo rellena `carta.js`); campo `#nombre` con etiqueta "Nombre y apellidos" y `autocomplete="off"`; campo `#dni` con etiqueta "DNI" y `autocomplete="off"`; `<canvas id="firma">` con la indicación "Firma aquí con el dedo" y botón `#borrar-firma` "Borrar firma"; texto fijo "La carta se envía por correo a valmayor.iniciativa@gmail.com" (RF-009); botón `#enviar` "Enviar"; zona `#aviso` para mensajes, con `aria-live="polite"`; junto a cada campo y a la firma, un `<p>` vacío para su mensaje de error (`#error-nombre`, `#error-dni`, `#error-firma`). Al final, `<script src="lib/pdf-lib.min.js"></script>` y `<script src="carta.js"></script>`
- [X] T004 Crear `docs/carta.js` con las constantes compartidas (RP-001): `DESTINO = "valmayor.iniciativa@gmail.com"`, `NOMBRE_ARCHIVO = "carta-valmayor.pdf"`, `TEXTO_COMPARTIR = "Para: valmayor.iniciativa@gmail.com — Carta de apoyo a la reapertura de Valmayor"` y el texto de la carta: línea 1 "Yo Don" … "con dni nº"; párrafo "APOYO la iniciativa de la reapertura de las instalaciones del embalse de Valmayor para la navegación a vela y a remo desde las instalaciones existentes y actualmente sin uso."; pie "Firma". (Errata "intalaciones" corregida, según research.md punto 4; si el responsable decide no corregirla, usar el texto original.) Al cargar la página, escribir este texto en `#texto-carta` con huecos "_____" donde van nombre y DNI (RF-001)

**Punto de control**: al abrir `docs/index.html` se ven el texto de la carta, los dos campos, la zona de firma, la dirección de envío y el botón Enviar (prueba 1 de quickstart.md, sin enviar).

---

## Fase 3: Historia 1 — Rellenar, firmar y enviar la carta (P1) 🎯 MVP

**Objetivo**: una persona rellena, firma y envía la carta en PDF desde su correo.

**Prueba independiente**: con un móvil, abrir la página, rellenar, firmar y enviar; comprobar
en la bandeja de valmayor.iniciativa@gmail.com que llega el PDF con texto, datos y firma.

### Implementación de la Historia 1

- [X] T005 [US1] En `docs/carta.js`, zona de firma sobre `#firma` (RF-003, research.md punto 5): ajustar el tamaño interno del lienzo al tamaño en pantalla multiplicado por `devicePixelRatio` (para que la firma no salga borrosa); poner `touch-action: none` al lienzo (en el `<style>` de `docs/index.html`) para que la página no se desplace mientras se firma; dibujar con eventos `pointerdown`/`pointermove`/`pointerup`/`pointercancel`, trazo negro de ~2,5 px con extremos redondeados, fondo transparente; guardar en una variable `hayFirma = true` al dibujar el primer trazo; `#borrar-firma` limpia el lienzo y pone `hayFirma = false`
- [X] T006 [US1] En `docs/carta.js`, función `validar()` (RF-004, data-model.md): nombre "obligatorio; se recortan espacios al principio y al final"; DNI "obligatorio; texto libre, sin comprobar formato"; firma "obligatoria: al menos un trazo dibujado". Por cada fallo, escribir en su `<p>` de error el mensaje exacto del contrato: "Escribe tu nombre y apellidos", "Escribe tu DNI", "Falta tu firma"; limpiar los mensajes de lo que ya esté bien; devolver `true` solo si no falta nada
- [X] T007 [US1] En `docs/carta.js`, función asíncrona `crearPdf(nombre, dni)` con pdf-lib (RF-005, research.md punto 3): página A4 (595 × 842 puntos), fuente estándar `TimesRoman` a 12 puntos, texto negro. Posiciones de partida medidas sobre "Carta a firmar.pdf" (origen abajo a la izquierda, ajustar comparando con el modelo): línea 1 "Yo Don" en x≈57, y≈749; línea de subrayado del nombre de x≈97 a x≈389; "con dni nº" en x≈393; subrayado del DNI de x≈447 a x≈523; párrafo en x≈57, y≈722 y siguiente línea y≈708 (partido igual que en el modelo, tras "para la"); "Firma" en x≈57, y≈666; firma en un recuadro de ~150 × 60 puntos con su esquina superior izquierda en x≈57, y≈655. Escribir el nombre sobre su subrayado con fuente Helvetica a 11 puntos (como el modelo) reduciendo el tamaño de 0,5 en 0,5 hasta un mínimo de 7 si no cabe en el ancho del subrayado; igual con el DNI. Antes de dibujar texto de la persona, sustituir por "?" cualquier carácter que la fuente no pueda escribir (comprobar carácter a carácter con `font.encodeText` dentro de `try/catch`), para que un nombre con letras de otros alfabetos no rompa el PDF. Insertar la firma con `canvas.toDataURL("image/png")` y `embedPng`, escalada para caber en el recuadro manteniendo la proporción. Devolver los bytes del PDF
- [X] T008 [US1] En `docs/carta.js`, al pulsar `#enviar` (RF-006, contracts/interfaz.md, research.md puntos 1 y 2): si `validar()` falla, parar. Si no: desactivar el botón mientras trabaja; crear el PDF con `crearPdf` usando el nombre recortado y el DNI; crear `new File([bytes], NOMBRE_ARCHIVO, { type: "application/pdf" })`; intentar `navigator.clipboard.writeText(DESTINO)` y escribir en `#aviso` "Dirección copiada: pégala en 'Para' de tu correo" o, si falla la copia, "Escribe esta dirección en 'Para' de tu correo: valmayor.iniciativa@gmail.com"; después, si `navigator.canShare && navigator.canShare({ files: [archivo] })`, llamar a `navigator.share({ files: [archivo], text: TEXTO_COMPARTIR })` e ignorar el error `AbortError` (la persona cerró el menú; los datos se quedan en la página); si no se puede compartir archivos, descargar el PDF con un enlace temporal `<a download>` y escribir en `#aviso` "Adjunta el PDF descargado a un correo para valmayor.iniciativa@gmail.com". Volver a activar el botón al terminar
- [X] T009 [US1] Comprobación local en el ordenador: servir la carpeta con `python -m http.server 8000 --directory docs` y abrir `http://localhost:8000`; hacer las pruebas 1, 2, 3 y 7 de [quickstart.md](quickstart.md) (en el ordenador, Enviar descargará el PDF); abrir el PDF descargado junto a "Carta a firmar.pdf" y ajustar las posiciones de T007 hasta que coincidan (prueba 6). Con los campos llenos de espacios en blanco, comprobar que Enviar sigue avisando de que faltan

**Punto de control**: la Historia 1 funciona en local; el PDF coincide con el modelo.

---

## Fase 4: Historia 2 — Reenviar carta a otros grupos de WhatsApp (P2)

**Objetivo**: un enlace público que cualquiera abre vacío en su móvil.

**Prueba independiente**: reenviar el enlace por WhatsApp y abrirlo en otro móvil: la carta
aparece vacía.

### Implementación de la Historia 2

- [X] T010 [US2] En `docs/carta.js`, garantizar que la página empieza siempre vacía (RF-008): no usar `localStorage`, `sessionStorage`, cookies ni ningún envío de datos a servidores; en el evento `pageshow` (también cuando el navegador restaura la página al volver atrás) vaciar `#nombre`, `#dni`, la firma, los mensajes de error y `#aviso`
- [X] T011 [US2] Publicar en GitHub Pages (RF-007, research.md punto 6) — **acción pública: pedir confirmación al responsable antes de hacerla**: crear un repositorio en GitHub, subir la rama con `docs/`, y en Settings → Pages elegir "Deploy from a branch", rama de trabajo, carpeta `/docs`. Anotar el enlace HTTPS resultante en [quickstart.md](quickstart.md), apartado "Qué hace falta"
- [ ] T012 [US2] Abrir el enlace publicado en un móvil, rellenar a medias, enviarlo por WhatsApp a otra persona o grupo y abrirlo desde allí en otro móvil: debe salir vacío (prueba 8 de [quickstart.md](quickstart.md))

**Punto de control**: las Historias 1 y 2 funcionan con el enlace real.

---

## Fase 5: Cierre

**Propósito**: comprobar todos los criterios de éxito en móviles reales.

- [ ] T013 Con el enlace publicado, hacer las pruebas 1 a 7 de [quickstart.md](quickstart.md) en un Android con Chrome y en un iPhone con Safari (prueba 9), enviando de verdad a valmayor.iniciativa@gmail.com; corregir en `docs/carta.js` o `docs/index.html` lo que falle
- [ ] T014 Hacer la prueba 10 de [quickstart.md](quickstart.md) con 5 personas que no conozcan carta y apuntar el resultado de todas las pruebas (pasa / falla y qué se vio) en `specs/001-carta-firma-movil/resultados-pruebas.md`

---

## Dependencias y orden

### Entre fases

- **Fase 1** (T001–T002): sin dependencias.
- **Fase 2** (T003–T004): necesita la Fase 1. Bloquea las historias.
- **Fase 3, Historia 1** (T005–T009): necesita la Fase 2.
- **Fase 4, Historia 2** (T010–T012): necesita la Fase 2; T011 y T012 necesitan además la
  Historia 1 terminada (no tiene sentido publicar una página que no envía).
- **Fase 5** (T013–T014): necesita las dos historias.

### Dentro de la Historia 1

T005, T006 y T007 tocan el mismo archivo (`docs/carta.js`): hacerlas en orden. T008 usa
T006 y T007. T009 comprueba todo lo anterior.

### Oportunidades de paralelo

Pocas, porque casi todo está en `docs/carta.js`:

- T002 (descargar pdf-lib) en paralelo con T001/T003.
- T010 se puede hacer en cualquier momento tras la Fase 2.

## Ejemplo de paralelo: Historia 1

```text
# Mientras una persona escribe T005–T007 en docs/carta.js,
# otra puede ir preparando el PDF modelo para medir posiciones (T007/T009)
# y los dos móviles de prueba con su cuenta de correo (T013).
```

---

## Estrategia

### Primero el MVP (solo Historia 1)

1. Fases 1 y 2.
2. Fase 3 (Historia 1).
3. **Parar y comprobar** con T009: el PDF sale igual que el modelo y se envía.

### Entrega

1. Historia 1 comprobada en local.
2. Historia 2: publicar (con confirmación del responsable) y comprobar el reenvío.
3. Cierre: pruebas en Android e iPhone y con 5 personas.

## Notas

- Nada fuera de la spec (principio II): sin fecha, sin copia al firmante, sin botón propio de
  WhatsApp, sin recuento, sin comprobación del DNI.
- Hacer commit al terminar cada fase.
- Si una idea nueva aparece durante el trabajo, se apunta como propuesta; no se construye.

## Cambios durante la implementación (2026-12-03)

- T007: en vez de un tamaño mínimo de 7 puntos, la letra del nombre y del DNI se reduce lo
  justo para caber siempre (con 7 puntos un nombre muy largo pisaba "con dni nº"). Los campos
  admiten como máximo 80 (nombre) y 20 (DNI) caracteres. Posiciones exactas tomadas del modelo.
- T008: si el móvil exige un toque nuevo para abrir Compartir (puede pasar en iPhone), aparece
  el botón "Abrir el menú Compartir" con el PDF ya creado. Recogido en contracts/interfaz.md.
- T009: pruebas locales hechas con Chrome en modo móvil (390 × 844): pasan las pruebas 1, 2, 3,
  6 y 7 de quickstart.md, los espacios en blanco cuentan como vacío, la dirección se copia y,
  sin Compartir, el PDF se descarga con su aviso.
- 2026-12-04: "Yo Don" pasa a "Yo D/Dña" en la página y en el PDF (cambio pedido por el
  responsable y recogido en spec.md, RF-001). La línea sigue cabiendo en el margen del modelo.
