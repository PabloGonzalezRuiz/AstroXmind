# WORK-CLEAN A–G · 15 de diciembre de 2026

Punto de recuperación previo en [19813ea](https://github.com/PabloGonzalezRuiz/AstroXmind/commit/19813eaeb3d5ea342323f270fe4388e49215906c). El [registro de la PR 225](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/225) identifica los commits y controles de salida. La [hoja de ruta](ROADMAP.md) conserva las prioridades.

## A–B · Inventario y limpieza

| Medición | Antes | Después |
|---|---:|---:|
| Dependencias directas de ejecución / desarrollo | 15 / 5 | 14 / 5 |
| Paquetes instalados en Linux con Node 24 | 509 | 507 |
| Sugerencias de Astro | 20 | 0 |
| Revisiones Git implementadas en OBS y semántica | 2 | 1 |
| Preparaciones del motor verificado en calibración | 6 | 1 |
| Implementaciones de render Markdown GFM en src/lib | 3 | 1 |
| Construcciones SSR por TreeTable | 3 | 2 |
| Declaraciones CSS por selector en tree-table.css | 643 | 634 |
| Propiedades finales por selector y contexto CSS analizado | 632 | 632 |
| Documentos Markdown con comprobación de enlaces en work.mjs | 5 | 28 |
| Pruebas en npm run check | 266 | 271 |

Se rastrearon 273 archivos iniciales de código y estilos versionados fuera de public y src/content. Sin duplicados íntegros por contenido. Se retiró remark-directive 4 de la raíz tras comprobar usos y dependencias. Se mantiene la versión transitiva de Starlight. El lockfile elimina dos paquetes sin actualizar versiones. Se preservan recursos, prototipos históricos y contratos. La ausencia de una importación directa por sí sola no acredita que un script esté en desuso.

## C–D · Responsabilidades compartidas

- [GFM](../src/lib/markdown-gfm.mjs) renderiza para el editor, la validación de transformaciones y el laboratorio. [PMD](../src/lib/pmd-rows.mjs) interpreta cercas y saltos explícitos. Las exportaciones públicas previas permanecen accesibles.
- [Celdas XMind](../src/lib/xmind-cells.mjs) concentra orden numérico, títulos, descriptores y contadores. El exportador admite espacios exteriores al comprobar la etiqueta. El contrato experimental mantiene su validación estricta. El parche sólo opera sobre copias temporales en CI. Las expectativas independientes de pruebas se conservan.
- [TreeTable](../examples/astro-component-lab/src/components/TreeTable.astro) calcula una vez cada perfil y reutiliza el seleccionado. Eco conserva los últimos valores de la cascada. Se compararon mapas estáticos de propiedades por selector y contexto, sin atribuirles aceptación física.
- [Motor de laboratorio](../experiments/phase1/calibration/verified-lab-core.mjs) comprueba receta, plataforma, licencias y SHA antes de la carga. El escritor histórico de TT-05 conserva sus IDs y su política de marcadores. Cambiarla exige los controles de XM-BASELINE-01.

El comando `npm run audit:architecture` enumera las dependencias relativas con extensión JS, MJS o TS explícita, incluida la entrada. No estima tamaño de red ni resuelve aliases o rutas calculadas.

| Entrada | Antes | Después |
|---|---:|---:|
| tt05-bridge.mjs | 25 | 12 |
| tt-native-create.mjs | 25 | 12 |
| semantic-lab-xmind.mjs | 9 | 8 |
| modern.mjs | 11 | 10 |

## E–G · Regresiones, controles y recuperación

Ejecutar desde la raíz con Node 24. `npm run check:fast` revisa históricos y enlaces locales simples. `npm run check` incluye [arquitectura](../tests/architecture.test.mjs), ciclos en src/lib, separación de experimentos, unicidad de TreeTable y límites de numeración. `npm run test:phase1-public` agrupa seis archivos públicos. `npm run test:phase1-xmind` requiere el motor verificado. Mantener separados los consumidores que necesitan otro checkout o el candidato temporal.

- Comparación puntual contra 19813ea con cinco entradas, diez exportaciones y 120 etiquetas. Mismo SHA-256 del conjunto normalizando UUID aleatorios, 94387e299b300db5a21cc3f15c4c21aed739d434c78ffc7c4f48d23507b327da. No equivale a igualdad binaria de creaciones independientes.
- 54 pruebas públicas, 93 de XMind y 51 adicionales de fase 1, reserva pública, dispositivo simulado y OBS. 31 tópicos en la verificación literal del piloto 56. Sin regenerar contenido versionado.
- Reutilizadas las [evidencias 01I](../experiments/phase1/reserve/work-01i.md). 17/17 identidades y restauración exacta de ambos H-Modern. 28 sumas de 01G. Cuatro propuestas W2/W3 REUSE y FORK sin conflictos y con restauración exacta. La pérdida de alineación superior persiste.
- La compilación completa se verifica en GitHub. Se mantiene el bloqueo local de descarga de Piper. No se repiten pruebas físicas. Se distinguen tiempos de CI de recuentos de procesos. No se atribuye una aceleración total a un único run.

OBS estricto detectó 21 rutas sin evidencia. Se registran por [control](observability/evidence/work-clean-control.json), [renderizado](observability/evidence/work-clean-render.json) y [XMind](observability/evidence/work-clean-xmind.json). La regresión de referencia sustituida exige cero escrituras y un diagnóstico sin identificadores. Verificar con `OBS_BASE=19813eaeb3d5ea342323f270fe4388e49215906c npm run obs:gate:strict`. El alcance de OBS excluye experiments. Las pruebas que importan dist se verifican tras la compilación en GitHub.

Para reproducir el estado inicial, crear un árbol de trabajo independiente con `git worktree add --detach ../astroxmind-pre-clean 19813eaeb3d5ea342323f270fe4388e49215906c`. Para revertir, revisar primero el HEAD y revertir exclusivamente los commits CLEAN en orden inverso en una rama de revisión. Conservar los cambios posteriores, los recibos y los archivos originales. Repetir controles sobre la revisión resultante.
