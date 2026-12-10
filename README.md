# AstroXmind

## Contratos PMD vigentes · PMD-AI-02B

[Perfil compacto TreeTable](docs/pmd-treetable-implemented.md) · [Manifiesto de sincronización](docs/pmd-contract-manifest.json) · [Protocolo IA](docs/pmd-ai-protocol.md). Motor documental y transporte nativo: [contrato del núcleo fijado](https://github.com/PabloGonzalezRuiz/xmind-md-ts/blob/4b61735b7f851df1230d6cac5fffc08238079626/docs/pmd-implemented-contract.md). No confundir sintaxis documental y lista compacta. `npm run pmd:check` verifica cambios de blobs locales y pin; revisión remota coordinada por commit. Candidato pendiente de CI de PR #189; no cambia el motor.

## Corte vigente TT-05 · 06-12-2026

**TT-05 · Plegado por celda — ACEPTADO (06-12-2026).** Pablo confirma en la wiki publicada el anclaje y los cinco grupos: originales (3), editoriales (4), mixto (4), largo (20), sin numeración (0); quedan visibles las observaciones sin número y no hay botón en el grupo sin números. Replegado estable. Base funcional `a323e79c8ffcff824cb229ad1f72979b4853a836`: [CI #700](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182695), [Build #733](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182693), [Pages #550](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47655182717) correctos; 333/333, cero fallos. [Banco publicado](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/#tt05-banco-plegado). La prueba móvil espera la alerta real de solapamiento con límite de 2 s, sin eliminar la aserción.

**Contrato vigente:** en `foldMode=numbered` se pliega todo hijo con celda propia de numeración, sin importar procedencia ni formato; los hijos sin celda quedan visibles. No modificar plegado explícito de rama ni perfil clásico. La procedencia solo determina estilo y lectura: original negro negrita sobre transparente y legible; editorial blanco sobre negro y no legible. **TT-05 general sigue abierto:** siguiente, normalizar entrada/salida XMind: aceptar contadores automáticos nativos de entrada y materializar sus valores, formato y jerarquía; exportar ambas procedencias como celdas físicas editables, sin numeración automática de salida ni metadatos adicionales de procedencia; recuperar tipo por estilo en reimportación. Comprobar formatos alternativos y archivo guardado en Desktop, identidad, texto, estilos, recursos y jerarquía. No certificar esta normalización hasta pruebas reales; no repetir la aceptación de plegado. TT-06 lectura real después del cierre y autorización; OBS-GATE transversal, telemetría remota aplazada.

Los apartados anteriores se conservan como historial cuando discrepan de este corte.

## Estado vigente · 05-12-2026

[Auditoría consolidada](docs/audits/2026-12-05-state-handoff.md) · [Hoja de ruta](docs/03-roadmap.md) · [Reanudación](docs/09-continuation.md). TreeTable TT-MOBILE-01 y TT-03.7 aceptadas; TT-03.8/04 en aceptación, TT-05 después. Los bloques de prioridad anteriores son históricos.

## Dirección vigente · TS-CORE · 02-12-2026

El usuario establece ocho fases en este orden: TS-CORE-01 conocimiento XMind, 02 reparación CI TypeScript, 03 inventario reutilizable AstroXmind, 04 parser PMD Python, 05 separación CLI/núcleo, 06 códec nativo, 07 conformidad, 08 integración progresiva. [Hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/xmind-md-ts/blob/73d445fbb9cf59698065ff3105b654c6ad933d2f/docs/ts-core-roadmap.md) y [laboratorio transferido](https://github.com/PabloGonzalezRuiz/xmind-md-ts/tree/73d445fbb9cf59698065ff3105b654c6ad933d2f/docs/research/xmind). Siete documentos copiados con igualdad de contenido y blob SHA verificada. TypeScript motor preferente; Python referencia; AstroXmind consumidor. G0.1–G0.3 conservados; G0.4–G0.7 se integran en TS-CORE-03/06, sin darlos por cerrados. Siguiente TS-CORE-02 tras sincronización documental. Mantener TreeTable, editores, navegación, identidades, catálogo y persistencia; programa aceptado solo lectura; TEM-RAW-01 aplazado. Este orden prevalece sobre prioridades históricas incompatibles. No modificar código ni datos privados en TS-CORE-01.


## Cierre de jornada 01-12-2026 · Reanudar 02-12-2026

[Auditoría de estado y plan de mañana](docs/audits/2026-12-01-end-of-day.md). Base auditada `a0a1942`: CI, Wiki Build y Pages completados con éxito según Actions; no se repitió compilación local ni aceptación visual. H-XMIND-01 cerrado documentalmente; Matrix y conversor pendientes de implementación. Primera tarea mañana: G0, inventariar código, ramas, versiones, pruebas y contratos de xmind-md, xmind-md-ts y AstroXmind; definir responsabilidades y plan de reutilización antes de MATRIX-01. No iniciar importaciones privadas ni reactivar TEM-RAW-01. Revisar estado de Actions del nuevo HEAD al reanudar. Las prioridades inferiores son históricas cuando discrepan.


## Continuidad vigente · 01-12-2026 · XM-COPY-01

Investigación nativa básica documentada; auditoría final 3.2.1–3.2.7 completada. [Hito H-XMIND-01](docs/audits/2026-12-01-h-xmind-01.md): cierre documental de la investigación básica; siguiente G0 antes de implementar MATRIX-01. Consultar [laboratorio](docs/xmind-native-research.md), [catálogo JSON](docs/xmind-json-property-catalog.md), [identidad](docs/xmind-copy-identity-contract.md), [requisitos](docs/xmind-pmd-converter-requirements.md) y [riesgos](docs/xmind-research-limitations.md). Son contratos propuestos y evidencia empírica, no implementación certificada.

Orden vigente: cerrar auditoría documental, G0 (contrastar PMD y repositorios conversores, inventario de empaquetado y seguridad), MATRIX-01/G1 (códec y fixtures sintéticos), MATRIX-02/G2 (renderizador y aceptación visual), MATRIX-03/G3 (round-trip y guardado Desktop), G4 (ampliación a documento completo según alcance), G5 (motor de reglas/procedimientos e integración controlada). Primer caso visual: 92.Reglas de formato. Mantener TreeTable sin regresiones. No escribir catálogo aceptado ni publicar originales privados. TEM-RAW-01 queda aplazado, no eliminado. Este orden prevalece sobre todas las prioridades históricas inferiores; conservar su evidencia. No declarar CI, Pages, build o reversibilidad comprobados por cambios documentales.


**Investigación técnica reutilizable:** [Laboratorio de interoperabilidad XMind](docs/xmind-native-research.md) — experimentos, resultados, reproducción y pruebas pendientes.

## Auditoría vigente · H-ASTRO-01 · 30-11-2026

Base funcional integrada: [ad2d846](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67; base documental previa a esta auditoría: cebf41c. [Informe y hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-h-astro-01.md). Los estados, cifras y prioridades fechados inferiores son históricos cuando discrepan de esta sección.

NAV-01–08 publicados según registros; CTX-01–05 y ED-01–04C integrados, ED-05 con aceptación editorial registrada y simulación sintética; CALL-05 programa TAI 2025 LIBRE aceptado (202 nodos editoriales + raíz técnica, 192 IDs oficiales, 37 fragmentos según continuidad), revisión documental/CPS pendiente. Catálogo con plantilla v6, vista plana y plegable; falta aceptación privada integrada. Aurora H-AURORA-01 cerrada por aceptación del usuario, mantenimiento únicamente; #63 restaura lector, #64 selección en dos pasos, #65 corrige arranque de bucle, #67 test con citas. No certificar validaciones móviles ni integración IA externa. No extraer componentes todavía.

Orden vigente: (0) QA-BASE: confirmar CI/Build/Pages del SHA, ejecutar check/build y diagnosticar reconstrucciones; (1) IDX-01/UX-CONTEXTO-01: aceptación privada de catálogo y operaciones reversibles; (2) CALL-05 restante: fuentes/CPS; (3) TEM-01/02: corpus y conversión trazable; (4) PISTAS-01 y EXAM-01; (5) LINK-01; (6) TEST-01, evaluar reutilización de test Aurora sin modificarlo; (7) COVER-01, aceptación integral TAI 2025; (8) PROG-03, segunda convocatoria; (9) backlog autorizado, incluida evaluación de Eco/tarjetas; (10) DIST-01/02 al final. REUSE-01 transversal. No importar datos ni avanzar sin puertas de aceptación.

Evidencia de esta auditoría: historial de commits, documentación de continuidad, package.json y búsqueda de incidencias/PR abiertos (sin resultados). Consultas de estados y ejecuciones para ad2d846 no devolvieron resultados; no equivale a CI verde ni fallo. No se ejecutó build, no se comprobó Pages ni almacén privado en esta sesión. No modificar código ni datos privados en el cierre documental.

## H-AURORA-01 · Cierre de fase (30-11-2026)

Fase Aurora aceptada por el usuario y congelada funcionalmente. Base de código: [`ad2d846`](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67. No introducir nuevas funcionalidades ni refactorizar Aurora en este cierre. [Acta y criterios de reutilización](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-hito-aurora.md). La hoja de ruta general de AstroXmind conserva sus prioridades; la extracción de componentes Aurora queda aplazada hasta autorización expresa.

**Hito de continuidad H-TEM-01 (23-11-2026; reanudar 24-11):** base funcional `0758632`, CI/Build/Pages correctos y 123 pruebas principales locales; dos integraciones adicionales de reconstrucción fallan en el entorno temporal, pendiente diagnóstico. El expediente 2025 libre sigue en REVISION, con año/modalidad explícitos y CPS separado. Próximo trabajo PROG-01: definir esquema canónico del programa desglosado (YAML), conceptos permanentes, ocurrencias versionadas y asociaciones múltiples; Markdown anidado como vista editable. Después PROG-02, CALL-05 y PROG-03; no reiniciar ni importar datos hasta validar. Las prioridades anteriores son históricas. [Auditoría y criterios de aceptación](docs/audits/2026-11-23-hito-temario.md).

Wiki técnica Astro/Starlight/MDX con TreeTable y navegación documental por identidad estable. Base funcional auditada: `da19c5ba05c5ab2fd12353c3f86e22c49fedd78e` (19-11-2026).

- [Wiki](https://pablogonzalezruiz.github.io/AstroXmind/)
- [Navegación y demostración](https://pablogonzalezruiz.github.io/AstroXmind/navegacion/)
- [Serie de artículos](https://pablogonzalezruiz.github.io/AstroXmind/pruebas-jerarquia/serie/)
- [TreeTable](https://pablogonzalezruiz.github.io/AstroXmind/componentes/tree-table/)
- [Guía Astro](https://pablogonzalezruiz.github.io/AstroXmind/clases-astro/)
- [Laboratorio](https://pablogonzalezruiz.github.io/AstroXmind/laboratorio-componentes/)

Once páginas técnicas/de prueba, catorce referencias y demostraciones Resultado/Código. No se publica temario ni normativa. Migas arriba, árbol lateral y DocumentNavigator al pie; los artículos pueden compartir carpeta y pertenecer a distintas profundidades lógicas. Una rama se mueve cambiando su parent.

TreeTable soporta clases por nivel/nodo, numeración/tiered heredables, start local, plegado/folded, IDs locales y fullscreen centrado con scroll. NAV-01 a NAV-08 publicados. Editor MD/MDX con guardado GitHub, sincronización, TreeTable inline y teclado disponibles.

## Documentación completa

| Tema | Entrada |
|---|---|
| Índice y orden de lectura | [docs/README.md](docs/README.md) |
| Arquitectura y módulos | [Arquitectura completa](docs/02-architecture.md) |
| Instalar/reconstruir desde cero | [Manual de instalación limpia](docs/10-manual-reconstruccion.md) |
| Todo lo hecho desde el proyecto vacío | [Historia](docs/18-development-history.md) y [222 commits](docs/history/commits-through-2cdba36.md) |
| Estado, tareas y prioridades | [Estado](docs/04-project-status.md), [tareas](docs/05-task-register.md), [hoja de ruta](docs/03-roadmap.md) |
| Reanudar el trabajo | [Prompt maestro](docs/00-master-prompt.md) y [continuidad](docs/09-continuation.md) |
| Pruebas, CI/CD y recuperación | [Operación](docs/19-operations-and-verification.md) |

**Prioridad actual (23-11-2026):** gestión documental privada, según [continuidad](docs/09-continuation.md) y [hoja de ruta](docs/03-roadmap.md). Menú autorizado por GitHub, alta por nombre y por año, y asistente de 2025 hasta F00 (registro del original PDF, metadatos, renombrado y enlace protegido). Parar para aceptación antes de continuar. No exponer contenido privado ni credenciales. Las prioridades anteriores quedan aplazadas.

## Desarrollo local

Usar Node.js 22 como CI. Desde un checkout del SHA deseado:

```sh
npm ci --no-audit --no-fund
npm run check
npm run build
npm run test:references:rebuild
npm run dev
```

Abrir la URL anunciada por Astro con /AstroXmind/. El laboratorio es otro paquete con lockfile propio; prepararlo después de la raíz según el manual. Su check de TypeScript aún puede alcanzar archivos raíz, limitación documentada. La wiki importa la única implementación TreeTable de examples/astro-component-lab. StackBlitz es una copia sin sincronización automática con GitHub.

La [auditoría vigente](docs/audits/2026-11-22-project-audit.md) concilia estado y prioridades. Summary/Boundary aplazados; la distribución de biblioteca es el último hito. GitHub/historial y la wiki actual son públicos. Las auditorías históricas se conservan.
