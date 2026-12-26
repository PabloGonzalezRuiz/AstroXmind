# Lote 07 — Reservas supuesto I
Borrador no publicado. Convocatoria 2025, examen ordinario 23-05-2026, turno libre, supuesto I, reserva=true.

## kb-github-workflows — GitHub Actions
Los workflows se guardan en .github/workflows/ con extensión .yml o .yaml. on define eventos, jobs agrupa trabajos, runs-on selecciona runner y steps define pasos (run o uses). Ejemplo YAML:
```yaml
name: CI
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: echo "Prueba"
```
.github/actions puede alojar acciones locales pero no es la ubicación de workflows. Relación contextual kb-git-fetch. Fuente de consulta https://docs.github.com/actions/writing-workflows/workflow-syntax-for-github-actions

## kb-tomcat-lifecycle — Ciclo de vida Catalina
Catalina es el contenedor servlet de Tomcat. Server contiene Service, que agrupa Engine y conectores; Engine contiene Host y Context. LifecycleListener recibe LifecycleEvent; se puede registrar un Listener en Server de conf/server.xml e implementar limpieza en AFTER_STOP_EVENT para reaccionar a la parada del servidor. Distinguir AFTER_STOP_EVENT de AFTER_DESTROY_EVENT y comprobar versión y componente; no afirmar garantía universal ante terminación abrupta. Un shutdown hook de JVM no garantiza orden relativo a otros hooks; @PreDestroy corresponde al ciclo de vida de objetos gestionados; Valve intercepta peticiones, no es listener de parada. Respuesta provisional c. Fuente https://tomcat.apache.org/tomcat-10.1-doc/config/listeners.html y https://tomcat.apache.org/tomcat-10.1-doc/api/org/apache/catalina/Lifecycle.html

## kb-git-data-model — Modelo de datos e internals
Objects almacena contenido direccionado por hash; References apunta a objetos (ramas/tags); Index representa área de preparación; Reflogs registra cambios locales de referencias cuando está habilitado. Distinguir esta clasificación pedagógica de los cuatro tipos de objetos Git: blob (contenido), tree (entradas de directorio), commit (instantánea, padres y metadatos), tag (etiqueta anotada). La pregunta usa la primera clasificación, provisional a; la terminología no es una taxonomía universal, no confundir con tipos de objetos. Reutilizar kb-git-fetch mediante enlace conceptual, sin aumentar su frecuencia directa. Fuente https://git-scm.com/book/en/v2/Git-Internals-Git-Objects y https://git-scm.com/docs/gitglossary

## kb-algorithm-greedy — Algoritmos voraces
Elige en cada paso la alternativa local más favorable según criterio, sin reconsiderar normalmente decisiones anteriores. No garantiza óptimo global en problemas arbitrarios; requiere propiedad de elección voraz y estructura adecuada, con demostración. Ejemplos: selección de actividades por finalización más temprana, Kruskal, Prim, Dijkstra con pesos no negativos. Contraejemplo monedas 1,3,4 para total 6: voraz 4+1+1 frente a óptimo 3+3. Diferenciar programación dinámica (subproblemas y reutilización) y divide y vencerás (divide y combina). Respuesta b.

## kb-oracle-create-user — Usuarios Oracle
Sintaxis CREATE USER nombre IDENTIFIED BY contraseña; ejemplo ilustrativo CREATE USER EDUCA_USER IDENTIFIED BY "SustituirPorSecretoSeguro"; no usar contraseña literal del examen en producción. Crear usuario no concede automáticamente conexión: GRANT CREATE SESSION TO EDUCA_USER; conceder privilegios mínimos adicionales según necesidad. En arquitectura multitenant distinguir usuario local en PDB y común en CDB (reglas de prefijo y configuración). CREATE USER es DDL de administración, GRANT concede privilegios; no confundir con CREATE TABLE ni restricciones UNIQUE. Relación contextual kb-sql-unique. Fuente https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-USER.html

