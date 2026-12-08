---
name: DakarCar
description: Gestión interna del taller de chapería y pintura; azul para recorrer, claro para trabajar.
colors:
  noche: "#01002a"
  anil: "#010158"
  anil-claro: "#002a5e"
  barra-inicio: "#0c0c46"
  barra-medio: "#0e0c52"
  barra-fin: "#0c1a54"
  celeste: "#f0f7ff"
  superficie: "#ffffff"
  acento: "#0369a1"
  cian-luz: "#7dd3fc"
  naranja: "#fa623c"
  naranja-oscuro: "#b8381a"
  ok: "#16a34a"
  error: "#dc2626"
  fondo-oscuro: "#0b1220"
  superficie-oscuro: "#141d2f"
  texto-oscuro: "#e2e8f0"
  titulo-oscuro: "#f8fafc"
  principal-oscuro: "#0284c7"
  ok-oscuro: "#4ade80"
  error-oscuro: "#f87171"
typography:
  display:
    fontFamily: "Poppins, Segoe UI, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  headline:
    fontFamily: "Poppins, Segoe UI, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Poppins, Segoe UI, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.5
  title-sm:
    fontFamily: "Poppins, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Poppins, Segoe UI, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Poppins, Segoe UI, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  label:
    fontFamily: "Poppins, Segoe UI, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.08em"
  pill:
    fontFamily: "Poppins, Segoe UI, system-ui, sans-serif"
    fontSize: "11.5px"
    fontWeight: 600
    lineHeight: 1.5
  marca:
    fontFamily: "Poppins, Segoe UI, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.3em"
rounded:
  campo: "12px"
  contenedor: "16px"
  pildora: "999px"
  circulo: "50%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "32px"
  4xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.anil}"
    textColor: "{colors.superficie}"
    typography: "{typography.body}"
    rounded: "{rounded.pildora}"
    padding: "0 18px"
    height: "40px"
  button-primary-oscuro:
    backgroundColor: "{colors.principal-oscuro}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.pildora}"
    padding: "0 18px"
    height: "40px"
  button-ghost:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.anil}"
    rounded: "{rounded.pildora}"
    padding: "0 18px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "{colors.celeste}"
  button-danger:
    backgroundColor: "{colors.error}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.pildora}"
    padding: "0 18px"
    height: "40px"
  icon-button:
    textColor: "{colors.noche}"
    rounded: "{rounded.pildora}"
    size: "32px"
  input-field:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.noche}"
    typography: "{typography.body}"
    rounded: "{rounded.campo}"
    padding: "0 12px"
    height: "42px"
  input-search:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.noche}"
    rounded: "{rounded.pildora}"
    padding: "0 18px 0 44px"
    height: "42px"
  filter-chip:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.noche}"
    rounded: "{rounded.pildora}"
    padding: "0 16px"
    height: "34px"
  filter-chip-active:
    backgroundColor: "{colors.anil}"
    textColor: "{colors.superficie}"
  card:
    backgroundColor: "{colors.superficie}"
    rounded: "{rounded.contenedor}"
  stat-card:
    backgroundColor: "{colors.superficie}"
    rounded: "{rounded.contenedor}"
    padding: "20px 22px"
  modal:
    backgroundColor: "{colors.superficie}"
    rounded: "{rounded.contenedor}"
    width: "700px"
  status-pill:
    typography: "{typography.pill}"
    rounded: "{rounded.pildora}"
    padding: "4px 11px"
  nav-item:
    typography: "{typography.body-sm}"
    rounded: "{rounded.pildora}"
    padding: "9px 14px"
  toast:
    backgroundColor: "{colors.ok}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.contenedor}"
    padding: "14px 18px 16px"
---

# Design System: DakarCar

## Overview

**Creative North Star: "El tablero del jefe de taller"**

