# TAI-WIKI-REVISION-EXAMENES-01 · NO APTO para aceptación integral
Auditoría de navegación desde la convocatoria hacia las fuentes del recorrido. Candidato exacto: PR #257, lab/chain-03-ipv4, 8d3433b4ce6a9c99eea373576107cd67482bf3ba; no promoción, no XMind.

## Alcance y fuentes
- Artefacto Wiki compilado del commit, navigation.json, references.json, HTML real de la ruta y sus 193 destinos (106 documentos). Los 193 enlaces y anclas/páginas existen. Esto no es una certificación semántica.
- Banco histórico y originales del ZIP del usuario; catálogos y relaciones del commit 12b6c063112e20d08a6cb40b985de7d2c3e52b39. 675 ocurrencias exactas de preguntas históricas, agrupadas en 405 preguntas de referencia; 1.620 alternativas de referencia. Se reconcilian las cinco plantillas definitivas y sus anulaciones. No se declaran idénticas alternativas entre modelos sin correspondencia probada.
- 2023: PDF de examen original del ZIP; copia del documento definitivo CPS desde el espejo https://temariotai.com/examenes/2022_RESPUESTAS.pdf (sede INAP antigua inaccesible). 2024: plantillas A y B originales del archivo local. 2026: plantillas A y B, originales escaneados de sede INAP; OCR y contraste visual. Las letras son hechos históricos, no verdad técnica automática. Los cinco SHA-256 constan en la matriz auxiliar.
- Lectura manual de las cuatro alternativas de las 73 preguntas válidas de 2023 con al menos un destino candidato por clave. Para otras 56 válidas, sin relación de ninguna alternativa con la ruta, se registra ausencia de correspondencia acreditada; dos artículos existentes (64 y 55 CE) verificados en HTML fuera del recorrido. Las seis anuladas no aportan respuesta oficial. 2024 y 2026: cruce estructural completo, no revisión semántica individual completa.
- No se pudo aceptar la navegación visual autenticada ni prueba móvil. La comprobación de compilación permite diagnosticar el bloqueo sin inventar una sesión de navegador.

## Resultados
| Año | Preguntas de referencia | Anuladas | Válidas | Respuestas oficiales vinculadas | Distractores vinculados | Cuatro opciones con enlace candidato |
|---|---:|---:|---:|---:|---:|---:|
|2023|135|6|129|67|101 de 387|25|
|2024|135|4|131|71|133 de 393|39|
|2026|135|2|133|70|41 de 399|6|
|Total|405|12|393|208|275 de 1179|70|

Estos recuentos son de relaciones candidatas por clave, no una nota de examen, ni equivalen a suficiencia semántica. Podría existir contenido en secciones vecinas sin enlace exacto. Los 46 conocimientos prospectivos del recorrido no se contabilizan como preguntas históricas. Las 18 ocurrencias de ítems anulados corresponden a 12 preguntas de referencia. Ninguna discrepancia de respuesta oficial en las correspondencias A/B resueltas; cuatro distractores A/B sin correspondencia inequívoca (identificados en matriz), requieren revisión PDF específica.

## Fallos de aceptación
1. El candidato contiene 340 IDs de navegación, incluido TAI.AprobadoEstrategico y TAI.IPv4Piloto. No contiene páginas de convocatoria/examen 2023/2024/2026 ni una página que permita seguir cada pregunta y alternativa a la fuente; el editor de convocatoria es una plantilla genérica, no el examen. No se puede completar el flujo solicitado de principio a fin. Debe incorporarse la navegación de exámenes con relaciones existentes, sin nuevo motor ni duplicación de conocimiento.
2. 185 respuestas seleccionadas y 904 distractores no tienen relación directa acreditada con una referencia estratégica. No asumir que todos faltan: algunos están en wiki fuera de la ruta, otros en la misma fuente bajo otra sección, otros son distractores alterados/inventados/obsoletos o conceptos pendientes.
3. En 2023, las 73 preguntas con algún candidato fueron contrastadas leyendo contenido visible en los destinos. Hay respuestas y alternativas no cubiertas aun cuando existe un vínculo. Véase matriz. No procede proclamar 193/193 semánticamente certificados.

## Ejemplos reproducibles
- 2023 teoría 1 (d), refrendo: /AstroXmind/fuentes/legislacion/000_constitucion-1978/0750-articulo-064/ conserva literalmente art. 64 y la excepción del Presidente del Congreso. Existe, fuera del índice estratégico.
- 2023 teoría 2 (d), suspensión de derechos: /AstroXmind/fuentes/legislacion/000_constitucion-1978/0650-articulo-055/ existe, fuera del índice estratégico.
- ACID: /AstroXmind/fuentes/tecnologia/postgresql-sql/#ref-kb-sql-transactions-contraste apunta a fenómenos de aislamiento; la expansión de ACID aparece en otra sección de la misma página. Reutilizarla con destino exacto.
- ELENA: /AstroXmind/fuentes/tecnologia/ccn-soluciones/#ref-kb-ccn-elena identifica el simulador según catálogo histórico, pero no desarrolla CLARA, GLORIA, MÓNICA ni acredita vigencia. No inventar funciones ni confundir conocimiento histórico y vigente.
- 2023 supuesto I 16, Mobile push (b): se relaciona Wi-Fi, que es distractor, pero no hay destino estratégico exacto para Mobile push, WebView o CDMA. Supuesto I 18 y 20: Material Design y Jenkins tampoco tienen destino estratégico exacto; sí algunos distractores.
- 2023 supuesto II 10 (c): /AstroXmind/fuentes/tecnologia/mail-protocols/#ref-kb-mail-ports contiene 995 POP3, 465 submission TLS, 993 IMAP y permite descartar las combinaciones alternativas.
- 2023 supuesto II 17 (b): /AstroXmind/fuentes/tecnologia/ieee-8021q/#ref-kb-vlan-8021q-examen distingue tagged, untagged, VID y trunk; buen patrón semántico.
- 2023 teoría 76: /AstroXmind/fuentes/tecnologia/rfc-5280/#ref-kb-tls-certificate-examen conserva letra a y distingue su explicación imprecisa de la autenticación por clave pública y cifrado simétrico de TLS moderno.
- 2023 supuesto II 12: /AstroXmind/fuentes/tecnologia/ieee-80211/#ref-kb-ieee-80211-contraste conserva opción d y explica que Wi-Fi 6E extiende 802.11ax a 6 GHz; no convertir la opción oficial en exclusión técnica falsa.

## Criterio y orden de cierre
Conservar selección estratégica (193 referencias) y construir un recorrido histórico exhaustivo distinto que comparta fuentes, incorporando a la ruta estratégica los destinos ya existentes que correspondan a su alcance si el usuario así lo decide. Primero navegación desde convocatoria, modelos y preguntas hacia destinos exactos; después recuperar contenido reutilizable, corregir enlaces y completar únicamente carencias de conceptos vigentes, con evidencia original y contexto. Alternativa falsa: explicar qué la invalida mediante la regla/definición real, no inventar una falsa fuente para ella. Alternativa real pero incorrecta: enlazar al concepto real y explicar el contraste. Obsoleto: evidencia de versión/programa vigente antes de excluir. Anulaciones: conservar historial, no contabilizar aciertos. Novedades: separadas, no presentadas como hechos de examen. Iterar desde 2023 y repetir para 2024/2026. Posponer XMind y producción hasta aceptación visual y semántica.
