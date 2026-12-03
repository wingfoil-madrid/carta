# Contrato de interfaz: lo que ve y hace la persona

Carta no expone ninguna API; su única interfaz es la página. Este contrato fija qué hay en
ella y qué pasa con cada acción.

## Elementos de la página (de arriba abajo)

1. Título: "Carta de apoyo a la reapertura de Valmayor".
2. El texto de la carta tal como saldrá en el PDF (RF-001).
3. Campo "Nombre y apellidos" (RF-002).
4. Campo "DNI" (RF-002).
5. Zona de firma con la indicación "Firma aquí con el dedo" y el botón **Borrar firma** (RF-003).
6. Texto fijo: "La carta se envía por correo a valmayor.iniciativa@gmail.com" (RF-009).
7. Botón **Enviar** (RF-006).

## Acciones y resultados

| Acción | Resultado |
|--------|-----------|
| Dibujar en la zona de firma | Aparece el trazo; la página no se desplaza mientras se firma |
| Borrar firma | La zona queda vacía |
| Enviar con algo sin rellenar | Mensaje junto a lo que falta: "Escribe tu nombre y apellidos", "Escribe tu DNI" o "Falta tu firma". No se continúa (RF-004) |
| Enviar con todo relleno | 1) se crea el PDF; 2) se copia la dirección; 3) aviso "Dirección copiada: pégala en 'Para' de tu correo"; 4) se abre el menú Compartir con `carta-valmayor.pdf` (RF-005, RF-006) |
| Enviar, si no se puede copiar | El aviso muestra la dirección para escribirla a mano |
| Enviar, si no se puede compartir archivos | Se descarga `carta-valmayor.pdf` y aparece "Adjunta el PDF descargado a un correo para valmayor.iniciativa@gmail.com" |
| Enviar, si el móvil exige un toque nuevo para abrir Compartir | Aparece el botón **Abrir el menú Compartir**; al pulsarlo se abre el menú con el PDF ya creado |
| Cerrar el menú Compartir sin elegir | No pasa nada; los datos siguen en la página y se puede volver a pulsar Enviar |

## Lo que se comparte

- Archivo: `carta-valmayor.pdf`.
- Texto: "Para: valmayor.iniciativa@gmail.com — Carta de apoyo a la reapertura de Valmayor".
