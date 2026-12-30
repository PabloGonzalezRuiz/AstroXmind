# DOC-BENCHMARK-CLOSE-01 / DOC-IMPORT-STABLE-02
Referencia experimental estable, no certificación universal ni integración de producción. Derivada de FIX-04, incluye FIX-01/02/03/03B/04. Sin cambios funcionales en el cierre. Limpieza: cachés Python, logs históricos del motor, manifiesto antiguo y script de verificación secuencial redundante. Se conserva corpus y pruebas.

## Aceptación
139/139 pruebas (95 laboratorio, 44 preprocesador); 51/51 documentos TAI con hashes Markdown y árbol iguales a baseline; 13/13 casos deterministas, originales y fragmentos íntegros; 21/21 encabezados; 32/35 testigos textuales, igual a FIX-04. OCR opt-in, no certifica literalidad. Primera ejecución TAI secuencial agotó tiempo; repetición paralela completada. STABLE-01 SHA-256 verificado antes y después.

## Límites
Cabeceras/pies Word no recuperados, error de espacio OCR, imágenes dentro de páginas mixtas, tablas irregulares, numeraciones arbitrarias, documentos simbólicos, inferencias requieren revisión. No se verificó navegador ni XMind nativo. No se certifica fidelidad visual ni documentos reales no legislativos extensos. No se eliminaron pruebas ni se refactorizó lógica por falta de evidencia de redundancia segura.

## Reproducción
Instalar dependencias de engine/preprocess_engine/requirements.txt y Tesseract local spa/eng. Ejecutar `cd engine && python -m unittest discover -q`, después `cd preprocess_engine && python -m unittest discover -q`. Desde raíz ejecutar `python benchmark_close.py`. Para repetir TAI, proporcionar los 51 PDF divididos originales (01.pdf a 51.pdf) mediante TAI_SPLIT_DIR, eliminar collection-verified.json de la copia de trabajo y ejecutar `python verify_parallel.py`. Los PDF oficiales no se incluyen en este paquete. baseline-collection.json contiene huellas de referencia. Los resultados nuevos están en results.json, collection-verified.json y logs. No ejecutar benchmark/run.py para validar la versión nueva: es el generador histórico del corpus.
