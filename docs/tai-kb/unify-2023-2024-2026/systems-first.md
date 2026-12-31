# TAI-KB-SYSTEMS-FIRST-01 · Sistemas como itinerario principal
27/12/2026. **Investigación editorial y prototipo aislado. No integración ni producción.** Base e61c8c65ff74c1da4143bd3942b28b07bdfc1b19.

## Decisión de Pablo
Estudiar orientado a supuesto II (Tecnología básica + Sistemas y comunicaciones). Tiene experiencia en sistemas/subnetting y ha observado que falla preguntas de Desarrollo aun con conocimientos previos de programación (FP DAW). La evidencia histórica de concentración y coincidencia con teoría favorece II, pero no hay medición pública concluyente de dificultad comparativa. Mantener Desarrollo como plan B si falta tiempo o el diagnóstico favorece esa modalidad; no estudiar ambos bloques completos. No relajar ninguna de las novedades obligatorias de 2026 ni la teoría de mínimos de APROBADO-01.

## Datos: patrones del práctico II
59 preguntas ordinarias no anuladas según el catálogo, agrupadas editorialmente por clave primaria, sin contar modelos, reservas ni distractores como nuevas preguntas. Las de 2026 están incompletas/provisionales. Cada pregunta entra en una categoría, por lo que las cifras suman el total, no representan frecuencia futura ni puntuación; para detalle, systems-first.json.

| Familia práctica | 2023 | 2024 | 2026 | Total |
|---|---:|---:|---:|---:|
| 01 Subnetting | 2 | 1 | 3 | 6 |
| 02 Redes y diagnóstico | 6 | 5 | 5 | 16 |
| 03 Linux, Windows y administración | 3 | 4 | 4 | 11 |
| 04 Contenedores, almacenamiento y backup | 1 | 1 | 4 | 6 |
| 05 Servicios y protocolos | 4 | 3 | 1 | 8 |
| 06 Seguridad e identidad | 4 | 4 | 3 | 11 |
| 07 Datos | 0 | 1 | 0 | 1 |
| Total | 20 | 19 | 20 | 59 |

Subnetting estricto: 6 preguntas de práctica (2,1,3) más 2 teóricas (2024,2026). Junto a redes y diagnóstico: 22/59 prácticas (8,6,8); en 2026 8 de 20. No asumir que repetirá distribución. En mayo 2026, agrupación posterior: además 4 de contenedores/backup, 4 administración, 3 seguridad/identidad y 1 servicios. Conocimiento común II permite rentabilidad teórico-práctica. Comparativa APROBADO-01: 48 vs 56 claves directas distintas, 20/59 vs 14/59 preguntas prácticas con clave también presente en teoría, 101 vs 137 claves expandidas (Sistemas frente a Desarrollo). Son proxies de concentración, no dificultad observada.

## Fuentes de estudio: qué usar y qué NO hacer

