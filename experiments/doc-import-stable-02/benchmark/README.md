# DOC-BENCHMARK-01
23/12/2026. Benchmark sintético no legislativo, sin GitHub, Codex ni API.
Motor: DOC-IMPORT-AUDIT-01.zip, SHA-256 2be4ca9b0f3a5e7da8cb627712688e9cec28dbe4ef7dae4576409536434dc96a, verificado antes y después. Se extrae a un directorio temporal; no se modifica el motor.

## Método
13 archivos sintéticos MD/TXT/DOCX/PDF. Dos llamadas independientes a lab.load por archivo, tree_edit.check, comparación de sesiones completas, original base64 y reconstrucción del Markdown por fragmentos. Testigos de texto y títulos definidos antes de ejecutar. Orden de testigos evaluado cuando corresponde. Tiempo de primera llamada, no incluye generación de archivos ni segunda llamada. No se ejecutó OCR ni se certificó fidelidad visual.

## Resultados
13/13 sin excepción, 13/13 deterministas, originales y fragmentos conservados (véase results.json), 32/35 testigos textuales, 13/21 títulos, 129.21 ms acumulados en la primera ejecución. No son porcentajes de fidelidad exhaustiva.

## Incidencias
- BENCH-01: PDF tipográfico sin encabezados reconocidos (0/3).
- BENCH-02: PDF de dos columnas intercalado, orden incorrecto.
- BENCH-03: TXT sin jerarquía (0/3).
- BENCH-04: Markdown Setext sin encabezados reconocidos (0/2).
- BENCH-05: listas Word con ordinales escapados, no listas semánticas.
- BENCH-06: tabla Word con cabecera vacía artificial.
- BENCH-07: cabecera y pie Word omitidos del Markdown, advertencia general.
- BENCH-08: tabla PDF aplanada, relaciones de filas y columnas no preservadas.
- BENCH-09: escaneo sin texto, advertencia; OCR desactivado en la ruta lab.load.

## Continuación propuesta
Corregir primero estructura Markdown y PDF, orden de lectura, y distinguir documento vacío de importación correcta. Después listas/tablas Word y PDF, TXT conservador y selección OCR explícita. Mantener el original, preservar referencia congelada, usar una copia experimental del mismo motor. Repetir corpus legislativo y no legislativo antes de promover versión. No se ha modificado código del motor ni certificado integración AstroXmind.

## Reproducción
Colocar el directorio junto al ZIP congelado y DOC-IMPORT-STABLE-01.json. Ejecutar python run.py con dependencias del motor, python-docx, reportlab y Pillow. Regenera fixtures y resultados; los tiempos y bytes de archivos generados pueden variar entre ejecuciones. Los fixtures son entradas de ensayo, no documentos finales maquetados.
