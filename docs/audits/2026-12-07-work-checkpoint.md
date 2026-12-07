# Checkpoint Work · 2026-12-07

## P0 WORK-00

- Base exacta `9cea836c8e0d8cd81de21aeb063ee647bf3958b6`, origin/main coincide con clon local.
- [CI #790](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47781062410), [Build #823](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47781061946), [Pages #605](https://github.com/PabloGonzalezRuiz/AstroXmind/actions/runs/47781062034): success; pasos OBS-GATE individuales correctos y CI del laboratorio independiente correcto. HTTP del artículo 55 devuelve HTML.
- #93 abierta; último comentario 7475914564 confirma KEY-03 Windows Chrome. No repetir. Banco W 11/40 OK, 5 parciales, 15 FAIL pendiente, 23 restantes; 16/33 no aplican. I/A sin certificación.
- Búsqueda remota de PR abiertas: #1, #2, #4, #5, #10, #11, #24, #74; ninguna de fixture Eco. No integrar las históricas automáticamente. CLI no autenticada; consulta de PR por búsqueda y refs Git, no inventario exhaustivo por endpoint directo.

## P1 ECO-FIXTURE-01

El artículo 55 ya tiene literal y elaboración en TreeTable (incluye Art. 28.2 y 72h); el artículo 143 es Markdown sin elaboración. No se hallaron raíces `ref-xm` en Fuentes. Se prepara banco explícitamente ficticio, fuera de legislación, sin reescribir fuentes ni Aurora.

- [Art. 55](https://pablogonzalezruiz.github.io/AstroXmind/fuentes/legislacion/000_constitucion-1978/0650-articulo-055/).
- [Art. 143](https://pablogonzalezruiz.github.io/AstroXmind/fuentes/legislacion/000_constitucion-1978/1660-articulo-143/).
- Banco candidato: `fuentes/banco-eco/` (no declarar publicado antes de Pages).
- Plan esperado: aviso ficticio, apartado, prosa jurídica, primera tabla (raíz; original 1; dos plazos editoriales; descriptor omitido), prosa intermedia, subapartado, segunda tabla (raíz; editorial; original 2; descriptor omitido), prosa final, apartado hermano y texto. Leer apartado excluye aviso y hermano. Raíz A persistente, tabla B fallback local; copia duplicada solo en el DOM de prueba.
- OBS-GATE: `docs/observability/evidence/eco-fixture-01.json`, prueba sobre HTML compilado con plan inválido inducido.

Siguiente: cerrar validación P1; P2 NORM-01 (puntuación final), foco/gestos y teclado; P3/P4 según handoff. No iniciar ECO-CACHE-01 funcional. No certificar aceptación física por automatización.
