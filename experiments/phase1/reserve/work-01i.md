# WORK-FASE-01I · 15-12-2026

Base 6b0f3f0 de [#225](https://github.com/PabloGonzalezRuiz/AstroXmind/pull/225). Continúa [01H](work-01h.md). La [hoja de ruta](../../../docs/ROADMAP.md) concentra las decisiones. La PR registra los controles del SHA final.

## Retorno existente

Se contrastaron los archivos sin modificar ni incorporar sus bytes al repositorio.

| Archivo | SHA-256 |
|---|---|
| H-Modern.xmind | dbde8d8c560195687f3b095a9878b0a27f073ae17987f33b3b8957ac0de4ed84 |
| H-ModernV2.xmind | b6cfbf316782b7d1117b582fb74e356072eaf6d1ff10ddb5bc08c440b8c21b4a |

Ambos declaran versiones de estructura y diseño 3/5 y el mismo pmdSha256 d0389da9b80d02b2deab85725fe71efe0fb2492f2ba988c75713221a35293f08. Coinciden 17/17 IDs nativos, extensiones de identidad completas, posiciones y títulos. El puente proyectó y restauró cada ZIP byte a byte. El comparador devuelve review por versión, manifiesto, campos técnicos, visuales, opacos, extensiones y recursos. No autoriza recuperación automática del PMD ni demuestra que ambos ZIP sean iguales.

El retorno declara Vana 27.01.05089. Falta atribución inequívoca del guardado a Android. Se conservó la intención vertical en la extensión pero se perdió fo:vertical-align en los 17 nodos. Ningún cambio horizontal. Según el [parte físico](work-01h.md), H-Modern abrió y W2/W3-REUSE pasaron visualmente en TCL. V1 falló. V2 y V3 de alineación se omitieron. H-ModernV2 es un retorno distinto de esas sondas. No se repitieron pruebas físicas.

## Integración aislada

La [sesión](../calibration/modern-session.mjs) combina el exportador semántico, formato DL, identidad, recibo, inventario y puente real. Crear una sola vez en directorio nuevo. Usar openSession para recuperar la base y sus IDs. Una nueva creación asigna identidades nuevas. La API admite estilos efectivos. La [CLI](../calibration/modern-cli.mjs) local no captura estilos DOM. Node 24, desde la raíz, con dependencias instaladas y motor verificado mediante npm run prepare:tt05.

~~~sh
cli=experiments/phase1/calibration/modern-cli.mjs
node "$cli" audit H-Modern.xmind H-ModernV2.xmind
node "$cli" create ejemplo.pmd referencia-nueva "Control"
node "$cli" review referencia-nueva devolucion.xmind
node --test experiments/phase1/*.test.mjs experiments/phase1/calibration/{modern,windows,source-recovery,rubric,scope-static,scope-consumer,e2-calibration,calibration-packets,e2-r1,micro-consumer}.test.mjs tests/semantic-lab.test.mjs
~~~

audit compara una pareja sin recibo. review verifica la base local antes del análisis. Sólo exact y repacked permiten recuperar la fuente con recover. El recibo depende de almacenamiento independiente de confianza. Una devolución ambigua o con apariciones duplicadas se rechaza en este flujo. Usar [reviewWindows](../calibration/windows.mjs) para simular copias con origen y revisión conocidos. No reescribir originales, mezclar fuentes en un recibo ni aplicar cambios al catálogo.

## Auditoría y controles

Se revisaron enlaces relativos Markdown simples de 162 documentos previos de raíz, docs y experiments/phase1. Se retiraron prioridades duplicadas de continuidad, hoja de ruta y laboratorio. Se separó el registro de fase 0 del estado actual. No se validaron destinos web externos ni se cambiaron históricos protegidos.

Regresiones desde la raíz en Node 24.24.0 con pin 0a9b5ec5. 193/193 en el comando anterior y 266/266 en npm run check con 20 sugerencias de Astro y cero errores. Hay solapamiento entre familias. Una ejecución desde calibration omitía la raíz de navegación y falló en siete pruebas semánticas. La ejecución desde la raíz corrigió el contexto. La preparación local de Piper para npm run build se interrumpió en el proxy. Consultar CI y Wiki Build de la PR para la compilación.

Reversión por retirada de la integración experimental y su documentación en orden inverso. Conservar recibos y archivos de entrada. Sin modificación del motor fijado, producción, reserva ni perfiles aceptados.
