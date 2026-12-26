# TAI-KB-CONSOLIDATE-LITE-01 — 27-12-2026
Base remota: fe13c5d4cc110d8ef4f2ac5e640edc4cfd28e8f2. Fuera de producción.

- Banco original de Library, AstroXmind/Examenes/banco.json (941771 bytes); SHA-256 70a31944aff0426996fe1f05f3373551af91d4333a0305138528193943462a23. No se altera ni se añade el banco completo al repositorio.
- DISTRACTORS-13: supuesto II A6–15; DISTRACTORS-14: A16–20 y R1–5. Veinte parejas, 40 UID, 80 opciones A y sus literales B. Nuevos destinos y clasificaciones son candidatos, no certificaciones. Formato incremental `base` para no copiar de nuevo cientos de KB; los doce anteriores permanecen byte a byte idénticos al HEAD. El script reconstruye y audita cada acumulado.
- Resultado [consolidated-2026.json](consolidated-2026.json): 135 preguntas (120 normales, 15 reservas), 270 UID contrastados por algoritmo DEV-03, 131 equivalencias exactas y cuatro contextuales del supuesto II (A1/B3, A3/B1, A12/B13, A13/B12). Sin duplicidades de preguntas, UID ni ocurrencias en cada acumulado. Se mantienen los grupos originales de ambas ocurrencias, incluso si difieren en las contextuales.
- En el último acumulado, 100 etiquetas faltantes, 38 no literales (incluidas dos abreviaciones por contexto), 20 marcas faltantes y 41 claves de grupo históricas distintas del hash del banco. Se conservan originales y se añade literal A/B, marca y grupo normalizados en el resultado derivado; no se infiere que una etiqueta abreviada sea una falsedad. Las cuatro relaciones contextuales no equivalen a hash idéntico. No se duplica frecuencia por modelo, opción repetida ni raíz de manifestación acumulativa.
- Frecuencia: 120 relaciones directas ordinarias + 15 reserva; 233 alternativas ordinarias + 21 reserva. 17 unidades reutilizadas por más de una pregunta, 31 con ambos orígenes; 120 destinos directos únicos, 333 destinos totales candidatos. Docker 4 ordinarias; AD 3 ordinarias + 1 reserva. Rutas candidatas: Preguntas 2026 (107 con frecuencia ordinaria, 13 solo reserva) y Preguntas 2026 expandido (303 con frecuencia ordinaria, 30 solo reserva). Las reservas no se consideran activadas. Cinco unidades tienen ID canónico candidato; 0 destinos listos para integración verificada. Las fuentes previas y sus estados se respetan sin certificarlos nuevamente.
- Respuestas: 135 A provisionales, 135 B faltantes; 0 definitivas verificadas. No se asignan códigos históricos ni IDs de producción. Pendientes: PDF oficial definitivo, activación/anulaciones, contraste de fuentes primarias y vigencia, resolución canónica, nombres históricos, revisión de candidatos de distractores (especialmente rich rule y variantes de sintaxis), equivalencias contextuales frente a PDF.

## Reproducción
Desde la raíz, con Python 3 (solo biblioteca estándar):
```sh
python3 scripts/tai-kb-consolidate.py --bank /ruta/banco.json \
  --pairs docs/tai-kb/manifest-2026-audited.json \
  --canonical docs/tai-kb/canonical-03.json --year 2026 \
  --output /tmp/consolidated-2026.json docs/tai-kb/distractors-{01..14}.json
cmp /tmp/consolidated-2026.json docs/tai-kb/consolidated-2026.json
```
El script conserva el contrato UID de importarBancoExamenes (DEV-03: SHA-256 del JSON compacto de [exam_id, section, reserve, number]); el módulo estaba en el trabajo previo, no en main. No importa módulos de producción. Admite otra convocatoria mediante banco, mapa de parejas (rows con A, B opcional, unit, match), manifiestos ordenados de este mismo esquema y año; el mapa canónico es opcional. Para los formatos históricos 2024/2023 ya existentes se requiere adaptar su mapa/manifestación a este contrato sin rehacer análisis; no se certifica esa adaptación en este paso. Rechaza discrepancias de UID, pares, respuestas, grupos originales, marcas explícitas y duplicidades; reporta etiquetas históricas no literales y ausentes. No modifica entradas. Se ejecutó dos veces con cmp idéntico, sin dependencias ni build. Verificación deliberadamente limitada al ámbito documental y al script, no CI de producto.

Siguiente desde ChatGPT: preparar el adaptador de manifiestos históricos 2024 y 2023, reutilizar la auditoría sin repetir investigación, y completar fuentes/definitivas solo cuando estén disponibles. No importar en la wiki ni fusionar a main hasta la aprobación correspondiente.
