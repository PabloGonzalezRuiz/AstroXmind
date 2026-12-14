# PMD-AI-03B · Entrega y recepción independiente
Fecha: 2026-12-14. PR #225. Checkpoint inicial 7c64bfd0aa20565454fe5d4d90ca11ea696eb322.
Estado: BLOQUEADO_GENERACION_INDEPENDIENTE. Preparación 4/4; respuestas 0/4; dictámenes 0/4.

## Evidencia
- 732903a35efd9b6efc19fe0fd0606c10f2470cc9 materializa los cuatro TXT de dispatch/.
- Reproducción de la concatenación definida por packets.mjs a partir de fuentes y reglas congeladas. Los SHA-256 de reglas, anexo, fuentes y cuatro solicitudes coinciden con requests.json. SHA-256 implementado localmente y contrastado con el vector abc.
- Diff del commit limitado a cuatro TXT nuevos. Lectura posterior por identificador de commit correcta.
- No se ejecutó Node ni se repitieron las pruebas 03A en este entorno. No se dispone de clon local ni de sesiones independientes verificables. No se han generado respuestas. No se han utilizado servicios de inferencia externos.
- No se modifican reglas, fuentes, matriz, consumidor, pines ni producción. No fusionar, desplegar o iniciar fase 2.

## Entrega individual
Un operador, no el generador ni el evaluador, descarga cada TXT de dispatch/. Verifica su SHA-256 con requests.json. Para cada uno abre un contexto manual limpio autorizado, sin historial, memoria, herramientas, repositorio, archivos adicionales, respuestas previas ni rúbrica. Pega exclusivamente el contenido íntegro del TXT, no el nombre del archivo, este documento ni el manifiesto. Mantiene modelo y configuración constantes. No se presume que un chat nuevo por sí solo demuestre aislamiento. Si no puede acreditarse, registra el intento como no acreditado y no lo incluye en la comparación concluyente.

## Recepción privada, antes de cotejar
Conservar fuera del repositorio y fuera de los contextos del generador los cuatro originales de respuesta completos (UTF-8, sin editar, sin recortar envolturas, sin corregir errores), con la ficha privada individual del operador:
- nombre de solicitud y hash de solicitud;
- agente y modelo/version observable; configuración observable, fecha/hora UTC y contexto individual (identificador local sin datos de cuenta);
- estado de memoria/historial, herramientas, archivos/referencias disponibles, y evidencia observable de aislamiento;
- incidencias, desconocidos, hash SHA-256 de los bytes de respuesta y nombre local del archivo.

Desde la raíz de un checkout del laboratorio con Node 24, usando rutas privadas existentes y un nombre de salida nuevo por devolución:
```sh
node experiments/phase1/reserve/validate.mjs NOMBRE_TXT RUTA_TXT RESPUESTA_UTF8 AGENTE EVIDENCIA_NUEVA.json
```
El validador existente congela respuesta y hash sin sobrescribir y emite diagnósticos; su campo isolation permanece unverified. No cambiarlo por inferencia: conservar la ficha externa. Contrastar el hash de los bytes con responseHash y comprobar que el archivo es UTF-8 válido. Si falla identidad o formato, conservar el original y registrar la incidencia sin regenerar ni corregir en silencio. No transferir al generador el diagnóstico.

## Evaluación ciega
Tras congelar todas las devoluciones, el operador asigna cuatro códigos aleatorios opacos, guarda la correspondencia en archivo privado separado y entrega a un evaluador independiente sólo la fuente, propuesta y código, nunca nombre original, variante, prompt, agente o resultados de otros evaluadores. Aplicar la matriz de README.md con el juicio manual requerido. Cerrar y congelar dictámenes antes de revelar la clave. Separar ausencia de evidencia, defecto de validador y defecto de generador. No convertir diagnóstico en aprobación ni afirmar generalización con dos casos.

## Siguiente acción y reversión
Recibir cuatro devoluciones con sus fichas. Sin ellas no hay cotejo ni selección de variante. Reversión: retirar dispatch/ y este registro en la rama experimental, sin afectar a 03A.