1. **INAP** [Iniciación al diseño de redes TCP-IP](https://buscadorcursos.inap.es/fichacurso/16435): objetivos explícitos de máscaras, clases/tipos, división y agrupación de redes, ARP, ICMP, OSI/TCP-IP. [Redes y TCP-IP](https://buscadorcursos.inap.es/fichacurso/21197): asignación y diagnóstico IP, encapsulación y dispositivos. Fichas públicas, no son temario completo ni prueba de conexión con el tribunal; fechas y oferta concreta pueden cambiar.
2. **Cisco 13788** [guía de direcciones y subredes](https://www.cisco.com/c/es_mx/support/docs/ip/routing-information-protocol-rip/13788-3.html): apartados de máscaras, ejemplos, VLSM, CIDR, /31 y /32. Es un apoyo de formación técnica, no un programa TAI ni un requisito CCNA. Extraer conceptos y crear ejercicios propios, no copiar corpus.
3. **IETF** RFC 4632 (CIDR/agrupación), 3021 (/31 punto a punto), 1878 (tabla histórica de máscaras), 1918 (rangos privados), 1812 (selección del prefijo de ruta más específico), 826 (ARP). Enlaces en JSON; lectura de secciones pertinentes, no memorizar RFC íntegros.
4. **Práctica externa opcional** [SubnettingPractice](https://subnettingpractice.com/) ejercicios genéricos; [Cisco Packet Tracer](https://www.netacad.com/courses/getting-started-cisco-packet-tracer?courseLang=en-US) simulador y curso introductorio gratuito, idioma español indicado, puede requerir cuenta/descarga. El proyecto no depende de ellos. Wireshark opcional para trazas sintéticas o capturas locales autorizadas.
5. **Sistemas** manual ip-route/ss, Microsoft route/AD DS/Copy-Item, systemctl, Docker, registro IANA de puertos y guías CCN-STIC serie 800. Enlaces verificados en JSON, usados como anclas de contenidos; no aprender todos los comandos/opciones/puertos indiscriminadamente. Tablas breves de propósito, comando correcto, resultado esperado y error frecuente. El bloque IA/BI/nube sigue obligatorio.

## Subnetting: objetivo operativo de estudio
| Grado | Competencia | Error que entrenar |
|---|---|---|
| 1 | Prefijo-máscara en ambos sentidos, potencias de dos | unos vs ceros; octeto activo |
| 2 | Network, broadcast y hosts disponibles | confundir red/primer host o difusión/último |
| 3 | prefijo más largo que admite N hosts; misma subred | total de direcciones vs hosts; saltos y límites |
| 4 | división FLSM, p+s; orden de bloques y octetos | confundir número de hosts y subredes; no alinear |
| 5 | sumarización exacta CIDR, VLSM, prefijo más largo de rutas | agregar demasiado, solapar, huecos, elegir métrica antes de longitud |
| 6 | /31 punto a punto, /32 ruta de host, red privada y conceptos IPv6 | aplicar resta −2 de LAN a todo; IPv6 no usa broadcast IPv4 |

Ejemplo original: 172.20.47.150/20. Máscara 255.255.240.0; salto en tercer octeto 16; red 172.20.32.0; difusión 172.20.47.255; hosts 172.20.32.1–172.20.47.254; 2^12−2=4094. La fórmula LAN ordinaria se aplica a prefijos hasta /30; /31 compatible RFC3021 en enlaces punto a punto y /32 ruta host requieren interpretación específica. El nivel básico del piloto practica /24–/30; examen atraviesa octetos con /16–/30; avanzado añade VLSM, casos especiales, prefijo más específico. IPv6 queda como conocimiento relacionado, no generador actual.

Entrenamiento inicial: 10 preguntas mixtas sin apuntes. Si ≥9/10 en dos semillas diferentes y tiempo habitual 60–90 s por básico, reducir memorizar teoría y avanzar a casos integrados. Si falla, 5–10 ejercicios del tipo/error específico, no leer todo de nuevo. Sesiones de 10–15 min/día como punto de partida; no objetivo rígido. Simulacro de 20 preguntas con penalización C−E/3, ideal ≥14 directos en dos casos inéditos completos; si no se alcanza, identificar qué familias aportan mejora por minuto.

### Primer caso integrado, diseñado para siguiente fase
Organismo ficticio, red 192.168.44.0/23. Repartir en cuatro redes iguales (cada una /25): oficinas 192.168.44.0/25; soporte 192.168.44.128/25; aplicaciones 192.168.45.0/25; gestión 192.168.45.128/25. Segundo bloque: difusión 192.168.44.255, hosts .129–.254, 126 asignables. Tabla sintética /0 salida A, 192.168.45.0/24 salida B, 192.168.45.0/25 salida C: destino 192.168.45.94 usa C. Un host .45.94/25 con gateway .44.1 no tiene la pasarela en su subred; caso convencional. DHCP relay, IP helper en Cisco IOS; no atribuir esa sintaxis a todo fabricante. Contrastar diferencia DHCP/DNS/ARP y comando ip route show/get de Linux vs route print de Windows. Todo en caso hipotético; sin cambiar red real. Prototipo actual genera preguntas individuales; compartir escenario de varias preguntas es precisamente la siguiente etapa.

## Prototipo de ejercicios (sin Codex, sin APIs ni cambio de producción)
Carpeta [systems-lab](systems-lab/):
- [subnetting-lab.html](systems-lab/subnetting-lab.html) archivo autónomo, descargar y abrir localmente; sin dependencias/red, 13 familias, tres niveles, modo entrenamiento y simulacro, 4 opciones con etiquetas de error, semilla reproducible, tiempo, penalización y exportación JSON.
- [subnetting-engine.mjs](systems-lab/subnetting-engine.mjs) motor determinista independiente, funciones de IPv4 y generación de variantes; reutilizable después de aceptación en AstroXmind.
- Tests: subnetting-test.mjs, subnetting-oracle.py, subnetting-dom-test.mjs. Ejecutar desde esta carpeta de documentación (padre de systems-lab) usando Node 24 y Python 3: node systems-lab/subnetting-test.mjs; python3 systems-lab/subnetting-oracle.py; node systems-lab/subnetting-dom-test.mjs. El primer test genera JSON temporal de 6500 preguntas, no se versiona. Verificados 500 por familia, opciones distintas, un único correcto, determinismo, 33 prefijos ida/vuelta y cálculo de notas; oráculo independiente Python ipaddress 6500/6500. Harness DOM: ambos modos, selección, vacía, nota 2.67/5, corrección diferida, export y nueva sesión. Navegador real no disponible (ejecutable Chromium ausente); no afirmar aceptación visual o física en TCL/Windows. Probar localmente.
- Límites: solo IPv4, VLSM patrón de tres redes descendentes (varían hosts y direcciones), tablas de rutas simplificadas; no confundir /31 con LAN; no IPv6 ni escenario compartido automático aún. Generación sintética etiquetada, sin peso/frecuencia oficial. No se guarda historial en servidor; export via descarga voluntaria.

## Cómo encajará en AstroXmind al validar
Cada ejercicio trae conocimiento de referencia (kb-ipv4-cidr, kb-ipv4-limites, kb-ipv4-capacidad y rutas), semilla+índice, alternativas con tag de error, solución y explicación. Identificadores aún provisionales, resolver a ID canónico sin duplicar; un evento de estudio por respuesta efectivamente contestada, diferenciar visita de intento, cronómetro, respuesta elegida, revisión y error. El JSON exportado es un evento sintético, no pregunta histórica. Importación de eventos no implementada ni activada. Usar repetición enfocada al error; prioridad dinámica por frecuencia histórica separada y rendimiento, no recalcular frecuencia por ejercicios artificiales.

## Plan B
Mantener Desarrollo con conocimientos ya adquiridos (SQL, programación, web, UML, Git) mediante diagnóstico breve cada 7–10 días de estudio si hay tiempo; no una segunda preparación completa. Si no alcanzamos margen estable de Sistemas o falta tiempo, comparar dos casos inéditos equivalentes del mismo bloque común II; elegir la modalidad que arroje mayor nota neta personal y seguridad. Revisar 7–10 días antes del examen, sin perjuicio de inspeccionar brevemente ambos supuestos el día de la prueba. No sacrificar IA y novedades en ningún plan.

Siguiente: TAI-KB-SYSTEMS-LAB-02 (validación física y generador de escenarios multi-pregunta sobre subnetting, routing, DHCP/VLAN y salida de comandos; luego ejercicios Linux/Windows, contenedores/AD/backup; analizar resultados personales). Mantener TAI-KB-APROBADO-02 para certificación y unidades de estudio, con Sistemas como modalidad preferida.
