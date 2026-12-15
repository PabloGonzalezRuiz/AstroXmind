# Operación, pruebas, CI/CD y recuperación

[Arquitectura y controles actuales](work-clean.md) · [Plan vigente](ROADMAP.md)

## Auditoría histórica · H-ASTRO-01 · 30-11-2026

Base funcional integrada: [ad2d846](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/ad2d8461d1b48b9cfa11b59da24ea08d2b6c0398), PR #67; base documental previa a esta auditoría: cebf41c. [Informe y hoja de ruta canónica](https://github.com/PabloGonzalezRuiz/AstroXmind/blob/main/docs/audits/2026-11-30-h-astro-01.md). Los estados, cifras y prioridades fechados inferiores son históricos cuando discrepan de esta sección.

NAV-01–08 publicados según registros; CTX-01–05 y ED-01–04C integrados, ED-05 con aceptación editorial registrada y simulación sintética; CALL-05 programa TAI 2025 LIBRE aceptado (202 nodos editoriales + raíz técnica, 192 IDs oficiales, 37 fragmentos según continuidad), revisión documental/CPS pendiente. Catálogo con plantilla v6, vista plana y plegable; falta aceptación privada integrada. Aurora H-AURORA-01 cerrada por aceptación del usuario, mantenimiento únicamente; #63 restaura lector, #64 selección en dos pasos, #65 corrige arranque de bucle, #67 test con citas. No certificar validaciones móviles ni integración IA externa. No extraer componentes todavía.

Orden en el corte histórico: (0) QA-BASE: confirmar CI/Build/Pages del SHA, ejecutar check/build y diagnosticar reconstrucciones; (1) IDX-01/UX-CONTEXTO-01: aceptación privada de catálogo y operaciones reversibles; (2) CALL-05 restante: fuentes/CPS; (3) TEM-01/02: corpus y conversión trazable; (4) PISTAS-01 y EXAM-01; (5) LINK-01; (6) TEST-01, evaluar reutilización de test Aurora sin modificarlo; (7) COVER-01, aceptación integral TAI 2025; (8) PROG-03, segunda convocatoria; (9) backlog autorizado, incluida evaluación de Eco/tarjetas; (10) DIST-01/02 al final. REUSE-01 transversal. No importar datos ni avanzar sin puertas de aceptación.

Evidencia de esta auditoría: historial de commits, documentación de continuidad, package.json y búsqueda de incidencias/PR abiertos (sin resultados). Consultas de estados y ejecuciones para ad2d846 no devolvieron resultados; no equivale a CI verde ni fallo. No se ejecutó build, no se comprobó Pages ni almacén privado en esta sesión. No modificar código ni datos privados en el cierre documental.



Referencia: main publicado 673482972c81e17438f6aa1ed77442ad99db0f2d, contrastado el 18-11-2026. [Instalación limpia](10-manual-reconstruccion.md), [arquitectura](02-architecture.md) e [historia](18-development-history.md).

## 1. Comandos y alcance real

| Comando raíz | Qué hace | Qué no demuestra |
|---|---|---|
| npm ci | Instala exactamente el lockfile, incluidas herramientas de desarrollo | No actualiza ni corrige avisos por sí mismo |
| npm run navigation:check | Reconstruye/valida árbol y muestra preorden | No valida fragmentos del HTML renderizado |
| npm run navigation:id | Reserva un ID en el ledger | No crea una página; sí modifica una fuente versionada |
| npm run test:navigation | Pruebas de navegación, referencias y ordenación | No renderiza páginas en navegador real |
| npm run check | Árbol, arquitectura, catálogo, editor, estudio, semántica, seguridad y astro check | No despliega |
| npm run build | Astro build, validación de HTML, registro y pruebas renderizadas | No ejecuta automáticamente test:references:rebuild |
| npm run test:references:rebuild | Prueba adicional de dos builds con caché/renombrado en copia temporal | No mueve los archivos del checkout de trabajo |
| npm run test:navigation:ordering | Integración Astro con order opcional/duplicado y fechas distintas por 1 ms | No corre en CI habitual |
| npm run dev | Servidor local con actualización de fuentes | No publica ni guarda cambios de usuarios remotos |
| npm run preview | Sirve dist para inspección local | No reconstruye dist ni despliega |

