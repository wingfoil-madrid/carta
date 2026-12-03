# Constitución de carta

## Principios

### I. Simplicidad ante todo

Ante dos soluciones que cumplen lo mismo, se elige SIEMPRE la más simple.
carta es una versión 1: no se añade nada "por si acaso" ni se prepara para
necesidades futuras que nadie ha pedido.

*Por qué:* lo simple se termina antes, falla menos y es más fácil de cambiar.

### II. Cero alcance fantasma

NO se construye ninguna funcionalidad que no esté escrita en la spec.
Si surge una idea nueva durante el trabajo, se apunta y se propone; no se
construye hasta que se incorpore a la spec.

*Por qué:* cada añadido no pedido cuesta tiempo y puede romper lo que sí se pidió.

### III. Verificable por una persona no técnica

Cada criterio de éxito DEBE poder comprobarse usando carta, sin leer código.
Si un criterio solo se puede comprobar mirando el código, se reescribe.

*Por qué:* quien decide si carta funciona es quien la usa.

## Qué es carta

Una herramienta para que una persona, desde un enlace compartido en grupos de
WhatsApp, rellene en un PDF su nombre, apellidos y NIF junto a un texto breve,
lo firme con el dedo en el móvil y lo envíe a un correo definido.
El detalle de qué hace y qué no hace está en la spec, no aquí.

## Forma de trabajar

1. Primero la spec, después el plan, después el código.
2. Antes de dar algo por terminado, una persona lo prueba en su móvil siguiendo
   los criterios de éxito.
3. Cualquier idea fuera de la spec va a una lista de propuestas, no al código.

## Gobierno

Esta constitución está por encima de cualquier otra práctica del proyecto.
Cambiarla requiere escribir el cambio, explicar por qué y actualizar la versión:
cambio de principios = versión mayor; principio o sección nuevos = versión menor;
aclaraciones de redacción = parche.
Cada spec, plan y revisión comprueba que se cumplen los tres principios.

**Versión**: 1.0.0 | **Ratificada**: 2026-12-03 | **Última modificación**: 2026-12-03
