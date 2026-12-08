---
version: 1
slug: "public-index-html"
primary_target: "public/index.html"
related_targets: []
---

## Scope

public/index.html — app completa del taller (todas las páginas: dashboard, novedades, vehículos, clientes, seguimiento, entregas, calendario, stock, y sus ventanas). Modo: Operate. Restyle a un mundo fijado por el usuario (Guía de diseño DAC); build code-led.

## Audience and task

Personal del taller, PC y celular por igual. Leer de un vistazo el estado de cada auto y a quién se le reclama; cargar y editar rápido.

## Direction contract

THESIS: La app adopta la Guía DAC tal cual: azul para recorrer (barra lateral y superior en azules de identidad), claro para trabajar (superficies blancas sobre celeste). Rechaza el tablero oscuro genérico con acento amarillo que tenía.

OWN-WORLD: Roles de color (fondo #f0f7ff, superficie #fff, texto #01002a, título #010158, acento #0369a1, principal #010158) con modo oscuro pizarra azulada (#0b1220/#141d2f/#e2e8f0/#7dd3fc/#0284c7). Barra y menú lateral con degradado añil (#0c0c46→#0e0c52→#0c1a54). Poppins local 300–700. Contenedores 16 px, botones píldora, íconos en círculo de 32 px, campos 12 px de 42 px de alto. Naranja #fa623c solo para atención/pendiente; rojo y verde solo en estados y avisos.

STORY: El usuario entra, ve en el dashboard qué autos esperan seguro y qué recordatorios vencen; en Vehículos busca por patente o siniestro y ve compañía cliente y tercero; actúa con un botón principal por pantalla.

FIRST VIEWPORT: Barra superior añil de 64 px con marca DAKAR CAR (acento celeste), campana y el interruptor de tema; menú lateral añil a la izquierda (se oculta en celular); área de trabajo celeste con título de página 30 px/600 en añil, subtítulo, botón principal «Agregar» con el punto que se expande, y debajo las tarjetas de estado y la tabla en superficie blanca.

FORM: Mundo fijado por el usuario (Guía DAC), no sorteado; seed: none (unavailable). Movimiento firma: ventanas que entran creciendo de desenfocadas a nítidas y salen más rápido; avisos abajo a la derecha con barra de progreso de 6 s; cambio de tema con fundido de 350 ms.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints

- Tabler local (no Lucide). Tono «usted». Sin alert()/confirm(). Todo local, sin CDN.
- Mantener todas las funciones, ids y comportamiento existentes.
