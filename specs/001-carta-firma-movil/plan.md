# Plan de implementación: Carta v0 — rellenar, firmar y enviar la carta desde el móvil

**Rama**: `001-carta-firma-movil` | **Fecha**: 2026-12-03 | **Spec**: [spec.md](spec.md)

**Entrada**: especificación en `specs/001-carta-firma-movil/spec.md`

## Resumen

Una única página web estática que se abre desde un enlace de WhatsApp. La persona escribe su
nombre y DNI, firma con el dedo y pulsa Enviar. La página crea el PDF en el propio móvil (nada
sale del móvil salvo por el correo de la persona), copia la dirección
valmayor.iniciativa@gmail.com y abre el menú Compartir del móvil con el PDF. Sin servidor, sin
base de datos, sin cuentas. Detalle de cada decisión en [research.md](research.md).

## Contexto técnico

**Lenguaje/Versión**: HTML, CSS y JavaScript del navegador, sin paso de compilación.

**Dependencias principales**: pdf-lib 1.17.1 (crear el PDF en el navegador), copiada dentro del
proyecto. La firma se dibuja con código propio, sin librería.

**Almacenamiento**: ninguno (RF-008).

**Pruebas**: manuales con móviles reales, siguiendo [quickstart.md](quickstart.md). Sin
framework de pruebas automáticas (principio I).

**Plataforma**: navegador del móvil: Chrome en Android y Safari en iPhone actuales (CE-005).

**Tipo de proyecto**: página web estática de un solo archivo HTML.

**Objetivos de rendimiento**: el PDF se genera en menos de 2 segundos tras pulsar Enviar.

**Restricciones**: servida por HTTPS (lo exigen Compartir y Copiar del navegador); funciona en
pantallas de móvil en vertical; ningún dato se envía a un servidor.

**Escala/Alcance**: 1 página, 2 campos, 1 zona de firma, 1 botón. Uso esperado: cientos de
personas, cada una en su móvil.

## Comprobación de la constitución

*Puerta: antes de la Fase 0 y de nuevo tras la Fase 1.*

| Principio | Comprobación | Antes | Después del diseño |
|-----------|--------------|-------|--------------------|
| I. Simplicidad | Una página estática, una sola librería, sin servidor ni compilación | ✅ | ✅ |
| II. Cero alcance fantasma | Cada pieza responde a un RF/RP de la spec; nada de recuento, copia al firmante, botón de compartir propio ni fecha | ✅ | ✅ |
| III. Verificable sin código | Toda la validación de [quickstart.md](quickstart.md) se hace con el móvil y la bandeja de correo | ✅ | ✅ |

Sin violaciones: la sección de complejidad queda vacía.

## Estructura del proyecto

### Documentación (esta funcionalidad)

```text
specs/001-carta-firma-movil/
├── spec.md
├── plan.md              # este archivo
├── research.md          # Fase 0
├── data-model.md        # Fase 1
├── quickstart.md        # Fase 1
├── contracts/
│   └── interfaz.md      # Fase 1: lo que ve y hace la persona
└── tasks.md             # Fase 2 (/speckit-tasks, aún no creado)
```

### Código fuente (raíz del repositorio)

```text
docs/                    # la web publicada (GitHub Pages sirve esta carpeta)
├── index.html           # página única: texto, campos, firma, botón y estilos
├── carta.js             # firma, validación, PDF y envío
└── lib/
    └── pdf-lib.min.js   # librería copiada (versión 1.17.1)
```

**Decisión de estructura**: una carpeta `docs/` con tres archivos. Se llama `docs/` porque es
la carpeta que GitHub Pages puede publicar sin configuración extra; no contiene documentación.

## Seguimiento de complejidad

Sin entradas: no hay violaciones de la constitución que justificar.