DakarCar es una herramienta de trabajo que se usa con las manos ocupadas: en la PC de la oficina y en el celular, parado al lado del auto. El sistema separa sin ambigüedad dos zonas. El marco (barra superior de 64 px y menú lateral de 236 px) es azul añil profundo, en degradado apenas perceptible: es la zona para recorrer. El área de trabajo es celeste muy claro con superficies blancas: es la zona para trabajar. En modo oscuro el mismo esquema pasa a pizarra azulada, y el marco se funde un tono por encima del fondo.

El lenguaje visual proviene de la «Guía de diseño DAC» que aportó el usuario: roles de color con modo claro y oscuro, Poppins servida localmente, cuatro formas de borde, una sola curva de movimiento e íconos Tabler como máscaras CSS locales. De la guía se toma el lenguaje, no la identidad: la marca es DAKAR CAR, con «CAR» en celeste luz, y no aparecen nombres ni pie del DAC.

La densidad es media: tablas de 13,5 px con filas de 12 px de relleno, tarjetas con anillo fino en lugar de bordes gruesos, y un solo botón principal por pantalla. El color fuerte está reservado al estado de cada auto: las píldoras de estado y los días de demora son lo que se lee primero. Se rechaza en forma explícita el tablero oscuro genérico con acento amarillo que la app tenía antes.

**Key Characteristics:**
- Marco añil para navegar, área celeste y blanca para trabajar.
- Todo color de la zona de trabajo sale de un rol (`--t-*`) o de un alias derivado con `color-mix`, nunca de un hex suelto.
- Una sola familia, Poppins, de 300 a 700, con cifras tabulares en datos.
- Cuatro formas: contenedor 16 px, control píldora, botón de ícono en círculo de 32 px, campo 12 px.
- Movimiento con una curva de salida suave (`cubic-bezier(0.22, 1, 0.36, 1)`): las cosas entran lento y salen rápido.
- Naranja solo para atención o pendiente; rojo y verde solo para estados y avisos.

## Colors

Paleta de azules de identidad con acento cian y un único naranja de alerta. Los colores se consumen por rol, y el rol cambia de valor entre modo claro y modo oscuro.

### Primary
- **Añil de identidad** (`anil`): el rol «principal» y «título» en modo claro. Fondo del botón principal y del filtro activo, color de títulos de página, de tarjeta y de ventana, texto del botón fantasma.
- **Azul principal oscuro** (`principal-oscuro`): reemplaza al añil como fondo del botón principal y del filtro activo en modo oscuro.
- **Degradado de la barra** (`barra-inicio` → `barra-medio` → `barra-fin`): `linear-gradient(90deg, …)` en la barra superior y `linear-gradient(180deg, …)` en el menú lateral. En oscuro pasa a `#0f172a → #111a30 → #122038`. Sólo el marco lleva degradado.

### Secondary
- **Cian fuerte** (`acento`): rol «acento» en claro. Enlaces, ícono de las etiquetas de dato, número de siniestro, cantidades de stock, anillo de foco, cursor de texto, píldoras de estado informativas, divisores de sección en formularios.
- **Cian luz** (`cian-luz`): el «CAR» del logo, el ícono activo del menú, el ícono del interruptor de tema y el contorno de foco dentro del marco. En modo oscuro es también el rol «acento» de la zona de trabajo. El ítem activo del menú usa este cian al 15 % como fondo.

### Tertiary
- **Naranja de atención** (`naranja`): el punto de la campana, el fondo tenue de «urgente», «seguimiento» y «reclamar franquicia» (al 13 %), y el rol «atención» en modo oscuro.
- **Naranja oscuro** (`naranja-oscuro`): el rol «atención» en modo claro, para texto e íconos de lo pendiente sobre fondo claro (también los días de demora entre 7 y 14).

