# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personal del taller de chapería y pintura DakarCar. Lo usan por igual desde la PC de la oficina (alta de vehículos y clientes, seguimiento de aseguradoras) y desde el celular en el taller (consultar estado de un auto, retirar materiales del stock).

## Product Purpose

Sistema de gestión interno del taller: registrar vehículos y clientes, seguir cada siniestro con la compañía del cliente y la del tercero, recordar a quién reclamar y cuándo, coordinar entregas y llevar el stock de materiales. Éxito: ningún auto se queda trabado con una aseguradora sin que alguien lo note.

## Operating Context

- Flujo de un vehículo: ingresado → en proceso / esperando seguro → con orden de trabajo → reclamar franquicia / facturado / rechazado → listo → entregado.
- Seguimiento con aseguradoras: recordatorio automático a los 2 días hábiles; un auto con 15 días o más se marca urgente.
- Stock: categorías e ítems, retiros registrados por empleado.
- Calendario de eventos del taller.

## Capabilities and Constraints

- Express + Supabase; frontend en un único `public/index.html` sin framework.
- Fechas en zona `America/Argentina/Buenos_Aires`.
- Sin login todavía (pendiente).

## Brand Commitments

- Nombre: DakarCar (taller de chapería y pintura).
- Lineamiento visual obligatorio: la "Guía de diseño DAC" que aportó el usuario (paleta de azules con acento celeste, roles de color con modo claro/oscuro, Poppins local, redondeos 16 px / píldora / círculo / 12 px, curva `cubic-bezier(.22,1,.36,1)`, nada de `alert()`/`confirm()`, todo servido localmente). Del DAC se toma el lenguaje visual, no su identidad institucional: no se usan sus nombres ni su pie.
- Íconos: Tabler, servido localmente (decisión del usuario, en lugar de Lucide).
- Textos en español rioplatense con tono formal de «usted», sin voseo.

## Product Principles

1. El estado de cada auto y a quién se le reclama se lee de un vistazo.
2. Igual de usable en la PC de la oficina que en el celular del taller.
3. Herramienta de trabajo: sobria, rápida, sin adornos que distraigan.
