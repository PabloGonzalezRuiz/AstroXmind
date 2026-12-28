# TAI-MINIMOS-V2-V3-LITE · 28-12-2026
Estado: **dos candidatos nativos generados y validados estructuralmente, NO certificados/importables**.

Partida: 33fd16c6a316ad6653b64dbbf317d6140e84fb3d, rama docs/tai-kb-unify-2023-2024-2026 y TAI-KB-APROBADO-01. Se ejecutó desde ChatGPT, no delegación a Codex ni API de pago. Solo entrega documental en esta rama; main/producción y datos originales sin tocar.

## Entregables
- V2: 163 unidades originales (117 históricas, 46 prospectivas), IDs XMind de unidad conservados. 137 unidades en 25 hojas TreeTable, 18 matrices y ocho árboles gráficos, índice/jerarquía original referenciable. 15 tablas elaboradas con estructura manual, resto adaptación determinista de la fuente V1; 93 unidades con fragmentos de documento persistido en notas y 44 con detalle adicional visible marcado para revisión. 48/48 referencias de núcleo de las novedades (dos compartidas; 14 de extensión fuera del núcleo). No es todo el programa: el mínimo seleccionado abarca 25 epígrafes de 34.
- V3: V2 + 163 fichas originales de recuperación activa con respuesta en notas (no modo Flashcards propietario). 145 grupos enlazados de teoría histórica (143 ordinarios, una reserva, una anulada), 141 grupos ordinarios directos y 211 asociaciones. Modelos A/B en notas, sin duplicar frecuencia; ausencia de enunciado explícita. 117 unidades fundamentales históricas, rutas 2023/2024/2026 y frecuencia histórica, 48 novedades, archivo de reservas/anuladas, revisión. Ningún peso activo asignado.
- 48 grupos enlazados carecen de enunciado en los datos persistidos; 70 tienen respuesta no definitiva (excluida la anulada); 16 tienen conflicto de mapeo. 62 ordinarios directos tienen evidencia histórica más firme (definitiva etiquetada, enunciado y sin conflicto), sin certificar proposición vigente.
- Los dos archivos XMind se entregaron en los archivos guardados privados de Pablo. No se publica el original V1 ni los binarios privados en la rama pública. Véanse nombres, CRC, SHA256 y tamaños en report.json.

## Reproducción
Desde este directorio, con la copia original privada TAI-2026-Teoria-Minimos.xmind (SHA256 en report.json) y checkout de AstroXmind en el SHA de partida:
```sh
python3 build_minimos.py --v1 /ruta/TAI-2026-Teoria-Minimos.xmind --repo /ruta/AstroXmind --output /ruta/resultado
```
Genera los dos archivos, unit-map.json, routes.json y report.json. No red ni dependencias de Python externas. Conserva los 163 IDs de unidad; las identidades y el texto de cada hecho V1 se conservan explícitamente en notas y mapa. Algunas representaciones sustituyen la topología de subceldas; no se afirma round-trip de toda la V1. Los títulos de enlace son proyecciones de navegación, no nuevas unidades.

Reutilización: perfil config/profiles/device-tcl.json, declaración DL y estructura de tablas del escritor de AstroXmind, esquema Matrix nativo contrastado con el contrato/fixture. Adaptador offline nuevo de empaquetado multiformato; no se sustituye el escritor de producción. Validación con el lector y proyección Matrix reales de xmind-md-ts, pin 0a9b5ec5e495a1da5f8539da6e59ff9823c359be, fflate 0.8.3 y @noble/hashes 2.4.0, presentes localmente. Para repetir, copiar verify-native.ts a la raíz del checkout exacto del núcleo, instalar las dependencias bloqueadas conforme a las instrucciones del proyecto, ejecutar esbuild --bundle --platform=node --format=esm --outfile=verify-native.mjs verify-native.ts y node verify-native.mjs /ruta/V2.xmind /ruta/V3.xmind. Ambas pruebas sin diagnósticos; 18 matrices, 85 filas, 255 slots cada archivo. El generador comprueba CRC, IDs, texto original en notas, referencias internas, columnas, cobertura, deduplicación, fichas, rutas y ZIP determinista. No equivale a apertura visual en Desktop/Android ni validación de la resolución de href por su cliente.

## Continuación TAI-MINIMOS-V2-V3-ACCEPT-01
1. Abrir V2/V3 en XMind Desktop y Android; confirmar índice/enlaces, TreeTable CE 159, matriz RAID/OLTP-OLAP, gráficos RAG/OSI y fichas con notas. Si falla enlace, comprobar formato nativo y corregir solo el adaptador; se conserva localización en notas.
2. Cerrar las plantillas/enunciados y mapeos pendientes con fuentes oficiales. No reconstruir ausentes ni activar pesos. Cotejar vigencia normativa, técnica y currículo, en especial Reglamento IA y CCN.
3. Tras aceptación, integrar solo unidades con fuente, identidad canónica y representación verificadas en la ruta Enero Lite. No tocar producción sin encargo.

El catálogo completo, las rutas globales y las opciones de ampliación siguen independientes: no se ha repetido ni cambiado la importación histórica.
