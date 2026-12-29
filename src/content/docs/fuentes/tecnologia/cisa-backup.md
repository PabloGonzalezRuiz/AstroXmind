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

<span id="ref-kb-backup-full"></span>

## Copia completa

Copia todos los datos seleccionados; restauración desde esa copia.

⚠ 2023 P64 D. Todos los datos del conjunto seleccionado, aunque no hayan cambiado. [Bacula: nivel Full](https://bacula.org/13.0.x-manuals/en/main/Configuring_Director.html). [Volver a la pregunta 64](doc:TAI.Examen.Y2023.S1#ref-q-e198fbde704b484f69a74596ca4e5229209cbffed96c5e22a0fbd6d11342a9c1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<span id="ref-kb-backup-differential"></span>

## Copia diferencial

Copia cambios desde la última copia completa; restauración con la completa y la última diferencial.

✅ 2023 P64 B. [Bacula: Differential](https://bacula.org/13.0.x-manuals/en/main/Configuring_Director.html) · [SQL Server: Differential backups](https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/differential-backups-sql-server). Ejemplo: completa el domingo, diferencial lunes (cambios desde domingo) y diferencial martes (cambios desde domingo; no solo lunes). Recuperación convencional al martes: completa más diferencial del martes. [Volver a la pregunta 64](doc:TAI.Examen.Y2023.S1#ref-q-e198fbde704b484f69a74596ca4e5229209cbffed96c5e22a0fbd6d11342a9c1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<span id="ref-kb-backup-incremental"></span>

## Copia incremental

Copia cambios desde la última copia pertinente; restauración convencional con la completa y la cadena de incrementales.

⚠ 2023 P64 C. Una incremental del martes registra cambios desde la copia pertinente del lunes; restaurar requiere la base y los incrementos/series dependientes necesarios. Bacula puede tomar como precedente completa, diferencial o incremental. [Bacula: Incremental](https://bacula.org/13.0.x-manuals/en/main/Configuring_Director.html). [Volver a la pregunta 64](doc:TAI.Examen.Y2023.S1#ref-q-e198fbde704b484f69a74596ca4e5229209cbffed96c5e22a0fbd6d11342a9c1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

Localizador editorial; referencia complementaria candidata: https://www.ibm.com/think/topics/backup-and-recovery.

<h2 id="ref-kb-backup-321-contraste">Snapshot frente a copia de seguridad</h2>

Snapshot: representación del estado de datos o volúmenes en un instante, a menudo con cambios diferenciales o copy-on-write; puede depender del almacenamiento original. Backup: copia individualizable destinada a recuperación ante pérdida y debe conservarse de forma independiente y probarse. Un snapshot sin copia independiente no sustituye la estrategia 3-2-1; no todos los snapshots son réplicas completas.

Fuentes: [Referencia 1](https://www.cisa.gov/news-events/news/options-backing-your-data) · [Referencia 2](https://cloud.ibm.com/docs/vpc?topic=vpc-fs-snapshots-faqs).

<h2 id="ref-backup-2023-p64">Diferencial frente a incremental, completa y espejo</h2>

✅ 2023 P64 B. Comparación de [completa](doc:Fuentes.CISA.Backup#ref-kb-backup-full), [diferencial](doc:Fuentes.CISA.Backup#ref-kb-backup-differential) e [incremental](doc:Fuentes.CISA.Backup#ref-kb-backup-incremental) según denominación general empleada en el examen, confirmada por Bacula. Existe terminología específica de productos: Netezza denomina cumulative a la copia desde última completa y differential a la copia desde la anterior. No trasladar sin contexto los nombres entre productos. [IBM Netezza: Incremental backups](https://www.ibm.com/docs/en/netezza?topic=nc-incremental-backups-3). IV.2. [Volver a la pregunta 64](doc:TAI.Examen.Y2023.S1#ref-q-e198fbde704b484f69a74596ca4e5229209cbffed96c5e22a0fbd6d11342a9c1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h3 id="ref-kb-backup-mirror">Copia espejo / sincronización</h3>

⚠ P64 A. Una réplica espejo mantiene en destino una representación del estado del origen. Si se configura para propagar borrados (por ejemplo opción delete de rsync), la desaparición en origen se propaga al destino. No toda sincronización elimina ficheros ni una réplica sin versiones garantiza recuperación histórica. [rsync: opción --delete](https://www.samba.org/ftp/rsync/rsync.1.html) · [contraste snapshot/backup independiente](doc:Fuentes.CISA.Backup#ref-kb-backup-321-contraste). [Volver a la pregunta 64](doc:TAI.Examen.Y2023.S1#ref-q-e198fbde704b484f69a74596ca4e5229209cbffed96c5e22a0fbd6d11342a9c1) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
