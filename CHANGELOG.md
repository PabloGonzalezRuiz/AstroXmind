# Changelog

## TT-03.8 / TT-04 · 05-12-2026

Corrección de empaquetado TS; selección y resaltado conjuntos de número y contenido; documentación de perfiles, procedencia y lectura; prácticas de FrameEjemplo para artículo 159 y enumeraciones mixtas. Cotejo automático de literal 159. Pruebas locales correctas y aceptación visual pendiente.

## TT-03.7 · 05-12-2026

TT-MOBILE-01 aceptada por Pablo. Primera implementación de procedencia original/editorial, celda y lectura diferenciadas, catálogo e inspector; laboratorio de enumeraciones mixtas. Puente experimental nativo y XRB v0.4; aceptación Desktop y formatos automáticos alternativos pendientes.

## Corte de estado · 05-12-2026

Base funcional `5ce18d5`: integración TT-03.1–03.6, perfil estudio, numeración independiente, plegado selectivo, inspector y laboratorio V14; correcciones de flotabilidad Chrome y límite TOC móvil. CI, Build y Pages correctos. Pendiente aceptación iPhone, TT-03.7 y continuidad. [Auditoría](docs/audits/2026-12-05-state-handoff.md).

## H-TEM-01 · Auditoría de cierre — 23-11-2026

Base funcional 0758632: separación de convocatorias por año/modalidad, alta independiente, cabecera explícita LIBRE/PI, expediente PDF y CPS separados. CI/Build/Pages correctos; 123 pruebas principales locales correctas; dos integraciones de reconstrucción temporal fallan y quedan registradas. Prioridad PROG-01: contrato de programa desglosado y correspondencias múltiples entre versiones. No se modifican datos ni código funcional en el cierre. [Auditoría](docs/audits/2026-11-23-hito-temario.md).

## Auditoría documental — 22-11-2026

Main b78362d con corrección de Acciones móvil y FrameEjemplo v1 publicado. CI/Pages correctos, 101 pruebas locales correctas. FRAME-02 planificado (editor arriba, render debajo, etiqueta compacta en edición documental), pendiente de implementación y autorización. No se crea release ni se modifica código.

## FrameEjemplo — 19-11-2026

Banco de pruebas reutilizable con catálogo derivado de directorios, selección inicial configurable, cambio de ejemplo durante la ejecución, confirmación de descarte, reset del ejemplo activo y editor contextual compartido. Los diez ejemplos TreeTable conservan sus originales de solo lectura. Se mantienen prácticas aisladas sin guardado GitHub y descarga Markdown. Documentación: `docs/29-frame-ejemplo.md`.

## Corrección de numeración de navegación — 17-11-2026

Order determina ordenación y deja huecos para insertar documentos; el número visible se calcula consecutivamente por grupos distintos en cada padre. 10/20/30 → 1/2/3; 10/10/30 → 1/1/2. Se conserva desempate por fecha YAML, pendientes sin número y numeración heredada. Regresiones explícitas del árbol real y sus etiquetas HTML. Publicación autorizada por el usuario, sin PR/release ni nuevas dependencias.


## Navegación: orden opcional y fechas YAML — 17-11-2026 (integración autorizada)

Order puede omitirse: pendientes al final, por fecha YAML created o fallback modified, con milisegundos y zona explícitos. Numeración heredada solo para órdenes explícitos; duplicados comparten número; raíz neutra y corte de prefijo tras padre sin order. NavigationLabel centraliza los controles. Índice schemaVersion:2. Sin timestamps inferidos, cambios al ledger ni dependencias nuevas. Publicación autorizada después de validar 58 pruebas, sin PR/release. Documentación integral anterior incluida y contratos actualizados.


## Documentación integral — 17-11-2026 (rama documental)

Arquitectura completa por módulos y flujos, instalación limpia/reconstrucción de SHA, operación/CI/CD, historia de evolución y registro enlazado de los 222 commits hasta 2cdba36. Estado, riesgos, tareas, continuidad y prompt maestro alineados con la publicación real. Repetición de instalación/pruebas raíz y laboratorio; registrado el aislamiento TypeScript pendiente del laboratorio. Sin cambios funcionales, despliegue, PR ni release en este encargo.

## NAV-01/02/03 publicados — 17-11-2026

Main 2cdba361920b58a5002faa063e46660f22ff36ef: identidades/árbol documental, navegación contextual, DocumentNavigator y referencias estables a documentos/apartados/nodos. Demo con Resultado/Código y serie de artículos en carpeta plana. Diez páginas y catorce referencias verificadas, CI/Build/Pages correctos. Sin PR ni release. Los apartados inferiores conservan el estado histórico previo a publicar.


## NAV-01 — 17-11-2026 (rama, no publicado)

Árbol documental por YAML con ID neutro, parent y order; registro de IDs emitidos/generador; índice validado y JSON derivado durante build. Metadatos de las cuatro páginas sin cambios de URL. Pruebas de carpeta plana, movimientos de rama, ciclos y reserva de IDs.

## Planificación — 17-11-2026

Fase Navegación AST-034 como primera prioridad: NAV-01 árbol/identidad, NAV-02 contexto, NAV-03 referencias, NAV-04 backlinks, NAV-05 retorno, NAV-06 impresión/descarga, NAV-07 panel/vista previa y NAV-08 grafo opcional. Implementación pendiente de autorización por paso. Biblioteca AST-027 conserva último lugar. Documentación operativa consolidada sin cambiar código ni publicación.

## Publicado — 16/17-11-2026

TreeTable MDX/laboratorio; clases, numeración/start, plegado/folded; pestañas Resultado/Código; reinicio de ruta al reactivar bajo padre sin número; fullscreen centrado con scroll. Base de esta planificación: 5f1a33f.

No se crea una release con este cambio.