## METADATA-01
| Unidad | Origen | ID A | ID B | UID A | Respuesta provisional A |
|---|---|---|---|---|---|
| kb-github-workflows | directo reserva | Libre-2026-2026Libre1Mod1:supuesto i:1:1 | Libre-2026-2026Libre1Mod2:supuesto i:1:1 | q-5642078a870118eaaaa3764f27a6fa6d8a360a614ede4fb171855bd588fde3e9 | b |
| kb-tomcat-lifecycle | directo reserva | Libre-2026-2026Libre1Mod1:supuesto i:1:2 | Libre-2026-2026Libre1Mod2:supuesto i:1:2 | q-f0d2fb83317429eef6ee08914ff4ed1688e62fdba01bc1f6591c1e9b6b71f73f | c |
| kb-git-data-model | directo reserva | Libre-2026-2026Libre1Mod1:supuesto i:1:3 | Libre-2026-2026Libre1Mod2:supuesto i:1:3 | q-0d94aea069b76ee15ef1a3eea1b3975657f17ba29624ac8b3bc885625dfce0df | a |
| kb-algorithm-greedy | directo reserva | Libre-2026-2026Libre1Mod1:supuesto i:1:4 | Libre-2026-2026Libre1Mod2:supuesto i:1:4 | q-8007cd594f0fb39250dd0d019fef6beeffbbbc768e3dc31a16d4ac0c2f3e162b | b |
| kb-oracle-create-user | directo reserva | Libre-2026-2026Libre1Mod1:supuesto i:1:5 | Libre-2026-2026Libre1Mod2:supuesto i:1:5 | q-b011b78f3e57e0286708b6f4cabc09aa2b9d757b2dff590dcc4962ef9d66a49c | d |
Cada unidad: frecuencia ordinaria 0, frecuencia reserva candidata 1, dos ocurrencias, un año efectivo, cero certificadas, activación como sustituta desconocida. Grupo de equivalencia provisional = pareja IDs; B según inventario, pendiente cotejo individual; códigos editoriales pendientes. Asociaciones candidatas III.9, III.5, III.9, II.3, IV.2/III.3 respectivamente. Fuentes técnicas no abiertas; ejemplos no ejecutados; definitivas no cotejadas. Incluir en ruta de estudio global y anual con indicador reserva, no en puntuación ordinaria hasta confirmar sustitución.

Siguiente lote: supuesto II normal A4–8, recuperar equivalencias B y textos del índice; reutilizar redes ya cubiertas A1–3. Antes de redactar identificar tema exacto y no duplicar nodos.

## CERT-04B — Identidad verificada contra bank.json
Prevalece sobre pendientes anteriores. Parejas A/B del supuesto I reserva.

| A/B | UID A | UID B | A provisional |
|---|---|---|---|
| 1/1 | q-5642078a870118eaaaa3764f27a6fa6d8a360a614ede4fb171855bd588fde3e9 | q-f61742a009c6b09e974ba9703d980b22d833b389bd6e99ff79084cd90e697905 | b |
| 2/2 | q-f0d2fb83317429eef6ee08914ff4ed1688e62fdba01bc1f6591c1e9b6b71f73f | q-6254f8aa38fec5bbf42795168c41c6f0c22101c40d94b1c371e53ae3d3a6c6fe | c |
| 3/3 | q-0d94aea069b76ee15ef1a3eea1b3975657f17ba29624ac8b3bc885625dfce0df | q-c5535f9cd58bbde78b3eca347c19170b01c29a375e20021421ce958dd0aa671d | a |
| 4/4 | q-8007cd594f0fb39250dd0d019fef6beeffbbbc768e3dc31a16d4ac0c2f3e162b | q-d38a90003fd5aae5db30fedd4280b4fc75e1b9d68760e4b21207148199c1bd5a | b |
| 5/5 | q-b011b78f3e57e0286708b6f4cabc09aa2b9d757b2dff590dcc4962ef9d66a49c | q-697dcf7905e7ac305a0496953628bb18f9bd3faf2f587d69e5b365f6ad586110 | d |
Todas las parejas de esta tabla tienen duplicate_group idéntico.
