---
navigation:
  id: Fuentes.CISA.Backup
  parent: Fuentes
  order: 44010
title: "CISA — copias de seguridad"
slug: fuentes/tecnologia/cisa-backup
---

[Fuente candidata](https://www.cisa.gov/news-events/news/options-backing-your-data). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

## Regla 3-2-1

Tres copias de los datos, en dos tipos de soporte, una fuera de la ubicación principal. Verificar restauración y proteger copias frente a ransomware.

## Copia completa

Copia todos los datos seleccionados; restauración desde esa copia.

<span id="ref-kb-backup-differential"></span>

## Copia diferencial

Copia cambios desde la última copia completa; restauración con la completa y la última diferencial.

## Copia incremental

Copia cambios desde la última copia pertinente; restauración convencional con la completa y la cadena de incrementales.

Localizador editorial; referencia complementaria candidata: https://www.ibm.com/think/topics/backup-and-recovery.

<h2 id="ref-kb-backup-321-contraste">Snapshot frente a copia de seguridad</h2>

Snapshot: representación del estado de datos o volúmenes en un instante, a menudo con cambios diferenciales o copy-on-write; puede depender del almacenamiento original. Backup: copia individualizable destinada a recuperación ante pérdida y debe conservarse de forma independiente y probarse. Un snapshot sin copia independiente no sustituye la estrategia 3-2-1; no todos los snapshots son réplicas completas.

Fuentes: [Referencia 1](https://www.cisa.gov/news-events/news/options-backing-your-data) · [Referencia 2](https://cloud.ibm.com/docs/vpc?topic=vpc-fs-snapshots-faqs).

<h2 id="ref-backup-2023-p64">Diferencial frente a incremental, completa y espejo</h2>

✅ 2023 P64 B. La diferencial acumula cambios desde la última completa; la incremental desde la última copia pertinente. La completa copia todos los datos seleccionados. Un espejo sincronizado puede propagar borrados y no equivale a una copia diferencial ni garantiza historial recuperable. [IBM: backup and recovery](https://www.ibm.com/think/topics/backup-and-recovery).
