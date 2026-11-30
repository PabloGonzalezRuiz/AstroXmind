# Criterios de transformación editorial

Registro normativo vivo · TEM-01 · 30-11-2026

Aplicar a cualquier texto de entrada destinado a la wiki, independientemente del formato de origen. No implica crear una interfaz ni un laboratorio. Consultar antes de transformar contenido y ampliar únicamente con criterios acordados.

## Reglas aprobadas

- **EDT-01 — Jerarquía semántica:** una enumeración introducida por dos puntos se representa como hijos del enunciado introductor, con un nivel adicional de sangría. Determinar el final por continuidad gramatical, significado y puntuación; el elemento que cierra la enumeración con punto sigue siendo hijo. El siguiente apartado independiente recupera el nivel anterior. Una mayúscula es un indicio, no una condición suficiente (siglas, nombres propios, etc.). No aplicar automáticamente a todos los elementos posteriores.
- **EDT-02 — Conjunciones:** al dividir una coordinación por y/e/o/u, dejar la conjunción al final del fragmento anterior, no al comienzo del siguiente. Ejemplo: «patatas y» / «peras».
- **EDT-03 — Puntuación:** al segmentar por coma, punto, punto y coma o dos puntos, conservar el signo al final del fragmento anterior. No duplicar ni eliminar signos.
- **EDT-04 — Fidelidad y trazabilidad:** preservar palabras, orden y puntuación de la fuente; la recomposición de fragmentos debe recuperar el original, distinguiendo sangría y separadores estructurales añadidos. Mantener IDs existentes al corregir jerarquía y recalcular códigos derivados cuando proceda. No alterar fuentes originales.
- **EDT-05 — Ambigüedad:** revisar cada enumeración en contexto; dejar los casos dudosos pendientes de decisión explícita.

## Ejemplo de estructura

```text
Tramitación:
  registros,
  notificaciones y
  uso de medios electrónicos.
Apartado independiente.
```

Ejemplo ilustrativo, no transcripción oficial.

## Objetivo de interoperabilidad

Obtener Markdown estructurado conforme a estas reglas y, cuando corresponda, convertirlo al contrato PMD vigente para representar el mismo contenido mediante tabla de árbol u otros componentes, sin reescribir el texto para cada representación. Separar reglas editoriales de estilos y renderizado.

## Estado

Criterios acordados; implementación y revisión del bloque I de TAI 2025 pendientes. No se certifica que los datos existentes ya cumplan estas reglas. Incorporar futuras reglas con ID estable, fecha, ejemplos y pruebas de regresión.

## Excepción: transcripción fiel

Cuando se solicite una transcripción lo más fiel posible (como los apuntes de Aurora), no aplicar automáticamente la segmentación ni la reorganización editorial. Preservar la estructura de origen. El protocolo específico de transcripción se definirá aparte; no modificar Aurora.
