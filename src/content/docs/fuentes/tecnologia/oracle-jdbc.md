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

✅ 2023 supuesto I P11 B. Para localizar un recurso de conexión en una aplicación empresarial Java se puede obtener un DataSource registrado mediante JNDI y solicitar después su conexión mediante getConnection(). La API básica JDBC reside en java.sql; [cuatro tipos de controlador](doc:Fuentes.Oracle.JDBC#ref-kb-jdbc-driver-types) y [definición de JDBC](doc:Fuentes.Oracle.JDBC#ref-theory-2023-p55) se reutilizan sin duplicarlas.

| Paquete | Función |
| --- | --- |
| javax.naming | JNDI: localización y asociación de recursos por nombre (Context.lookup). |
| javax.sql | DataSource, conexiones gestionadas y otras extensiones JDBC. |
| java.sql | API JDBC básica: Connection, Statement, ResultSet, DriverManager. |
| java.io | Entrada/salida, flujos, ficheros y serialización; no javax.io. |
| javax.servlet / jakarta.servlet | API del contenedor web para tratar peticiones y respuestas; javax.servlet en versiones históricas Java EE/Jakarta EE 8 y jakarta.servlet desde Jakarta EE 9. |

java.database y javax.io no figuran como paquetes estándar en el [índice Java SE 17](https://docs.oracle.com/en/java/javase/17/docs/api/allpackages-index.html). El acceso directo por DriverManager también es posible; JNDI no es obligatorio para toda conexión. [javax.naming](https://docs.oracle.com/en/java/javase/17/docs/api/java.naming/javax/naming/package-summary.html) · [javax.sql](https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/javax/sql/package-summary.html) · [java.io](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/package-summary.html) · [Servlet 4](https://jakarta.ee/specifications/servlet/4.0/apidocs/javax/servlet/Servlet.html) · [Servlet 6](https://jakarta.ee/specifications/servlet/6.0/jakarta-servlet-spec-6.0) · [migración Jakarta](https://jakarta.ee/learn/starter-guides/a-comprehensive-beginners-guide-to-the-get-started/). III.5. [Volver a la pregunta 11](doc:TAI.Examen.Y2023.S3#ref-q-4e8f2db0cb7f46e03904095d068a9cf7a466b0f1f9cb33ea3aead119552c4fb3) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-plsql-2023-si5">Oracle PL/SQL</h2>

✅ 2023 supuesto I P5 B. PL/SQL es la extensión procedimental de SQL de Oracle; permite bloques, variables, control de flujo, excepciones y sentencias SQL. Los procedimientos y funciones almacenados se compilan y guardan en la base de datos para invocaciones posteriores; un bloque anónimo se ejecuta sin convertirlo necesariamente en un objeto almacenado permanente. [Oracle, definición](https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/overview.html) · [Referencia de subprogramas almacenados](https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/database-pl-sql-language-reference.pdf#page=312). No confundir con [Transact-SQL](doc:Fuentes.PostgreSQL.SQL#ref-kb-tsql), [Fortran](doc:Fuentes.Programming.Languages#ref-kb-fortran) o [COBOL](doc:Fuentes.Programming.Languages#ref-kb-cobol). Programa III.3/III.5. [Volver a la pregunta 5](doc:TAI.Examen.Y2023.S3#ref-q-d8b9592e66bf0ba72635a1330d86c0def5e436c89340a1aa69e8f297bbff8630) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-rman-2023-siir4">Oracle Recovery Manager</h2>

✅ 2023 supuesto II reserva 4 A. RMAN realiza copias y recuperación de Oracle Database. DUMPALL, ORACLE_BCK y COPYDB no son el comando Oracle solicitado; pg_dumpall pertenece a PostgreSQL. [Oracle RMAN](https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/).

**Fuente Oracle Backup and Recovery Guide, no API JDBC.** RMAN (Recovery Manager) es utilidad de copia y recuperación física de Oracle, incluye copias completas e incrementales: desde su consola `BACKUP DATABASE` realiza la copia completa, sujeto al estado/configuración. [Oracle 19c](https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/backing-up-database.html). B DUMPALL no es comando Oracle; se parece a [pg_dumpall](https://www.postgresql.org/docs/current/app-pg-dumpall.html) de PostgreSQL, copia lógica de un clúster en script. C ORACLE_BCK no es denominación acreditada de utilidad oficial para la operación. D COPYDB tiene homónimos reales: [MongoDB copydb](https://www.mongodb.com/docs/database-tools/mongorestore/mongorestore-examples/) retirado en 4.2 (usar herramientas dump/restore), no Oracle RMAN. No atribuir al tribunal origen concreto de los distractores. Se conserva ancla histórica de navegación, sin duplicar la unidad. IV.2/IV.4. [Volver a la pregunta 4](doc:TAI.Examen.Y2023.S6#ref-q-1ea412c9f719d32c09ee8d542100d6b3a28fe0f233299205d237fd2ab76cc01a) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)


<h2 id="ref-theory-2023-p55">JDBC y tecnologías frontend</h2>

✅ 2023 P55 D (negativa). JDBC (*Java Database Connectivity*) es la API Java de acceso a datos; utiliza controladores para interactuar con bases de datos, no se utiliza como framework frontend JavaScript. Reutiliza [clasificación de los controladores JDBC](doc:Fuentes.Oracle.JDBC#ref-kb-jdbc-driver-types) y [Oracle JDBC API](https://docs.oracle.com/javase/7/docs/technotes/guides/jdbc/). En la comparación del examen: [Angular](doc:Fuentes.Desarrollo.Herramientas#ref-kb-angular) es framework web, [Bootstrap](doc:Fuentes.Desarrollo.Herramientas#ref-bootstrap-2023-sir4) toolkit frontend CSS/JS y [React](doc:Fuentes.Desarrollo.Herramientas#ref-kb-react) biblioteca UI. La plantilla oficial D es coherente con excluir la API Java del conjunto frontend, pero llamar frameworks JavaScript a todos los demás es impreciso (especialmente React). [Volver a la pregunta 55](doc:TAI.Examen.Y2023.S1#ref-q-c02e0929057bb5e1b50c4fc5edbc5246585041e521c4355c31a0b4bcd3ee4645) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)
