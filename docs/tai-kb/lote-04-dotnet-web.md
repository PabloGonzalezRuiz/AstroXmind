# Lote 04 — .NET y tecnologías web
Borrador no publicado. Convocatoria 2025, ordinario 23-05-2026, turno libre, supuesto I, no reserva. Claves provisionales.

## kb-dotnet-trace — Trazas y diagnóstico
System.Diagnostics.Trace permite emitir mensajes de diagnóstico mediante Trace.WriteLine y Trace.TraceInformation/Warning/Error. Debug.WriteLine se condiciona a DEBUG; las llamadas Trace se condicionan a TRACE, habitualmente definido también en Release, según configuración. TraceListener recibe salida (por ejemplo TextWriterTraceListener); TraceSource permite fuentes y niveles configurables. No confundir trazas con excepciones ni con Console.WriteLine. ILogger es una alternativa de logging estructurado en .NET moderno. Ejemplo: Trace.TraceWarning("Dato inválido");. Fuente de consulta: https://learn.microsoft.com/dotnet/api/system.diagnostics.trace

## kb-csharp-async — Programación asíncrona
async permite await dentro del método; await espera una operación awaitable sin bloquear necesariamente el hilo. Task representa operación sin resultado, Task<T> con resultado, ValueTask y ValueTask<T> son alternativas. async void se reserva normalmente para manejadores de eventos; no permite esperar al llamador. Ejemplo: async Task<int> DevolverDato(){ await Task.Delay(100); return 42; }. Entre las opciones recuperadas B8, async Task DevolverDato() es la firma válida (sin resultado); si debe devolver int se usa Task<int>. Thread no es tipo de retorno async válido y await no es modificador de declaración. Async no implica crear hilo ni paralelismo. Fuente: https://learn.microsoft.com/dotnet/csharp/asynchronous-programming/

## kb-html-structure — Estructura HTML5
<!DOCTYPE html> activa modo estándar; html contiene head (metadatos, title) y body (contenido). div es contenedor genérico, id debe ser único. Ejemplo: <!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Alumnos</title></head><body><div id="alumnos"></div></body></html>. No existe <!HTML5> ni atributo version="5" requerido; container no es elemento HTML estándar. Algunas etiquetas pueden omitirse bajo condiciones del estándar; no confundir tolerancia del navegador con conformidad. Fuente: https://html.spec.whatwg.org/

## kb-xml-wellformed — XML bien formado
Un documento XML tiene exactamente un elemento raíz, etiquetas correctamente anidadas y cerradas, nombres sensibles a mayúsculas, atributos entre comillas y caracteres reservados escapados. Declaración XML opcional, si existe al inicio. Ejemplo: <?xml version="1.0" encoding="UTF-8"?><alumno><id_alumno>10</id_alumno><nombre>Ana</nombre></alumno>. Bien formado no implica válido respecto de DTD o XSD. Fuente: https://www.w3.org/TR/xml/

## kb-xml-attributes — Atributos XML
Sintaxis <alumno id="10" activo='true'/>. Valores siempre entre comillas simples o dobles; no repetir nombre de atributo en el mismo elemento. Escapar & como &amp; y < como &lt;; escapar comilla delimitadora mediante &quot; o &apos; cuando corresponda. Atributos no son elementos hijos; no contienen marcado anidado. Los tipos y restricciones pueden definirse mediante DTD/XSD. Fuente: https://www.w3.org/TR/xml/#sec-starttags

## METADATA-01 — Cobertura e importancia
| Unidad | Origen | ID modelo 1 | ID modelo 2 | Resultado técnico | Evidencia |
|---|---|---|---|---|---|
| kb-dotnet-trace | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:8` | `Libre-2026-2026Libre1Mod2:supuesto i:0:9` | Trazas .NET; letra pendiente | Inventario; texto pendiente |
| kb-csharp-async | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:9` | `Libre-2026-2026Libre1Mod2:supuesto i:0:8` | b en B: async Task DevolverDato() | B texto y opciones; A pendiente |
| kb-html-structure | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:10` | `Libre-2026-2026Libre1Mod2:supuesto i:0:12` | b en A | A texto y provisional; B pendiente |
| kb-xml-wellformed | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:11` | `Libre-2026-2026Libre1Mod2:supuesto i:0:11` | b en A | A texto y provisional; B pendiente |
| kb-xml-attributes | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:12` | `Libre-2026-2026Libre1Mod2:supuesto i:0:10` | Atributos entre comillas; letra pendiente | Inventario; texto pendiente |
Cada unidad: una pareja candidata distinta, dos ocurrencias, un año efectivo, cero definitivas certificadas, cero dependencias contabilizadas. Grupo de equivalencia provisional = pareja de IDs; no inventar hash. Código editorial pendiente de contrato histórico completo. IDs reconstruidos según banco e inventario; cotejo pendiente donde no se recuperó registro. UID recuperados: HTML A q-7c239adc549b7d15c5149a0acb6ae3c28c581a9630cd9ee02b7f9976ac28b3f3; XML A q-c2699c2e6eb1128bcd8598cd63ee4906e353f2699c563d53cb117ee18b9255e7; async B q-724c79831315a5b953badaba33e960006e5f6166103b5e68062e1054525993ff. Resto pendiente. Asociaciones candidatas III.5 (.NET), III.7 (HTML/XML). Fuentes técnicas indicadas, no abiertas; ejemplos no ejecutados; PDF definitivo no cotejado. Recorridos candidatos global y 2026: cinco unidades.

Siguiente lote: Fetch JavaScript, TensorFlow Python, interacción dinámica web, REST registro recurso (A13–16/B14,15,13,18). Recuperar textos y respuestas; mantener pendientes anteriores.

LOTE-16: kb-html-structure A52/B53 y kb-xml-wellformed A53/B52 incorporadas; ambas frecuencia ordinaria acumulada 2, reserva 0. Véase [lote 16](lote-16-web-accesibilidad-mfa.md) para contenido y UID.