### Neutral
- **Noche** (`noche`): rol «texto» en claro y base del velo de ventanas y del menú móvil (al 55-60 % con desenfoque).
- **Celeste de trabajo** (`celeste`): rol «fondo» en claro; también el fondo de hover de filas, encabezados de categoría y botones fantasma.
- **Blanco superficie** (`superficie`): rol «superficie» en claro; tarjetas, tablas, ventanas, campos.
- **Pizarra** (`fondo-oscuro`, `superficie-oscuro`, `texto-oscuro`, `titulo-oscuro`): los roles fondo, superficie, texto y título del modo oscuro.
- **Derivados**: los bordes, el texto apagado y las superficies secundarias no tienen hex propio. Se calculan sobre el rol: borde = título al 10 %, borde fuerte = título al 20 %, separador de filas = título al 6 %, texto apagado = texto al 60 % sobre la superficie, cabecera de tabla = título al 4 %.

### Estados
- **Verde correcto** (`ok`, `ok-oscuro`) y **rojo error** (`error`, `error-oscuro`): sólo para estados (listo, entregado, retiro, poco stock, días de demora de 15 o más) y para avisos. Sus fondos tenues son el mismo color al 10 %.

### Named Rules
**La regla de azul para recorrer, claro para trabajar.** El marco (barra y menú) es añil y lleva texto blanco a 55-75 % de opacidad; el área de trabajo es celeste con superficies blancas. No se mezclan: ninguna tarjeta de trabajo va en añil, y el menú nunca va en blanco.

**La regla de los roles.** En la zona de trabajo todo color viene de un rol `--t-*`, de un estado (`--ok`, `--error`, `--atencion`) o de un alias derivado con `color-mix`. Los alias heredados (`--bg`, `--surface`, `--accent`, `--red`, etc.) existen sólo para el JavaScript y apuntan a los roles. Un hex nuevo en la zona de trabajo es un error.

**La regla del naranja que avisa.** El naranja marca lo que alguien tiene que atender: urgente, seguimiento, reclamo pendiente, la campana con novedades. No es un color de marca ni de decoración.

## Typography

**Display Font:** Poppins (con Segoe UI, system-ui, sans-serif)
**Body Font:** Poppins
**Label/Mono Font:** Poppins con cifras tabulares; no hay familia monoespaciada (`--mono` apunta a la sans).

**Character:** una sola geométrica, servida desde `/vendor/fonts/` en pesos 300 a 700 con `font-display: swap`. La jerarquía sale del peso y del color de título, no de cambiar de familia.

### Hierarchy
- **Display** (600, 34 px, interlineado 1, -0.02em, cifras tabulares): sólo el número grande de las tarjetas de estado. Baja a 28 px en celular.
- **Headline** (600, 30 px, 1.15, -0.01em, color título): el título de cada página. Baja a 24 px en celular. Debajo, el subtítulo en cuerpo 14 px apagado.
- **Title** (600, 18 px): título de ventana. **Title-sm** (600, 15 px): título de tarjeta, con ícono de 18 px a 10 px de distancia.
- **Body** (400, 14 px, 1.5): texto base, campos, botones (en 600). **Body-sm** (13,5 px): celdas de tabla, ítems del menú (en 500), filas de stock.
- **Label** (700, 10 px, 0.08em, mayúsculas, título al 60-70 %): cabeceras de tabla, etiquetas de campo, etiqueta de tarjeta de estado, etiqueta de dato en el detalle y en las filas-tarjeta del celular. Las secciones del menú y el pie del menú usan la misma etiqueta con 0.2em, en blanco al 40 %.
- **Pill** (600, 11,5 px): texto de las píldoras de estado.
- **Marca** (700, 15 px, 0.3em): el logo DAKAR CAR, con el subtítulo «Chapería y pintura» en 10 px, 0.2em, mayúsculas, blanco al 55 %.

### Named Rules
**La regla de una sola voz.** Poppins para todo, incluidas patentes, fechas y cantidades. Los datos numéricos llevan `font-variant-numeric: tabular-nums`, no otra familia.

**La regla de la etiqueta de dato.** La mayúscula espaciada de 10 px rotula un dato o una columna (y las secciones del menú). Nunca va encima de un título de página como antetítulo.

## Layout

