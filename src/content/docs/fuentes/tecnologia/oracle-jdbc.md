---
navigation:
  id: Fuentes.Oracle.JDBC
  parent: Fuentes
  order: 45480
title: "Oracle — JDBC: acceso a datos y tipos de controladores"
slug: fuentes/tecnologia/oracle-jdbc
---

Fuente canónica parcial ampliable: Java Database Connectivity (JDBC) es la API de Java para acceso a datos, mediante un controlador que traduce las operaciones de la aplicación para el sistema de datos. [Oracle Java JDBC API](https://docs.oracle.com/javase/7/docs/technotes/guides/jdbc/). Programa III.5.

<h2 id="ref-kb-jdbc-driver-types">Cuatro tipos de controladores JDBC</h2>

✅ 2023 P41 B. La clasificación distingue **cuatro** arquitecturas de controlador, no tres.

| Tipo | Arquitectura | Intermediación |
| --- | --- | --- |
| 1 | Puente JDBC–ODBC | Convierte llamadas JDBC a ODBC; requiere controlador ODBC y componentes del cliente. El puente suministrado por Oracle se retiró del JDK 8. |
| 2 | API nativa | Java y llamadas a bibliotecas nativas del proveedor, instaladas en el cliente (por ejemplo OCI). |
| 3 | Protocolo de red + middleware | Java puro en cliente; servidor intermedio traduce al protocolo propio del SGBD. |
| 4 | Protocolo nativo del SGBD | Java puro, comunica directamente con el servidor de base de datos sin el middleware de traducción del tipo 3. |

A atribuye al tipo 1 la arquitectura de tipo 4. D atribuye al tipo 2 el puente ODBC propio del tipo 1. No confundir la clasificación arquitectónica histórica con el número de versión de la API JDBC (por ejemplo JDBC 4.2). El puente concreto del JDK se retiró; no se afirma que la categoría no exista en otras implementaciones. [Oracle Database 19c, tipos JDBC](https://docs.oracle.com/en/database/oracle/oracle-database/19/adfns/application-architecture.html) · [Oracle Java SE 8, retirada del puente](https://docs.oracle.com/javase/8/docs/technotes/guides/jdbc/). [Volver a la pregunta 41](doc:TAI.Examen.Y2023.S1#ref-q-31ed362c79539e19997797d8e485a8636fbbc3d31c668c7cbb042f4b1fdcad92) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-jdbc-2023-si11">JDBC y localización de DataSource</h2>

✅ 2023 supuesto I P11 B. javax.naming proporciona JNDI para localizar recursos; javax.sql proporciona DataSource y otras interfaces JDBC. java.sql contiene las interfaces JDBC básicas. java.database y javax.io no son paquetes estándar Java SE; javax.servlet gestiona aplicaciones servlet, no conexiones JDBC. [Java SE 17 javax.sql](https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/javax/sql/package-summary.html).

<h2 id="ref-plsql-2023-si5">Oracle PL/SQL</h2>

✅ 2023 supuesto I P5 B. PL/SQL es la extensión procedimental de SQL de Oracle; permite bloques, variables, control de flujo y sentencias SQL. Los procedimientos y funciones almacenados se compilan en la base de datos. Transact-SQL corresponde principalmente a SQL Server; Fortran y COBOL son lenguajes de propósito general, no la extensión procedimental de Oracle. [Oracle PL/SQL](https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/overview.html).

<h2 id="ref-rman-2023-siir4">Oracle Recovery Manager</h2>

✅ 2023 supuesto II reserva 4 A. RMAN realiza copias y recuperación de Oracle Database. DUMPALL, ORACLE_BCK y COPYDB no son el comando Oracle solicitado; pg_dumpall pertenece a PostgreSQL. [Oracle RMAN](https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/).

<h2 id="ref-theory-2023-p55">JDBC y tecnologías frontend</h2>

✅ 2023 P55 D. JDBC es la API Java de acceso a bases de datos; Angular es framework web, Bootstrap toolkit frontend y React biblioteca de interfaces. La denominación framework puede ser imprecisa para React.
