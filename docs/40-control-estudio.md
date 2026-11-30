# Control de estudio · EST-01

El seguimiento personal vive exclusivamente en `AstroXmind-Datos/ControlEstudio/`. La wiki pública contiene código de interfaz, no registros. El historial de 2018 es una fuente inmutable, no una nueva convocatoria ni un programa aprobado. Los campos NºEST y NºEST2 se conservan por separado; vacío significa desconocido, cero explícito significa cero, nunca se suman por defecto. La prioridad histórica es independiente de la prioridad calculada (0 baja, 1–2 media, 3+ alta) y su ajuste manual. Los marcadores históricos son pistas, no preguntas oficiales verificadas. Un evento de repaso tiene ID único, fecha y nodo; un intento de test añade preguntaId y acierto. El ID de nodo del catálogo es estable aunque varíen sus apariciones en convocatorias. Los vínculos de filas históricas se autorizan manualmente; los códigos repetidos no se fusionan por heurística. El registro de preguntas oficiales es idempotente por pregunta y nodo. El contrato está preparado para integrar el futuro motor de test sin tocar Aurora.

## RAU: preparación previa obligatoria

El primer DOCX lo proporciona Pablo. Se conserva intacto y se procesa por fases repetibles: inventario y procedencia, extracción con títulos e imágenes, limpieza de espacios y elementos de página, Markdown limpio, segmentación e identificadores de fragmentos. El RAU preparado es la fuente de conocimiento consultable antes del análisis de preguntas. No requiere clasificación definitiva por el temario vigente. Cada fragmento mantiene ID estable, ruta original, huella y estado (sin promover, propuesto, aprobado/promovido). Una fase actualizada invalida o regenera sus derivados sin perder sus vínculos; nunca se borra el fragmento del RAU al promoverlo. Los procedimientos manuales (p. ej. estructura artículo/tabla árbol) y el destino elegido son metadatos persistentes.

Si una pregunta carece de cobertura, se localiza una fuente complementaria (OneDrive u otra fuente autorizada), se importa con su propia procedencia, se aplica exactamente el mismo proceso de preparación y se añade el fragmento al RAU antes de proponer su traslado. No se incorpora teoría directamente al definitivo sin pasar por el RAU. La base crecerá incrementalmente, conservando originales y detectando duplicados.

## Flujo de incorporación de teoría y preguntas TAI 2025 (siguiente fase)

1. Identificar la pregunta oficial y su referencia literal; consultar primero temario definitivo, después RAW y fuentes históricas; si no existe, buscar en OneDrive, descargar exclusivamente el DOCX necesario y conservar su ruta original y huella.
2. Extraer bloque completo o fragmento suficiente, conservar identificadores originales, estructura y procedencia. Marcar sugerencia y reglas de transformación reproducibles; no modificar originales ni publicar sin aprobación editorial.
3. Resolver la jerarquía con el programa TAI 2025 ya aceptado. Reutilizar bloque, tema, apartado y ascendientes existentes; crear los que realmente falten antes del fragmento, con identidades estables y una aparición por contexto. No inventar una segunda convocatoria ni duplicar un padre existente. Mantener correspondencia RAW → nodo definitivo; una relación pregunta–nodo permite múltiples nodos por pregunta y múltiples preguntas por nodo.
4. Proponer la vinculación y ubicación. Tras aprobación de Pablo, registrar la aparición definitiva y relación oficial, conservando la evidencia. La guía de estudio consume relaciones verificadas, historial y futuros intentos.

## Identificadores de pregunta: decisión pendiente

Conservar siempre literal histórico (por ejemplo BQ4 2016 TRN LBR GNR NRM PRG10) y distinguirlo de identidad canónica futura. Acordar oposición, convocatoria/año, turno/modalidad, parte general/específica o supuesto, bloque cuando proceda, tipo ordinaria/reserva, número dentro de su serie y variantes/modelos. No adoptar aún un código definitivo ni asumir que los números del Excel corresponden a 2025. Registrar casos anulados y sustituciones como estado/relación auditable, sin renumerar la identidad. Antes de importar preguntas, cerrar el contrato y probar ejemplos reales de las distintas series.

## Pruebas de aceptación EST-01

- Abrir el control con token autorizado, buscar un registro histórico por código o pregunta, distinguir conteo histórico de verificado.
- Registrar un repaso y recargar; comprobar persistencia y fecha. Ajustar prioridad y comprobar orden/filtros.
- Cargar catálogo, asociar explícitamente un registro histórico y comprobar que su historial permanece. No realizar una asociación real de prueba sin validación del usuario.
- Confirmar que los datos no están incluidos en la wiki pública y que la sesión revocada limpia el panel.
- La importación efectiva de exámenes, reconciliación de códigos, promoción RAW y registro automático de test quedan pendientes de sus propias puertas de aceptación.
