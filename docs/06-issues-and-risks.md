> **Histórico** · Las fechas, prioridades y estados siguientes corresponden al corte original. Consultar el [índice operativo](saneamiento/README.md).

# Incidencias y riesgos vigentes

## Corte operativo Work · 2026-12-07

WORK-00: base `9cea836c8e0d8cd81de21aeb063ee647bf3958b6` confirmada en origin/main, CI #790, Build #823, Pages #605 success; OBS-GATE de los tres workflows y laboratorio independiente correctos. #93 abierta; KEY-03 conserva aceptación. [Checkpoint Work](audits/2026-12-07-work-checkpoint.md). P1 ECO-FIXTURE-01 en preparación; no cambia el contador físico.
[Auditoría y cola de ejecución](audits/2026-12-07-work-handoff.md). Base 4f20547, CI #789 / Build #822 success, Pages #604 pendiente en consulta. KEY-03 OK, TT-06.5 abierto, ECO-CACHE-01 diseño solamente. Prioridad: fixtures y automatización Eco, corregir regresiones demostradas, agrupar aceptación física pendiente, continuar trabajo independiente sin falsear puertas. Esta referencia actualiza los cortes históricos TT-05 del registro y riesgos. No alterar prioridad ni datos privados. OBS-GATE obligatorio.


## Corte vigente TT-05 · 06-12-2026

