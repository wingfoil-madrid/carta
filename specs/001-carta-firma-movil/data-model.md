# Modelo de datos (Fase 1): Carta v0

Nada se guarda: estos datos existen solo mientras la página está abierta en el móvil.

## Carta modelo (fija)

| Elemento | Valor |
|----------|-------|
| Línea 1 | "Yo D/Dña" + hueco de nombre + "con dni nº" + hueco de DNI |
| Párrafo | "APOYO la iniciativa de la reapertura de las instalaciones del embalse de Valmayor para la navegación a vela y a remo desde las instalaciones existentes y actualmente sin uso." |
| Pie | "Firma" + hueco de firma debajo |
| Página | A4 vertical, letra Times, misma disposición que "Carta a firmar.pdf" |

## Datos de la persona (rellenados en la página)

| Campo | Tipo | Reglas (spec) |
|-------|------|---------------|
| Nombre y apellidos | texto | obligatorio (RF-004); máximo 80 caracteres; se recortan espacios al principio y al final; si no cabe en la línea, se reduce el tamaño de letra lo justo para que quepa |
| DNI | texto | obligatorio (RF-004); máximo 20 caracteres; texto libre, sin comprobar formato (RF-002); mismo ajuste de tamaño que el nombre |
| Firma | imagen | obligatoria (RF-004): al menos un trazo dibujado; Borrar firma la deja vacía (RF-003) |

## Carta firmada (resultado)

- Un PDF de una página: la carta modelo con los tres huecos rellenos.
- Nombre del archivo: `carta-valmayor.pdf`.
- Se comparte por el menú Compartir del móvil (o se descarga si no se puede compartir).

## Estados de la página

```text
Vacía ──(rellena y firma)──▶ Lista ──(Enviar)──▶ Compartiendo ──▶ Vacía o Lista
  ▲                            │                                    (la persona puede
  └──────(Borrar firma)────────┘                                     volver a Enviar)
```

Al recargar o abrir de nuevo el enlace, la página vuelve siempre a Vacía (RF-008).
