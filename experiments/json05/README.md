# Gemini en el laboratorio y en lotes

Prototipo de servidor inactivo. No hay temporizador instalado, conexión de interfaz ni despliegue. Los ensayos HTTP del 159 son independientes de esta cola. Ejecutar node --test experiments/json05/*.test.mjs desde la raíz con Node 24.

El servidor debe invocar step de queue.mjs con un archivo privado persistente por modelo y versión, compartido por ambas vías, y un transporte creado con geminiTransport. Inyectar la clave exclusivamente en el servidor. Entregar uno o más objetivos 07 en items. Para continuar pasar items vacío. Cada turno hace como máximo una llamada con las siete partes. El planificador debe despertar al alcanzar state.next y la fecha due más temprana entre los trabajos queued. Detenerlo sin pendientes o si existe paused. No usar discos efímeros de Actions como almacenamiento duradero.

- Valores iniciales para el piloto, sujetos a la cuota real. Una solicitud simultánea y al menos 10 segundos desde la respuesta anterior. Para 429 y 500/502/503/504 respetar Retry-After y esperar al menos 30 s, 2 min y 10 min, con hasta 25 % de variación. Tras tres fallos transitorios consecutivos esperar al menos 15 minutos en toda la cola. Máximo cuatro intentos por artículo. Un 429 sin plazo exige revisar cuota.
- 401/403/404 pausan la cola. Tras corregir la causa, resume permite continuar con pendientes. Los rechazados y agotados requieren revisión individual. Ante entrega incierta revisar el consumo antes de decidir una nueva solicitud. No repetir automáticamente JSON inválido, divergencia literal o lectura incorrecta.
- El archivo privado contiene el texto y las propuestas PMD, sin claves. Proteger el directorio, excluirlo de Git y aplicar retención. Se deduplica por modelo, huellas de las reglas y objetivo exacto. Los resultados esperan aprobación. Si queda un archivo de bloqueo después de una caída, verificar que el proceso terminó antes de retirarlo. El trabajo interrumpido queda incierto.
- Antes de uso masivo conectar almacenamiento y planificador persistentes, establecer presupuestos diarios de gasto y tokens, configurar cuotas reales y comprobar recuperación tras caída. No usar este prototipo local con varios servidores sin coordinación distribuida.

## Piloto HTTP de un artículo

service.mjs expone POST /api/generar-pmd solo en 127.0.0.1 con puerto efímero y un token aleatorio. El cliente local envía JSON con titulo y cuerpo. startPilot recibe el modelo, un transporte privado y enabled explícito. Admite una única generación por instancia y devuelve una propuesta PMD pendiente de revisión cuando pasan la validación y la lectura TreeTable. Los seis documentos se cargan en servidor y el séptimo se construye con el texto recibido. No hay despliegue, caché ni reintentos automáticos. La cola se prueba por separado. El conversor sigue limitado a apartados numerados consecutivos.

En Node 24, ejecutar node --test experiments/json05/service.test.mjs para verificar los tres pilotos sin red externa. El transporte de pruebas reproduce respuestas archivadas, sin credenciales. Para procesar otras leyes se deberá comprobar la numeración, incluidos artículos sin apartados y letras internas.

## Groq con GPT-OSS 120B

Desde la raíz, `node experiments/json05/groq-cli.mjs 040` lee los siete TXT, prepara una petición con un mensaje de instrucciones y siete partes de texto, y simula la respuesta usando el archivo del piloto. Admite 040, 099 y 159. La salida estándar contiene PMD y el diagnóstico va por stderr. La opción --strict envía el esquema recursivo del bloque 03 como json_schema. Su aceptación remota queda por verificar. Por defecto se usa json_object. Ambos pasan por proposal.mjs y renderLab.

Solo --send habilita una llamada real y requiere GROQ_API_KEY en el entorno privado de ejecución. No se repite automáticamente. No incluir la clave en la línea de comandos ni en archivos del repositorio. Los tests locales comprueban el empaquetado y la lectura de respuestas guardadas, sin garantizar la compatibilidad del proveedor.
