# TAI-KB-PI-IMPORT-LITE-01 — promoción interna 2026/2024/2023

2026-12-27. Desde ChatGPT, sin sesión Codex. Base 04af470eaa82ecc6fad7d761c589dbc5b150bd35. Estado: originales oficiales recuperados, banco PI de ensayo estructuralmente auditado, reutilización parcial de conocimiento; **sin certificación de destinos ni publicación**.

## Fuentes y conservación
Se descargaron los 14 archivos de [inventario](pi-inventory-01.md) desde las URL INAP, HTTP 200 y cabecera PDF: cinco cuestionarios, cinco definitivas y cuatro provisionales. [ZIP de originales](pi/official-pi-pdfs.zip) (SHA-256 `56e634de46b3927830b4964e8d81ef78d7699f12e6725549bf71845ac7ab7c76`), [inventario de descargas con URL, HTTP, bytes y SHA-256 individual](pi/downloads.json). No se emplearon copias de academias. ZIP comprobado sin errores. OEP/convocatoria y año de examen siguen separados según inventario. No se localizó provisional 2023; la definitiva sí está archivada.

## Banco de ensayo, no producción
[Banco PI](pi/bank-pi.json), [auditoría](pi/audit-pi.json), [script](../../scripts/tai-kb-pi-import.py). El banco original libre permanece intacto (SHA-256 `70a31944aff0426996fe1f05f3373551af91d4333a0305138528193943462a23`). Se reutiliza UID y frecuencia de tai-kb-consolidate.py. Los IDs y UID PI son derivados nuevos del contrato existente (425 distintos); códigos históricos no confirmados quedan null. Cada posición conserva sección, reserva, número, página, opciones extraídas, respuesta oficial, anotación de plantilla, eventual provisional y contexto de supuesto. Extracción Poppler layout; PDF es autoridad, no se afirma fidelidad visual carácter a carácter (especialmente indentación de código, diagramas y símbolos). Los hashes de imágenes incrustadas se computan con pdfimages -png. No se reconstruyen figuras a partir del texto.

| Año | Ocurrencias | Posiciones | Ordinarias | Reservas | Anuladas | Reutilizadas DIRECT | Prácticas reutilizadas | Sin DIRECT puntuables |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 2026 | 170 | 85 | 74 | 11 | 1 reserva | 58 | 25 | 26 |
| 2024 | 170 | 85 | 74 | 11 | 0 | 50 | 28 | 35 |
| 2023 | 85 | 85 | 74 | 11 | 0 | 28 | 12 | 57 |
| Total | 425 | 255 | 222 | 33 | 1 | 136 | 65 | 118 |

A/B: 85 parejas 2026 y 85 parejas 2024 con mismo texto normalizado por espacios, opciones en mismo orden, sección/reserva, respuesta definitiva, contexto textual e imágenes incrustadas iguales. No quedaron parejas sin resolver. 85 posiciones de modelo único en 2023. No equivalencia visual general certificada (p.ej. gráficos vectoriales o disposición de código).
- 2026 primera parte A7/B8 provisional a -> definitiva d, MODIFICADA. Supuesto I reserva 1 A/B provisional c -> ANULADA. Anulación excluida de frecuencia y recorridos.
- 2024 provisionales coinciden con definitivas en las 170 ocurrencias. 2023 solo definitiva; sin comparación provisional.
- 2026/2024/2023: 137 hashes textuales ordenados coinciden entre turnos, de los que 136 permiten reutilizar DIRECT y uno es anulado. Textos PI únicos 255; libre 414 hashes de 675 ocurrencias, unión 532 hashes textuales (no preguntas de examen ni conocimientos, no incluye contexto). El banco nominal libre+PI tiene 660 posiciones de convocatoria/turno y 1100 ocurrencias; no equivalen a textos únicos.
- La pasada conservadora de teoría encontró 71; al cotejar el ZIP original libre (SHA-256 `36f7f15ff89fd21c7066eb4dd103a7543e8077b5f56d486c17f084b45c9935e9`), el contexto y los hashes de todas las imágenes incrustadas, se recuperaron 65 prácticas adicionales. En 2024 los supuestos libre I/II corresponden respectivamente a PI II/I. Se exige misma respuesta, mismo texto y opciones, mismo año para prácticas, contexto textual y secuencia de hashes de imágenes idéntica. Si relaciones previas discrepan, se toma solo intersección de las no vacías; sin nueva investigación semántica. Evidencias por IDs libre conservadas en auditoría.
- Frecuencia PI adicional candidata: 116 DIRECT ordinarias, 20 DIRECT reserva; 91 ALT ordinarias, 15 ALT reserva. Derivadas por pregunta/turno, no por modelo ni por opción repetida. Se mantienen frecuencia previa libre y suma por turno en auditoría, no se modifican los consolidados libres. No se cuenta la pregunta anulada. Las reservas se cuentan separadas; activación no inferida.

## Recorridos candidatos
| Año | DIRECT PI | Expandido PI |
|---|---:|---:|
| 2026 | 54 | 146 |
| 2024 | 45 | 45 |
| 2023 | 28 | 28 |
| Global deduplicado | 118 | 210 |

Unión candidata global con libre permanece 320 DIRECT / 526 expandidos, porque se han reutilizado unidades preexistentes; no son nuevos destinos. Frecuencias aumentan aunque el conjunto de nodos no crece. Unión anual permanece 120/333 (2026), 120/120 (2024), 125/125 (2023); otras alternativas históricas continúan sin análisis. Cero nuevos destinos certificados. El expandido es parcial y no se presume cobertura total.

## Reproducción mínima
Usar los originales del ZIP, los consolidados y el banco de entrada originales. Sin nuevas dependencias de proyecto; CLI Poppler existente (pdftotext/pdfimages) y Python estándar. Ejemplo desde raíz:
```sh
unzip docs/tai-kb/pi/official-pi-pdfs.zip -d /tmp/tai-pi
python scripts/tai-kb-pi-import.py --sources /tmp/tai-pi --downloads /tmp/tai-pi/downloads.json --bank /ruta/banco.json --kb docs/tai-kb --output /tmp/tai-pi-out --libre-zip /ruta/00_ExamenesOficialesTAI.zip
```
Ejecutado dos veces, ambos JSON idénticos byte a byte; aserciones de 85 posiciones por PDF y plantilla, 425 UID únicos, respuestas A/B, hashes de origen, ausencia de parejas incompletas. SHA-256 banco PI `2b27bfb395d760400ffce59e0b57c98be847f9aacfabcde14fda806749747920`, auditoría `419476411cbafc8004592fa2bc50add1caca8196d3a15022c7cab66f4c101130`. Sin CI general: cambios exclusivamente de documentación, herramienta offline y datos de ensayo.

## Próximo paso
TAI-KB-PI-REUSE-LITE-02: revisar 118 preguntas puntuables aún sin DIRECT (2026: 26, 2024: 35, 2023: 57), buscar primero equivalencias temáticas/unidades existentes y fuentes ya trazadas, tratar distractores pendientes sin repetir análisis. Revisar visualmente código/diagramas, resolver códigos históricos y validación de destinos. Conservar nota de anulación y verificar vigencia antes de publicar. No producción ni integración de los datos de ensayo.
