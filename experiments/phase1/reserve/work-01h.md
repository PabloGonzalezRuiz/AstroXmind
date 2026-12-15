# WORK-FASE-01H · 15-12-2026

Base 27dbf6c3996f72c4dd754a6175f7e55979e612a4 en [#225](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/225). Continúa [01G](work-01g.md). Solo laboratorio. SHA y controles de salida en la PR. Sin cambio de producción, pin ni reserva.

## Evidencias físicas

28 sumas del paquete 01G y cinco recibos verificados. A, D, L y DL sueltos idénticos a los controles. Según el operador en TCL, A y L avisaron, DL y D no (última respuesta atribuida a D por contexto). En esta muestra el aviso coincide con la ausencia de dataStructureVersion 3. No extrapolar a otras versiones. Sin T0/T1. Windows es la plataforma principal. W0–W3 declaran Vana 27.01.05089 y estructura/diseño 3/5. El ZIP no certifica el aviso, la reapertura ni la versión instalada.

| Entrada | Base | Resultado |
|---|---|---|
| W0 | DL | 17 identidades conservadas, sin cambio de título o posición |
| W1 | DL | 17 conservadas, un título editado sin la tilde prevista. Preservado literal |
| W2 | Destino | 2 originales y 5 altas con IDs nativos nuevos y apariciones copiadas de DL |
| W3 | DL | 22 IDs nativos, 17 apariciones distintas. Cinco duplicados internos |

La pérdida de fo:vertical-align afecta a los 17 nodos de W0 y W1, los 7 de W2 y los 22 de W3. La miniatura de W0 muestra centrado vertical en padres altos. Se conserva fo:text-align en todos los nodos base. [Exportación experimental](../calibration/windows.mjs) con ambas versiones y conservación adicional de la intención superior en la extensión. Reposición en copia para reexportar desde base fiable, sin pisar valores explícitos. No demuestra representación superior en XMind. V0 es DL. V1, V2, V3 sustituyen únicamente la propiedad por vertical-align, text-vertical-align y fo:text-vertical-align respectivamente. Son hipótesis. No añadir saltos, espacios ni alterar el PMD.

## Identidad y reversibilidad

Inspección estricta por defecto. El diagnóstico tolera apariciones repetidas, nunca IDs nativos duplicados. Una hoja, origen confiable y coincidencia de extensión completa. El plan de tres vías compara título, notas, etiquetas y posición con la instantánea vigente. La prueba privada simula catálogo sin cambios. Concurrencia, ausencias, origen desconocido o conflicto bloquean la escritura de una propuesta de copia. Los cambios opacos continúan en revisión. REUSE mantiene conocimiento y procedencia, FORK propone conocimiento independiente. Reservas deterministas por destino e ID nativo. No es un importador general ni persiste autorizaciones. No se asigna tabla de destino por inferencia.

Propuestas REUSE independientes con 7 y 22 apariciones únicas. Igualdad de todas las entradas de archivo salvo content.json, sin directorios ZIP vacíos. Comprobación profunda del árbol modificado. XML heredado y miniaturas se transportan sin regenerar. Puente Astro exacto byte a byte sobre cuatro originales, dos propuestas y tres sondas. El PMD de origen no se devuelve como edición. Cada guardado sigue en revisión. No publicar los documentos ni los mapas de identidad.

## Reproducción

Artefacto Linux 16858424025 y tar comprobados con las sumas de [01G](private-consumer-real.md), módulos de rama superpuestos, Node 24.24.0 y coreReady con 0a9b5ec5. Sin .git local, work status no puede resolver rama. HEAD y controles consultados por GitHub. 105/105 locales, 15 nuevas. Con el núcleo preparado y las entradas privadas en directorios separados:

~~~sh
node --test experiments/phase1/calibration/{modern,windows,source-recovery}.test.mjs tests/semantic-lab.test.mjs
node experiments/phase1/calibration/windows-pack.mjs /ruta/Referencia /ruta/devoluciones /ruta/salida-nueva
~~~

01I · Comparar V1–V3 en Windows con la miniatura W0. Guardar la ganadora y verificar propiedad, representación e identidad al reabrir. Si ninguna funciona, contrastar un archivo con alineación superior creada desde el propio cliente si ofrece el ajuste. Comprobar la nueva extensión tras guardar. Después, una aceptación final TCL. Mantener aplazadas integración permanente y fase 2. Para revertir retirar el cambio de laboratorio y el paso adicional de pruebas sin tocar entradas ni catálogo.

## Evidencia inicial de 01I

[Resultado posterior y límites de atribución](work-01i.md). Se conserva el parte de apertura original.

**WORK-FASE-01I · 15-12-2026 · aceptación TCL parcial** — H-Modern: PASS de apertura; V1: FAIL de alineación vertical; V2/V3 omitidas por decisión del operador (fallo asumido, no observado); W2-REUSE y W3-REUSE: PASS visual. Persistencia de identificadores tras guardado Android no verificada. Alineación superior como incidencia independiente no bloqueante para el laboratorio. Priorizar Windows; no repetir aceptación TCL sin cambio pertinente. Pendientes integración experimental, regresiones y controles del nuevo SHA. Sin promoción, cambio de pin, despliegue, fusión ni fase 2.

