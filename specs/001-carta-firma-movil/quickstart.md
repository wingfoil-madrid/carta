# Guía de comprobación: Carta v0

Todo se comprueba con el móvil y mirando la bandeja de valmayor.iniciativa@gmail.com, sin leer
código (principio III).

## Qué hace falta

- carta publicada en https://wingfoil-madrid.github.io/carta/ (GitHub Pages, carpeta `/docs` de https://github.com/wingfoil-madrid/carta).
- Un móvil Android con Chrome y un iPhone con Safari, ambos con una cuenta de correo configurada.
- Acceso a la bandeja de valmayor.iniciativa@gmail.com.
- El modelo "Carta a firmar.pdf" para comparar.

## Pruebas

| # | Pasos | Resultado esperado | Comprueba |
|---|-------|--------------------|-----------|
| 1 | Abrir el enlace en el móvil | Se ven el texto de la carta, los dos campos, la zona de firma, la dirección de envío y el botón Enviar | RF-001, RF-009 |
| 2 | Pulsar Enviar sin rellenar nada | Avisos de nombre, DNI y firma; no se abre nada | RF-004 |
| 3 | Firmar, pulsar Borrar firma | La zona queda vacía | RF-003 |
| 4 | Rellenar, firmar y pulsar Enviar | Aviso de dirección copiada y se abre el menú Compartir con `carta-valmayor.pdf` | RF-006 |
| 5 | Elegir la app de correo, pegar en "Para" y enviar | El correo sale con el PDF adjunto hacia valmayor.iniciativa@gmail.com | RF-006 |
| 6 | Abrir el PDF recibido y ponerlo junto al modelo | Mismo texto y disposición; nombre tras "Yo D/Dña", DNI tras "con dni nº", firma bajo "Firma"; "instalaciones" bien escrito | RF-005, RP-001, CE-003 |
| 7 | Probar con un nombre muy largo | El nombre cabe en la línea del PDF | Caso límite |
| 8 | Reenviar el enlace por WhatsApp y abrirlo en otro móvil | La carta aparece vacía | RF-007, RF-008, CE-004 |
| 9 | Repetir 1–6 en el otro sistema (Android / iPhone) | Igual resultado | CE-005 |
| 10 | Pedir a 5 personas que no conocen carta que firmen con su móvil, cronometrando | 5 de 5 cartas llegan; cada una en menos de 2 minutos | CE-001, CE-002 |

Si una prueba falla, se anota cuál y qué se vio; no se da carta por terminada hasta que pasen
todas.
