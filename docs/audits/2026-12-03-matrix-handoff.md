# Cierre y punto de partida Matrix · 03-12-2026

## Auditoría estática remota
AstroXmind main 7496f6fea762b6195daf25f0595dbfde83c816c9: CI, Wiki Build, Pages e índice completed/success ([CI](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46997271201), [Build](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46997271142), [Pages](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/46997271163)). No prueba visual propia ni build local. Laboratorio contiene siete ejemplos estáticos y 16 reglas/nueve estilos recuperados de v0.1; no réplica V3 ni componente. Usuario solicita revisar y priorizar componente real.

TS rama feature/aud-003-runtime-schema 8a48e3a: hoja canónica registra 01–05 completas, 06.1–06.4 verificadas (06.4: 221 tests, ocho workflows en c9a0422), 06.5 pendiente. No se reejecutan pruebas ni se certifica HEAD TS. Python referencia de solo lectura. Astro consumidor; no fusionar ni publicar npm.

## Tareas ordenadas
1. MATRIX-02A: crear Matrix.astro aislado, modelo tipado, CSS y fixture de 92.Reglas de formato (16 reglas, nueve estilos). Usar proyección compatible con native-matrix TS; no acoplar a TreeTable ni ejecutar reglas. Columnas declaradas, asociación por labels, vacíos, estilos de fila/celda, marcadores, accesibilidad, scroll móvil y tema oscuro. Sustituir demo estática por componente, mostrar fuente y resultado; conservar referencia anterior. Verificar build, CI, Pages y aceptación visual.
2. MATRIX-02B: ampliar catálogo de capacidades, comparar con V3 autorizado, cotejar estilos y marcadores, configuración/política/procedimientos; no publicar originales privados. Plegado/jerarquía solo si modelo lo admite; no inventar semántica.
3. MATRIX-01 / TS-CORE-06.5: escritor ZIP/JSON seguro, contrato PMD versionado, preservar IDs, recursos, extensiones y desconocidos. 06.4 transporte experimental ya disponible; no duplicar códec.
4. MATRIX-03 / TS-CORE-07: conformidad, round-trip de cuatro matrices, Desktop apertura/guardado, regresiones y seguridad de entradas.
5. TS-CORE-08: integración incremental Astro, API portable, compatibilidad Node/TS, adaptador y simulación antes de escritura; editor/preview y fuente única.
6. Motor declarativo de reglas, precedencia, herencia, keep/consume, procedimientos y simulación de temas; no ejecutar código arbitrario.
7. TS-CORE-09 seguridad final y 10 distribución npm tras aceptación; publicación NO-GO hasta entonces.
8. Backlog Astro: ECO-TREE-01, COVER-01, aceptación editorial residual y control estudio/Aurora según registros previos; preservar navegación, TreeTable, editor, identidades, catálogo y persistencia. CALL-05/IDX-01 aceptados (203 documentos, 33 temas); no equivale a COVER-01. TEM-RAW-01 (#70) piloto Constitución aplazado, no eliminado. No importar preguntas ni segunda convocatoria sin aceptación.

Alcance: actualización de documentación de control, no auditoría exhaustiva de todos los issues, ni revalidación funcional ni modificación de código. Revisar Actions del nuevo HEAD al reanudar. La prioridad Matrix visual es una rama de trabajo independiente del escritor; no declara cerradas fases TS pendientes.