Para main 6734829, check/build ejecuta 63 pruebas. Las dos integraciones opcionales se ejecutan aparte. No describir las pruebas DOM como capturas visuales o validación de dispositivos.

## 2. Instalación raíz y laboratorio

Desde `examples/astro-component-lab`, ejecuta `npm ci`, `npm run check` y `npm run build`. El tsconfig y lockfile propios permiten ejecutar estos comandos sin instalar el paquete raíz. El trabajo `component-lab` hace esta comprobación en CI.

El análisis TypeScript anterior podía alcanzar el middleware de la wiki si se ejecutaba desde el laboratorio. El tsconfig local limita la comprobación al proyecto del laboratorio; la wiki sigue comprobando su importación de TreeTable con el check y el build raíz.

## 3. Workflows existentes

| Archivo | Disparador/ámbito | Salida y permisos relevantes |
|---|---|---|
| ci.yml | push a main/test/remark-directive, PR y manual | Node 24 (laboratorio 22), [validación por alcance](performance.md); contents:read |
| wiki-ci.yml | main, PR y manual | PR ligera, manual completo, main consume el sitio validado. Lectura de contenidos y Actions |
| wiki-pages.yml | main y manual | Artefacto validado, comprobación de rutas y despliegue; pages:write/id-token:write, contents:read |
| ci-run-index.yml | workflow_run de CI completado, push en main | Escribe ci/latest-run.json en automation/ci-run-index; contents:write |
| dependency-audit.yml | main cuando cambian dependencias/script/workflow, o manual | npm audit + resumen Python, artefacto ast-003-5-dependency-audit; contents:read |
| dependency-audit-index.yml | Auditoría completada en main | Índice en automation/ci-run-index; contents:write |
| security-upgrade-candidate.yml | Rama security/ast-003-5-dependency-upgrade y manual | Validación de candidata; puede versionar su lockfile en esa rama |
| security-upgrade-run-index.yml | Validación candidata completada en rama de seguridad | Índice en automation/ci-run-index; contents:write |

No ejecutar la candidata de seguridad ni fusionar su PR como efecto secundario de documentar. Los índices son una ayuda para localizar runs, no sustituyen consultar resultado/SHA de la ejecución real. No añadir sondeos periódicos/automatizaciones si no se han pedido.

## 4. Pipeline de publicación

```mermaid
flowchart TD
  A["Push autorizado de main"] --> B["CI: check y build"]
  A --> C["Wiki Build: artefacto"]
  A --> D["Pages: build y comprobaciones"]
  D --> E["Pages: deploy github-pages"]
  E --> F["Comprobación HTTP/HTML/JSON"]
  B --> G["Evidencia por SHA"]
  C --> G
  F --> G
```

Los tres workflows son independientes. Pages deploy depende de su propio build, no de la conclusión de CI en otro workflow. Verificar ambos; no afirmar que CI aprobó antes de desplegar salvo que se haya comprobado esa secuencia.

Pages verifica las cuatro rutas técnicas originales y ausencia de antiguas salidas tabulator/markmap/bloque-1. El registro de navegación y las pruebas de build validan también las nuevas páginas. Pagefind y sitemap se generan durante build. El artefacto de Wiki Build y el de Pages no son una release.

El alojamiento es público. No hay login ni restricción de lectura por hacer privado otro documento. docs/ no se publica como páginas de la wiki, pero está en el repositorio público. Los cambios en main pueden activar despliegue: requieren aprobación aplicable.

## 5. Evidencia de la versión actual