**TT-05 · Plegado por celda — ACEPTADO (06-12-2026).** Pablo confirma en la wiki publicada el anclaje y los cinco grupos: originales (3), editoriales (4), mixto (4), largo (20), sin numeración (0); quedan visibles las observaciones sin número y no hay botón en el grupo sin números. Replegado estable. Base funcional `a323e79c8ffcff824cb229ad1f72979b4853a836`: [CI #700](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182695), [Build #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182693), [Pages #550](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182717) correctos; 333/333, cero fallos. [Banco publicado](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#tt05-banco-plegado). La prueba móvil espera la alerta real de solapamiento con límite de 2 s, sin eliminar la aserción.

**Contrato vigente:** en `foldMode=numbered` se pliega todo hijo con celda propia de numeración, sin importar procedencia ni formato; los hijos sin celda quedan visibles. No modificar plegado explícito de rama ni perfil clásico. La procedencia solo determina estilo y lectura: original negro negrita sobre transparente y legible; editorial blanco sobre negro y no legible. **TT-05 general sigue abierto:** siguiente, normalizar entrada/salida XMind: aceptar contadores automáticos nativos de entrada y materializar sus valores, formato y jerarquía; exportar ambas procedencias como celdas físicas editables, sin numeración automática de salida ni metadatos adicionales de procedencia; recuperar tipo por estilo en reimportación. Comprobar formatos alternativos y archivo guardado en Desktop, identidad, texto, estilos, recursos y jerarquía. No certificar esta normalización hasta pruebas reales; no repetir la aceptación de plegado. TT-06 lectura real después del cierre y autorización; OBS-GATE transversal, telemetría remota aplazada.

Los apartados anteriores se conservan como historial cuando discrepan de este corte.

## OBS-01 · 06-12-2026

La captura genérica no certifica layout/scroll ni errores anteriores a la carga del módulo. Informe acotado en memoria puede perderse al recargar: pedir copia antes. Códigos desconocidos no exportan mensajes libres. Beta pública únicamente voluntaria; GitHub Issues es público y requiere revisión previa, no confundir con recogida privada automática. Elegir destino, consentimiento, retención y revocación antes de cualquier envío remoto. [Contrato](45-observabilidad.md).

## TT05-UI-DOWNLOAD · 06-12-2026

Descarga no observada por Pablo; consola solo 404 favicon. No se diagnostica causa definitiva: el antiguo capturador no registraba errores en consola y el enlace temporal se revocaba pronto. Mantener enlace visible y trazado local; comprobar si se genera archivo o se rechaza edición. No recargar una edición sin descargar MDX. No subir originales privados.

## TT05-UI-IDENTITY · 06-12-2026

Incidencia reproducida a partir del MDX privado aportado: el espacio antes de `[numbering=…; id=ref-xm-…]` se eliminó al editar. La referencia literal seguía presente pero el parser no la reconocía. Se admite solo para anotación final vinculada con referencia explícita, no se asigna por posición. En modo vinculado seleccionar contenido sin identidad ni prefijo original. Pendiente aceptación de la corrección en navegador.

## TT-05 UI · 06-12-2026

Original queda en memoria (32 MiB comprimidos, límites internos de descompresión), no se envía al servidor. PMD vinculado exige original, edición fuera de alcance rechazada. Bundle se genera desde SHA fijo con lockfile y licencias; compilaciones de wiki necesitan Node 24 y acceso al repositorio público del núcleo para reproducirlo. Pendiente aceptación de descarga Safari/Desktop y formatos nativos no arábigos.

## TT-05 · 06-12-2026

PMD vinculado requiere original de SHA coincidente; cambios no soportados (topología, títulos enriquecidos, estilo, extensiones) rechazados. El puente no es todavía interfaz de importación/exportación. Verificar Desktop y mapeos nativos alternativos; no publicar piloto privado.

## Cierre TT-03.8 / TT-04 · 06-12-2026

Pablo confirma el 06-12-2026 que funciona la flotación del artículo 159 en FrameEjemplo (iPhone). TT-MOBILE-02 y TT-03.8/TT-04 cerradas por aceptación funcional: base `b6f8a75`, CI #669, Build #702 y Pages #519 correctos; 327 pruebas renderizadas. Siguiente tarea **TT-05 — round-trip oficial XMind ↔ PMD ↔ AstroXmind**, previa autorización. Mantener validación de guardado Desktop y formatos nativos pendientes; no adelantar TT-06. Las prioridades inferiores son históricas cuando discrepan.


## TT-MOBILE-02 · FrameEjemplo · 05-12-2026

Regresión comunicada por Pablo con captura del artículo 159 en iPhone: texto y número flotantes cortados bajo «En esta página». FrameEjemplo introduce un scrollport vertical de 70vh; el ensayo Chrome confirma ese contenedor, no reproduce iOS físicamente. En móvil se elimina el límite y se usa desplazamiento vertical de la página, conservando el horizontal propio de TreeTable. Los paneles acotados mantienen listeners directos y observación de geometría, sin depender de un rectángulo transformado potencialmente atrasado. Nueva regresión con HTML real de FrameEjemplo, scrollport y rectángulo simulado. Falta aceptación iPhone; TT-05 en espera.

## TT-03.8 / TT-04 · 05-12-2026

Discrepancia TS `docs/native-writer.md` corregida en `1995feb` con lista estricta explícita (sin relajar controles) y prueba de exportaciones de API instalada. Paquete instalación limpia comprobado localmente; CI remoto pendiente de cotejo. Selección de la celda numérica y su contenido corregida con regresión. Falta validar visualmente el nuevo ejemplo y mantener puerta Desktop/round-trip TT-05.

## Aceptación TT-03.7 · 05-12-2026

TT-03.7 aceptada en su alcance entregado. CI TS #650 no es verde: verify:package rechaza docs/native-writer.md, presente en package.json pero ausente de lista de verificación. Resolver coherencia sin ampliar publicación privada. Guardado Desktop y formatos automáticos alternativos sin evidencia.


## Actualización 05-12-2026

TT-MOBILE-01 cerrada: el usuario confirma representación correcta en iPhone y explica el solapamiento de barras en pantalla estrecha; conservar regresión del `nav` real. TT-03.7 sigue abierta para aceptación y formatos automáticos no arábigos. El puente TS conserva extensiones no mapeadas y emite diagnóstico; no deducir procedencia por prefijo, nombre o color.

## Incidencias abiertas · 05-12-2026

- TT-MOBILE-01: último cambio `5ce18d5` mide el límite visible de la barra superior/TOC; regresión automatizada verde. Comprobar Safari iPhone físico (tacto e inercia) y desplazamiento inicial al plegar. No dar por resuelto por CI.
- TT-03.7: riesgo de confundir enumeración literal y editorial, duplicar lectura o cambiar jerarquía. Mantener marcador y título original; formatos desconocidos requieren diagnóstico.
- TT-05/06/07: reversibilidad, audio y navegación continua aún sin aceptación integral; distinguir proyección pura de reproducción real.
- Pilotaje: enlaces entre hojas, guardado XMind, incremento sin duplicación y catálogo portátil requieren las puertas registradas. Mantener datos privados fuera de Pages.
- TREETABLE-AI-01: prompt provisional no demuestra estilo personal ni literalidad. Verificar evidencias, cobertura y casos ambiguos antes de incorporar.

[Auditoría y prioridades](audits/2026-12-05-state-handoff.md). Estados y orden anteriores son históricos.

## Auditoría vigente · H-ASTRO-01 · 30-11-2026

Base funcional integrada: [ad2d846](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67; base documental previa a esta auditoría: cebf41c. [Informe y hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-h-astro-01.md). Los estados, cifras y prioridades fechados inferiores son históricos cuando discrepan de esta sección.

NAV-01–08 publicados según registros; CTX-01–05 y ED-01–04C integrados, ED-05 con aceptación editorial registrada y simulación sintética; CALL-05 programa TAI 2025 LIBRE aceptado (202 nodos editoriales + raíz técnica, 192 IDs oficiales, 37 fragmentos según continuidad), revisión documental/CPS pendiente. Catálogo con plantilla v6, vista plana y plegable; falta aceptación privada integrada. Aurora H-AURORA-01 cerrada por aceptación del usuario, mantenimiento únicamente; #63 restaura lector, #64 selección en dos pasos, #65 corrige arranque de bucle, #67 test con citas. No certificar validaciones móviles ni integración IA externa. No extraer componentes todavía.

Orden vigente: (0) QA-BASE: confirmar CI/Build/Pages del SHA, ejecutar check/build y diagnosticar reconstrucciones; (1) IDX-01/UX-CONTEXTO-01: aceptación privada de catálogo y operaciones reversibles; (2) CALL-05 restante: fuentes/CPS; (3) TEM-01/02: corpus y conversión trazable; (4) PISTAS-01 y EXAM-01; (5) LINK-01; (6) TEST-01, evaluar reutilización de test Aurora sin modificarlo; (7) COVER-01, aceptación integral TAI 2025; (8) PROG-03, segunda convocatoria; (9) backlog autorizado, incluida evaluación de Eco/tarjetas; (10) DIST-01/02 al final. REUSE-01 transversal. No importar datos ni avanzar sin puertas de aceptación.

Evidencia de esta auditoría: historial de commits, documentación de continuidad, package.json y búsqueda de incidencias/PR abiertos (sin resultados). Consultas de estados y ejecuciones para ad2d846 no devolvieron resultados; no equivale a CI verde ni fallo. No se ejecutó build, no se comprobó Pages ni almacén privado en esta sesión. No modificar código ni datos privados en el cierre documental.

**Hito de continuidad H-TEM-01 (23-11-2026; reanudar 24-11):** base funcional `0758632`, CI/Build/Pages correctos y 123 pruebas principales locales; dos integraciones adicionales de reconstrucción fallan en el entorno temporal, pendiente diagnóstico. El expediente 2025 libre sigue en REVISION, con año/modalidad explícitos y CPS separado. Próximo trabajo PROG-01: definir esquema canónico del programa desglosado (YAML), conceptos permanentes, ocurrencias versionadas y asociaciones múltiples; Markdown anidado como vista editable. Después PROG-02, CALL-05 y PROG-03; no reiniciar ni importar datos hasta validar. Las prioridades anteriores son históricas. [Auditoría y criterios de aceptación](audits/2026-11-23-hito-temario.md).

Riesgos nuevos: F02 no contiene el documento completo; reinicio con CPS bloqueado; dos integraciones temporales no alcanzan las aserciones; el parser de PI no está validado con CPS. No confundir despliegue con aceptación funcional.

Actualización 22-11-2026: FrameEjemplo exige aislamiento por instancia y separación entre fuente de documento y práctica; no persistir prácticas ni clonar editores interactivos en la vista previa documental. Acciones móvil tiene corrección CSS publicada, pendiente aceptación en iPhone. [Auditoría](audits/2026-11-22-project-audit.md).

Contrastados el 18-11-2026 con main publicado 6734829. [Estado](04-project-status.md), [operación](19-operations-and-verification.md). Distinguir límites observados de funcionalidades planificadas; no reabrir como pendientes los errores corregidos.

| Área | Situación y tratamiento |
|---|---|
| Estado documental anterior | Auditoría del 18-11 concilia SHA, pruebas y entregas ya publicadas; evitar apéndices de estados incompatibles y mantener una referencia actual única |
| Editor contextual | Evitar duplicar semántica entre catálogo/modelo, modificación de rangos incorrectos, imports duplicados, pérdida de herencia, undo parcial y ejecución de MDX arbitrario. Validar con fixtures y navegador antes de integrar; [plan](28-contextual-component-editor.md). |
| Aislamiento TypeScript del laboratorio | Resuelto en la rama de robustez mediante tsconfig propio y un trabajo CI separado. Comprobar también la integración de TreeTable en la wiki |
| Parser de listas TreeTable | La candidata conserva todas las sublistas directas en orden. Plegado y numeración verificados en DOM con 504 nodos. Falta revisión visual de desplazamiento |
| Árbol vs referencias | Padre único/order para pertenencia; referencias cruzadas no crean hijos. Validación de ciclos/padres/IDs ya implementada |
| ID y URL | Identidad explícita estable; renombrar sigue resolviendo al reconstruir/renderizar. No existen redirecciones automáticas de URL antigua |
| Caché Markdown | Fallo de href antiguo corregido con resolución en MarkdownContent y regresión de dos builds; no retirar esa defensa |
| Reserva de IDs entre ramas | El bloqueo protege un registro local, no reservas distribuidas. Evitar colisiones al integrar y no reutilizar IDs publicados/retirados |
| Escala y locales | Relectura del registro por render y ámbito root locale; medir antes de prometer rendimiento multilingüe o árboles muy grandes |
| IDs repetidos y destinos ausentes | Validación de tabla/HTML real ya activa. Las exportaciones prefijan las anclas con el ID del documento |
| Retorno al origen | Restauración implementada en NAV-05 y limitada a la sesión de la pestaña |
| Impresión y offline | NAV-06 publicado. Revisar tablas anchas e impresión física en varios navegadores |
| Interacción visual | DOM no acredita scroll real, fullscreen nativo, móvil/táctil o revisión visual completa; mantener esa cobertura pendiente |
| Publicación automática | Push autorizado de main dispara workflows; Pages depende de su build, no del workflow CI independiente. Verificar ambos y HTTP |
| Auditoría informativa | Verde no significa cero avisos. Script analiza metadatos/avisos raíz; laboratorio necesita revisión propia |
| Licencia de raíz | Sin LICENSE versionado ni campo license en package.json auditado; no describir una certificación inexistente ni bloquear este encargo documental con trabajo de distribución |
| Scripts y fuentes históricas | Pandoc/Remark/galerías permanecen fuera del pipeline; no activarlos para instalar la versión vigente |
| PRs/ramas antiguos | #1, #2, #4 y #5 abiertos; no fusionar/cerrar ni atribuirles capacidades actuales automáticamente |
| Editor/StackBlitz | Copia aislada sin persistencia en la wiki ni sincronización automática con GitHub |

Corregidos y publicados: 404 por colección ausente, enlaces sin base, numeración reactivada con prefijo erróneo y URLs de referencias cacheadas tras renombrado y prefijos literales de order en navegación (10/30.30 → ordinales consecutivos). Summary/Boundary sigue pendiente. IDs locales, referencias a nodos y backlinks están publicados.

## Continuidad TT-05 · 2026-12-06 (16:55 CET)

Incidencia observada: exportación no permite elegir nombre. Requisito: nombre sugerido editable, extensión correcta y cancelación sin pérdida de edición. Hallazgo informado: regeneración de IDs internos del tema visual pese a conservar propiedades; investigar impacto antes de corregir. No afirmar certificación romana/alfabética ni aceptación Desktop.
