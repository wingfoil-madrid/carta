# Especificación: Carta v0 — rellenar, firmar y enviar la carta desde el móvil

**Rama**: `001-carta-firma-movil`

**Creada**: 2026-12-03

**Estado**: Borrador

**Entrada**: descripción del usuario: "Carta es una herramienta que permite rellenar y firmar un
pdf con un pequeño texto fijo que permite a las personas de un grupo de whatsapp rellenarlo con
sus datos y firmarlo y enviarlo a un correo definido. También se podrá reenviar a otros grupos de
whatsapp para que hagan lo mismo." (texto completo en la conversación del 2026-12-03)

## Escenarios de usuario y pruebas *(obligatorio)*

### Historia 1 — Rellenar, firmar y enviar la carta (Prioridad: P1)

Una persona recibe en un grupo de WhatsApp un enlace a carta. Lo abre en su móvil, ve el texto
de la carta, escribe su nombre y apellidos y su DNI, firma con el dedo en la pantalla y pulsa
Enviar. Carta copia la dirección valmayor.iniciativa@gmail.com y abre el menú Compartir del
móvil con la carta firmada en PDF. La persona elige su aplicación de correo, pega la dirección
en "Para" y pulsa Enviar. La carta llega a la iniciativa.

**Por qué esta prioridad**: es el objetivo entero de carta. Sin esto no hay nada.

**Prueba independiente**: con un móvil, abrir el enlace, rellenar, firmar y enviar; comprobar
en la bandeja de valmayor.iniciativa@gmail.com que ha llegado un PDF con el texto, los datos y
la firma.

**Escenarios de aceptación**:

1. **Dado** que una persona abre el enlace en su móvil, **cuando** se carga la página,
   **entonces** ve el texto completo de la carta, un campo para nombre y apellidos, un campo
   para el DNI y una zona para firmar con el dedo.
2. **Dado** que ha rellenado los dos campos y ha firmado, **cuando** pulsa Enviar, **entonces**
   carta le avisa de que la dirección valmayor.iniciativa@gmail.com está copiada y se abre el
   menú Compartir del móvil con la carta en PDF.
3. **Dado** el menú Compartir abierto, **cuando** elige su aplicación de correo, **entonces** se
   abre un correo nuevo con la carta en PDF adjunta, y al pegar en "Para" aparece
   valmayor.iniciativa@gmail.com.
4. **Dado** el PDF adjunto, **cuando** se abre, **entonces** muestra el mismo texto y
   disposición que la carta modelo, con el nombre y apellidos tras "Yo D/Dña", el DNI tras
   "con dni nº" y la firma bajo "Firma".
5. **Dado** que la persona ha firmado mal, **cuando** pulsa Borrar firma, **entonces** la zona
   de firma queda vacía y puede volver a firmar.
6. **Dado** que falta algún campo o la firma, **cuando** pulsa Enviar, **entonces** carta le
   indica qué falta y no continúa.

---

### Historia 2 — Reenviar carta a otros grupos de WhatsApp (Prioridad: P2)

Una persona que ya ha firmado (o que no quiere firmar) reenvía el mismo enlace a otros grupos
de WhatsApp, como cualquier otro mensaje, para que más gente pueda firmar.

**Por qué esta prioridad**: multiplica el número de cartas, pero depende de que la Historia 1
funcione.

**Prueba independiente**: reenviar el enlace a otro grupo o persona de WhatsApp; quien lo recibe
lo abre en su móvil y ve carta lista para rellenar, sin datos de nadie más.

**Escenarios de aceptación**:

1. **Dado** el enlace reenviado por WhatsApp, **cuando** otra persona lo abre en su móvil,
   **entonces** ve la carta vacía, lista para rellenar y firmar.
2. **Dado** que una persona ya ha rellenado y enviado su carta, **cuando** otra persona abre el
   mismo enlace, **entonces** no ve ningún dato ni firma de la anterior.

---

### Casos límite

- Si el móvil no tiene aplicación de correo configurada, no aparecerá en el menú Compartir: la
  persona no podrá enviar la carta. Carta muestra siempre en pantalla que hace falta enviarla
  por correo a valmayor.iniciativa@gmail.com.
- Si el móvil no permite compartir archivos, carta descarga el PDF y muestra la dirección
  valmayor.iniciativa@gmail.com para que la persona lo adjunte a un correo.
- Si no se puede copiar la dirección, carta la muestra en pantalla para escribirla a mano.
- Si la persona cierra el menú Compartir o el correo sin enviar, la carta no se envía; puede
  volver a carta y pulsar Enviar otra vez.