| Evidencia | SHA y resultado |
|---|---|
| [CI 44283004103](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/44283004103) | 6734829 · completed/success |
| [Wiki Build 44283004073](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/44283004073) | 6734829 · completed/success |
| [Pages 44283004226](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/44283004226) | 6734829 · completed/success |
| Auditoría informativa 44109296600 | f927296 · informe previo; no ejecutado de nuevo sobre f3e2259 |
| HTTP del 18-11 | Navegación y panel NAV-07 publicados. La comprobación histórica de diez páginas aparece en las auditorías. |

[Demostración](https://pablogonzalezruiz.github.io/AstroXmind/navegacion/), [serie](https://pablogonzalezruiz.github.io/AstroXmind/pruebas-jerarquia/serie/), [navigation.json](https://pablogonzalezruiz.github.io/AstroXmind/navigation.json), [references.json](https://pablogonzalezruiz.github.io/AstroXmind/references.json).

Esta tabla corresponde a ese SHA; al avanzar main, consultar nuevas ejecuciones. No reutilizar un run verde de una versión anterior como evidencia del cambio nuevo.

## 6. Auditoría y límites de cobertura

El workflow raíz captura npm audit --json aunque informe vulnerabilidades. El script Python cuenta metadatos del lockfile raíz y escribe report.md; no resuelve dependencias ni hace revisión legal. El lockfile del laboratorio necesita revisión separada. La raíz no tiene un archivo LICENSE versionado ni campo license en package.json en la revisión auditada: conservarlo como punto de inventario por consolidar antes de distribuir, sin declarar que el informe ya lo certificó.

Las pruebas comprueban árbol, orden, ciclos, borradores, IDs, rutas, reservas, enlaces/fragmentos, código raw excluido, HTML final y DOM de celdas/pestañas/foco. Los builds negativos anteriores comprobaron destino eliminado, ID repetido e ID de tabla repetido, restaurando después las fuentes.

jsdom ejecuta los bundles compilados reales de TreeTable/Starlight Tabs, pero no tiene layout real. La prueba de reconstrucción copia fuentes a un temporal y enlaza node_modules, conserva caché entre builds y renombra solo el documento destino. Los paquetes de prueba no se envían como aplicación de cliente.

Pendiente de revisión visual completa: móvil/táctil, navegación por teclado, scroll real de tablas grandes, fullscreen nativo y tamaños extremos. Chromium no pudo arrancar en la validación previa por restricciones del entorno; no atribuir a DOM una cobertura de navegador que no existe.

## 7. Recuperación y diagnóstico

Trabajar desde un checkout limpio de SHA, sin reset destructivo del trabajo del usuario. dist y caché son regenerables; fuentes, ledger y lockfiles son la base reproducible. No editar navigation.json/references.json generados para corregir una fuente inválida.

Cuando falla build: leer el primer error relevante, contrastar frontmatter/IDs/imports/base, corregir la fuente dentro del alcance autorizado y repetir solo las comprobaciones afectadas. No desactivar validación para que pase ni activar prototipos viejos por accidente. Ante diferencia de ruta cacheada, mantener la resolución de MarkdownContent y su regresión.

Un rollback remoto modifica main y despliega de nuevo: necesita autorización explícita. El respaldo a4ea186 es histórico; el punto reproducible actual es 6734829. Conservar ramas/PR antiguos y auditorías salvo instrucción expresa. Para publicación de una corrección, crear resultado revisable en rama, mostrar evidencia y solicitar aprobación si todavía no existe.

## Comando adicional de la rama de ordenación

npm run test:navigation:ordering ejecuta una compilación real en copia temporal con order omitido/duplicado y created/modified declaradas en YAML, con milisegundos. La rama suma 41 pruebas de dominio/referencias y 15 HTML/DOM, más las dos integraciones explícitas (ordenación y renombrado/cache): 58. Es una ampliación de NAV-02 publicada, y no modifica los workflows. El índice derivado es schemaVersion:2; el ledger/generador sigue sin fechas de comparación. [Contrato](20-navigation-ordering.md).