Grilla de aplicación a pantalla completa: dos columnas (menú de 236 px y contenido) y dos filas (barra de 64 px y contenido). El cuerpo no hace scroll; sólo el área de trabajo y el menú. El contenido de cada página es una columna flexible con 20 px entre bloques y un máximo de 1280 px centrado, con relleno de 32 px arriba, 24 px a los lados y 48 px abajo.

- **Ritmo:** pasos de 4, 8, 12, 16, 20, 24, 32 y 48 px. Las tarjetas de estado van en grilla `auto-fit` con mínimo de 200 px y 16 px de separación; los formularios en dos columnas con 16 px; el detalle en tres columnas con 24 px.
- **Encabezado de página:** título y subtítulo a la izquierda, acciones a la derecha alineadas abajo, envolviendo cuando falta lugar.
- **Hasta 900 px:** el calendario pasa de «grilla + columna de 320 px» a una sola columna.
- **Hasta 768 px:** el menú lateral sale de la grilla y se vuelve un cajón fijo que entra desde la izquierda, con velo noche al 55 % y desenfoque de 3 px; aparece el botón de menú. Relleno del contenido 20/16/40 px. Tarjetas de estado en dos columnas con 10 px. Formularios y detalle a una columna. Las ventanas ocupan el ancho. Las tablas marcadas como filas-tarjeta se leen como tarjetas de dos columnas, con la etiqueta de cada dato encima y las acciones alineadas a la derecha.
- **Hasta 540 px:** se ocultan el subtítulo de marca y el texto del interruptor (queda el círculo de 38 px); los botones del encabezado y del pie de ventana ocupan el ancho; el aviso se extiende de borde a borde a 16 px.

## Elevation & Depth

Sistema casi plano. Las superficies de trabajo no flotan: se definen con un anillo de 1 px en el color de borde derivado y una sombra mínima de contacto. La sombra grande queda para lo que realmente está por encima del resto: la ventana, el aviso y el cajón del menú en celular. La sombra de la ventana y del botón principal se tiñe con `--sombra-tinte` (añil en claro, negro en oscuro).

### Shadow Vocabulary
- **Anillo de contenedor** (`box-shadow: 0 0 0 1px var(--border), 0 1px 2px rgb(0 0 0 / 0.05)`): tarjetas, tarjetas de estado, categorías de stock, novedades, buscador y selector de filtro.
- **Contorno interior** (`box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--t-titulo) 20%, transparent)`): botón fantasma y chips de filtro, en lugar de borde.
- **Contacto del botón principal** (`box-shadow: 0 1px 2px rgb(var(--sombra-tinte) / 0.15)`).
- **Ventana** (`box-shadow: 0 0 0 1px var(--border), 0 28px 60px -24px rgb(var(--sombra-tinte) / 0.55)`).
- **Aviso y cajón** (`box-shadow: 0 16px 36px -12px rgb(0 0 0 / 0.4)`; el cajón la proyecta a la derecha, `16px 0 36px -12px`).
- **Velo**: noche al 60 % con `backdrop-filter: blur(6px)` detrás de las ventanas; al 55 % con 3 px detrás del menú móvil.

### Named Rules
**La regla del anillo.** Un contenedor de trabajo se dibuja con anillo de 1 px, no con borde grueso ni con sombra difusa. Si algo proyecta una sombra larga es porque está por encima de la página.

## Shapes

Cuatro formas, cada una con un dueño fijo.

- **Contenedor, 16 px** (`rounded.contenedor`): tarjetas, tarjetas de estado, categorías de stock, novedades, ventanas y avisos.
- **Píldora** (`rounded.pildora`): todo control que se pulsa o se elige (botones, chips de filtro, buscador, selector de filtro, ítems del menú, interruptor de tema, píldoras de estado, etiqueta «urgente», botones de sumar y restar stock).
- **Círculo**: botones de ícono de 32 px (de 38 px en la barra), íconos de novedad de 40 px, selectores de color de 28 px, puntos de estado de 7 a 10 px.
- **Campo, 12 px** (`rounded.campo`): campos de formulario y la nota de alerta dentro de las ventanas.