- Si el nombre es largo, el texto cabe en la línea del PDF sin salirse de la página.
- Si la misma persona envía varias veces, llegan varias cartas; carta no lo controla.

## Requisitos *(obligatorio)*

### Requisitos funcionales

- **RF-001**: Carta DEBE mostrar el texto fijo de la carta modelo, con "Don" cambiado por "D/Dña": "Yo D/Dña ___ con dni nº ___ /
  APOYO la iniciativa de la reapertura de las instalaciones del embalse de Valmayor para la
  navegación a vela y a remo desde las instalaciones existentes y actualmente sin uso. / Firma".
- **RF-002**: Carta DEBE pedir dos datos: nombre y apellidos (un solo campo) y DNI (un campo de
  texto libre, sin comprobación de formato).
- **RF-003**: Carta DEBE permitir firmar con el dedo en la pantalla del móvil y borrar la firma
  para repetirla.
- **RF-004**: Carta NO DEBE permitir enviar si falta el nombre, el DNI o la firma, e indicará
  qué falta.
- **RF-005**: Carta DEBE generar un PDF igual a la carta modelo, con los datos y la firma de la
  persona en su sitio.
- **RF-006**: Al pulsar Enviar, carta DEBE copiar la dirección valmayor.iniciativa@gmail.com,
  avisar de que está copiada y abrir el menú Compartir del móvil con el PDF, para que la
  persona lo envíe desde su aplicación de correo pegando la dirección en "Para".
- **RF-009**: Carta DEBE mostrar en pantalla, junto al botón Enviar, que la carta se envía por
  correo a valmayor.iniciativa@gmail.com.
- **RF-007**: Carta DEBE ser accesible desde un enlace que se pueda compartir y reenviar por
  WhatsApp, y abrirse en el navegador del móvil sin instalar nada.
- **RF-008**: Carta NO DEBE guardar los datos ni la firma de nadie: cada persona que abre el
  enlace empieza con la carta vacía.

### Requisito previo (preparación de la plantilla)

- **RP-001**: La plantilla de carta DEBE obtenerse del modelo "Carta a firmar.pdf", quitando el
  nombre y apellidos, el DNI y la firma, y corrigiendo la errata "intalaciones" →
  "instalaciones". El resto del texto y la disposición se mantienen.

### Entidades clave

- **Carta modelo**: el texto fijo y su disposición en una página, con tres huecos: nombre y
  apellidos, DNI y firma.
- **Carta firmada**: la carta modelo con los huecos rellenos por una persona; es lo que se
  envía por correo como PDF.

## Criterios de éxito *(obligatorio)*

### Resultados medibles

- **CE-001**: Una persona que no ha usado carta antes rellena, firma y deja listo el correo en
  menos de 2 minutos desde que abre el enlace.
- **CE-002**: 5 de 5 personas de prueba, con sus propios móviles, consiguen que su carta llegue a
  valmayor.iniciativa@gmail.com sin ayuda.
- **CE-003**: Cada carta recibida en valmayor.iniciativa@gmail.com se abre como PDF y muestra el
  texto completo, el nombre y apellidos, el DNI y una firma legible.
- **CE-004**: Al abrir el enlace reenviado por WhatsApp en otro móvil, la carta aparece vacía
  el 100 % de las veces.
- **CE-005**: Carta funciona en al menos un móvil Android y un iPhone actuales.

## Supuestos

- Quien firma tiene una cuenta de correo configurada en su móvil; la carta se envía desde esa
  cuenta, no desde carta.
- Una página web no puede abrir el correo con el destinatario puesto y el PDF adjunto a la vez;
  por eso la persona pega la dirección en "Para" (decisión del responsable, 2026-12-03).
- No se añade fecha a la carta, porque el modelo no la tiene.
- El modelo dice "Yo Don"; se cambia por "Yo D/Dña" en la página y en el PDF para que puedan firmar hombres y mujeres (decisión del responsable, 2026-12-04).
- Quien firma no recibe copia aparte: el correo enviado queda en su bandeja de enviados.
- No hay control de duplicados ni recuento de cartas; eso se mira en la bandeja de
  valmayor.iniciativa@gmail.com.
- Reenviar a otros grupos de WhatsApp se hace con la función normal de reenviar de WhatsApp;
  carta no tiene botón propio para ello.
- La carta y la página están en castellano.
- Carta v0 está pensada para el móvil; el uso desde un ordenador no se comprueba.