Los separadores internos son líneas de 1 px en borde derivado. No hay esquinas rectas en ningún elemento interactivo.

## Components

### Buttons
Firmes y redondos; 40 px de alto, peso 600, ícono de 16 px a 8 px del texto. Al pulsar se achican a 95 %.
- **Shape:** píldora (`rounded.pildora`).
- **Principal:** fondo principal (añil en claro, azul en oscuro), texto blanco, sombra de contacto teñida. Hover: `filter: brightness(1.25)`. Uno por pantalla.
- **Agregar (firma):** variante del principal con relleno asimétrico (0 6px 0 18px). A la derecha un punto blanco al 28 % de escala; en hover o foco se expande a un círculo de 28 px y deja ver un «+» que gira 90°, en 0,3 s con la curva suave.
- **Fantasma:** superficie blanca, texto título, contorno interior título al 20 %; hover pasa al fondo celeste.
- **Peligro:** fondo error, texto blanco (en oscuro conserva el rojo #dc2626 para mantener contraste con el blanco). **Verde:** fondo correcto al 10 % con contorno al 30 %.
- **Deshabilitado:** opacidad 55 %, sin escala.

### Icon buttons
- Círculo de 32 px, contorno título al 15 %, ícono de 16 px en texto al 55 %. Hover: contorno, fondo (10 %) y color pasan al acento. Variante de peligro: contorno, fondo tenue y ícono en rojo error. En filas de tabla van agrupados con 6 px de separación.

### Chips (filtros)
- **Style:** píldora de 34 px, superficie blanca, contorno interior borde fuerte, 500 13 px.
- **State:** activo en fondo principal con texto blanco y sin contorno; hover al fondo celeste.

### Status pills
- Píldora 4 px × 11 px, 600 11,5 px, ícono de 13 px. Fondo del color de estado al 9-13 % con texto en el mismo color: acento (en proceso, esperando), título (con orden de trabajo), atención (esperando seguro, reclamar franquicia), correcto (listo), error (rechazado), gris apagado (entregado). La etiqueta «urgente» es la versión de 10 px, 700, mayúsculas, en atención.

### Cards / Containers
- **Corner Style:** 16 px.
- **Background:** superficie.
- **Shadow Strategy:** anillo de contenedor (ver Elevation & Depth).
- **Border:** ninguno; cabecera separada por línea de 1 px.
- **Internal Padding:** cabecera 16 × 20 px; tarjeta de estado 20 × 22 px (16 px en celular). La tarjeta de estado lleva etiqueta de dato con ícono acento de 15 px y el número en Display.

### Tables
- Ancho mínimo de 800 px dentro de un contenedor con scroll horizontal. Cabecera con fondo título al 4 % y etiquetas de dato. Celdas 12 × 16 px, 13,5 px, cifras tabulares, separador título al 6 %. Hover de fila al fondo celeste. En celular, las tablas marcadas se convierten en filas-tarjeta.

### Inputs / Fields
- **Style:** 42 px de alto, superficie, borde de 1 px fuerte (título al 20 %), radio 12 px, 400 14 px, sombra de contacto mínima. Etiqueta de dato encima a 7 px.
- **Focus:** borde acento y halo de 4 px del acento al 15 %.
- **Error:** borde y halo en rojo error, mensaje de 12 px en error debajo. Texto de ayuda en 12 px apagado.
- **Buscador y selector de filtro:** píldora de 42 px con anillo de contenedor; foco con anillo de 2 px del acento al 45 %. El buscador lleva la lupa a 16 px del borde.

### Navigation
- **Barra superior:** degradado añil, 64 px, marca a la izquierda, interruptor de tema (píldora de 34 px con contorno blanco al 20 %) y campana circular de 38 px a la derecha; el punto naranja de 9 px con aro del color de la barra indica novedades.
- **Menú lateral:** degradado vertical añil, secciones con etiqueta de 10 px al 40 %, ítems en píldora con margen de 12 px, 500 13,5 px, ícono de 18 px a 12 px. Reposo en blanco al 72 %; hover blanco con fondo al 7 %; activo blanco con fondo cian luz al 15 % e ícono cian luz. El foco dentro del marco se dibuja en cian luz.
- **Celular:** cajón desde la izquierda con la curva suave en 0,3 s.

### Modal (firma)
- Superficie, radio 16 px, 700 px (500 y 400 en las variantes chica y mínima), alto máximo 90 dvh, cabecera y pie separados por línea. Entra creciendo desde 96 % de escala, 8 px abajo y desenfoque de 6 px hasta nítida, en 0,35 s con la curva suave; sale en 0,18 s `ease-in`. Un rechazo de validación sacude la ventana (`temblor`, 0,45 s). Reemplaza a `alert()` y `confirm()`.

### Toast
- Abajo a la derecha a 24 px, radio 16 px, 500 14 px, ícono de 18 px. Verde para éxito, rojo para error, añil claro para información (cian fuerte en oscuro). Entra con la misma escala y desenfoque que la ventana y una barra blanca al 50 % de 3 px que se vacía en 6 s.

### Novedades
- Tarjeta con ícono circular de 40 px teñido según el tipo (alerta, seguimiento, información, correcto), título 600 14 px con punto acento de no leída, detalle 13 px apagado y hora en cifras tabulares. Leída: título apagado en 500, ícono al 60 % y fondo mezclado con el celeste.

### Movimiento
- Curva única `--ease-suave` (`cubic-bezier(0.22, 1, 0.36, 1)`) para entradas; `ease-in` de 0,18 s para salidas. Las páginas aparecen subiendo 14 px en 0,7 s. Hover de color en 0,2 s, escala de pulsación en 0,15 s. El cambio de tema funde toda la pantalla en 0,35 s. Con `prefers-reduced-motion` se apagan todas las animaciones y transiciones.

## Do's and Don'ts

### Do:
- **Do** tomar todo color de la zona de trabajo de un rol `--t-*`, de un estado o de un `color-mix` sobre ellos, para que el modo oscuro funcione solo.
- **Do** mantener el marco en el degradado añil y el trabajo sobre celeste (`#f0f7ff`) y blanco.
- **Do** usar las cuatro formas con su dueño: 16 px contenedor, píldora control, círculo de 32 px para íconos, 12 px campo.
- **Do** dibujar contenedores con el anillo de 1 px (`0 0 0 1px var(--border), 0 1px 2px rgb(0 0 0 / 0.05)`) y reservar la sombra larga a ventana, aviso y cajón.
- **Do** animar entradas con `cubic-bezier(0.22, 1, 0.36, 1)` y salidas más cortas (0,18 s `ease-in`).
- **Do** usar íconos Tabler de `/vendor/iconos.css` (máscara CSS con `currentColor`) y Poppins de `/vendor/fonts/`; todo servido localmente.
- **Do** poner cifras tabulares en patentes, fechas, días y cantidades.
- **Do** dejar un solo botón principal por pantalla.

### Don't:
- **Don't** escribir un hex nuevo en la zona de trabajo ni colores que no cambien con el tema.
- **Don't** usar naranja como decoración: sólo para atención, pendiente o urgente.
- **Don't** usar rojo o verde fuera de estados y avisos.
- **Don't** volver al tablero oscuro genérico con acento amarillo.
- **Don't** usar nombres, marcas ni el pie del DAC: la guía aporta el lenguaje visual, la identidad es DakarCar.
- **Don't** usar `alert()`, `confirm()` ni ventanas nativas: toda confirmación va en la ventana del sistema y todo aviso en el toast.
- **Don't** cargar fuentes ni íconos desde un CDN, ni usar fuentes de íconos o emojis como íconos.
- **Don't** poner la etiqueta mayúscula de 10 px como antetítulo sobre un título de página.
- **Don't** dar esquinas rectas a un control ni bordes gruesos a una tarjeta.
