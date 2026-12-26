# Lote 03 — Programación / Java
Borrador fuera de producción. Claves provisionales; convocatoria 2025, ordinario 23-05-2026.

## kb-java-exceptions — Excepciones
Throwable es raíz de Exception y Error. Las excepciones checked deben capturarse o declararse; RuntimeException y Error son unchecked. throw lanza una instancia; throws declara posibles excepciones. try/catch captura; finally normalmente se ejecuta al salir del bloque; try-with-resources cierra recursos AutoCloseable. IllegalArgumentException indica argumento inválido y es unchecked. Ejemplo: if (n < 0) throw new IllegalArgumentException();. Fuente de consulta: https://docs.oracle.com/javase/specs/jls/se25/html/jls-11.html

## kb-java-junit-exceptions — Pruebas de excepciones
JUnit Jupiter: @Test identifica prueba; assertThrows(Tipo.class, () -> llamada()) ejecuta la lambda y verifica excepción del tipo esperado o subtipo; devuelve la excepción. assertThrowsExactly exige tipo exacto. Si no se lanza o es incompatible, falla. Ejemplo: assertThrows(IllegalArgumentException.class, () -> service.obtenerMatriculas(-1));. assertEquals compara valores, no captura excepciones. Llamar directamente al método que lanza una excepción sin capturarla hace fallar la prueba. Dependencia conceptual: kb-java-exceptions. Fuente: https://docs.junit.org/current/user-guide/

## kb-java-comparison — Primitivos y referencias
int es primitivo y no tiene métodos: int x=1; x.equals(1); no compila. Usar x == 1. Para referencias == compara identidad; equals compara según implementación (Object por defecto identidad; String compara contenido). Integer es envoltorio; autoboxing no convierte automáticamente el receptor primitivo de una llamada a método. Comparar dos Integer con == puede dar resultados dependientes de identidad; Objects.equals(a,b) admite null. Desempaquetar null causa NullPointerException. Fuente: https://docs.oracle.com/javase/specs/jls/se25/html/jls-15.html

## kb-spring-rest — Controladores REST
@RestController combina @Controller y @ResponseBody. @GetMapping("/alumnos") asigna GET a un método; @PostMapping, @PutMapping, @DeleteMapping asignan otros verbos. @RequestMapping permite prefijo y configuración general. Ejemplo: @RestController class AlumnoController { private final AlumnoRepository repository; AlumnoController(AlumnoRepository repository){this.repository=repository;} @GetMapping("/alumnos") public List<Alumno> obtenerAlumnos(){return repository.findAll();} } . Supone repositorio JpaRepository y dependencias configuradas. Spring convierte el resultado mediante convertidores HTTP, habitualmente JSON. @Get, @WebController y @Rest no son anotaciones equivalentes estándar de Spring MVC. Fuente: https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann.html

## kb-maven-spring-run — Maven y ejecución
Maven usa pom.xml para dependencias, plugins y configuración. Con Spring Boot Maven Plugin configurado, mvn spring-boot:run ejecuta la aplicación; ./mvnw spring-boot:run usa wrapper en Unix, mvnw.cmd en Windows. mvn test ejecuta pruebas; mvn package empaqueta; java -jar target/aplicacion.jar ejecuta un JAR ejecutable generado. spring-boot:run es objetivo de plugin, no fase estándar. Fuente: https://docs.spring.io/spring-boot/maven-plugin/run.html

## Cobertura candidata
| Supuesto I A | B | Unidad principal | Respuesta técnica | Evidencia |
|---|---|---|---|---|
|4|5|kb-spring-rest|a: RestController y GetMapping|A texto y provisional; B opciones y hash coincidente|
|5|4|kb-java-junit-exceptions|b: assertThrows con lambda|A texto y provisional; B según inventario, pendiente texto|
|6|6|kb-java-comparison|a: int.equals no compila|B texto completo; A opciones y hash coincidente|
|7|7|kb-maven-spring-run|c: mvn spring-boot:run|A/B textos y opciones; A provisional|
Fuente: bank.json biblioteca, Libre-2026-2026Libre1Mod1/Mod2, supuesto i, reserva 0. No se han cotejado PDF originales ni definitivas en esta sesión; fuentes técnicas indicadas para revisión, no abiertas. No se han ejecutado ejemplos. Asociaciones candidatas III.5, III.2, III.9 y III.9 para pruebas JUnit según programa; verificar por versión. Excepciones es prerrequisito explícito de JUnit, no pregunta independiente. Recorridos candidatos global y 2026: cuatro unidades directamente vinculadas y una dependencia justificada; no incluir hermanos automáticamente.

Siguiente lote .NET: trazas y async/await (A8–9/B9–8), seguido de HTML/XML (A10–12/B12,11,10). Recuperar textos y respuestas, mantener pendientes definitivas y cotejos anteriores.

## METADATA-01 — Origen e importancia por unidad
Convocatoria 2025, examen ordinario 23-05-2026, turno libre, no reserva. IDs de ocurrencia reconstruidos según formato del banco e inventario; cotejo individual pendiente donde no se recuperó registro completo. Código editorial pendiente de confirmar bloque, semántica del año y sintaxis práctica. No confundir ID de ocurrencia con UID hash. Estado de respuesta según tabla anterior.

| Unidad | Origen | ID modelo 1 | ID modelo 2 | Código editorial | Relación |
|---|---|---|---|---|---|
| kb-spring-rest | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:4` | `Libre-2026-2026Libre1Mod2:supuesto i:0:5` | pendiente | candidata |
| kb-java-junit-exceptions | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:5` | `Libre-2026-2026Libre1Mod2:supuesto i:0:4` | pendiente | candidata |
| kb-java-exceptions | dependencia | `Libre-2026-2026Libre1Mod1:supuesto i:0:5` | `Libre-2026-2026Libre1Mod2:supuesto i:0:4` | pendiente | candidata |
| kb-java-comparison | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:6` | `Libre-2026-2026Libre1Mod2:supuesto i:0:6` | pendiente | candidata |
| kb-maven-spring-run | directo | `Libre-2026-2026Libre1Mod1:supuesto i:0:7` | `Libre-2026-2026Libre1Mod2:supuesto i:0:7` | pendiente | candidata |

| Unidad | Preguntas distintas directas candidatas | Dependencias candidatas | Ocurrencias asociadas | Años efectivos | Preguntas definitivas certificadas |
|---|---:|---:|---:|---:|---:|
| kb-spring-rest | 1 | 0 | 2 | 1 | 0 |
| kb-java-junit-exceptions | 1 | 0 | 2 | 1 | 0 |
| kb-java-exceptions | 0 | 1 | 2 | 1 | 0 |
| kb-java-comparison | 1 | 0 | 2 | 1 | 0 |
| kb-maven-spring-run | 1 | 0 | 2 | 1 | 0 |

Importancia histórica provisional = frecuencia directa deduplicada; dependencia separada. No sumar modelos como preguntas distintas. No publicar como frecuencia certificada.

## CERT-04A — Cotejo de identidad (prevalece sobre pendientes anteriores)
T=teoría, I/II=supuesto; A/B números ordinarios. IDs de tablas anteriores confirmados. UID originales y respuesta A provisional; B sin respuesta en banco.

| Pareja | UID A | UID B | A provisional |
|---|---|---|---|
| I4/5 | q-932ffc0289c74aeae9eb32c35811f628d01a7c092e30d1f638494c721fd9c4c6 | q-af0367585cbb59221c95d4227db2420bb733db2fdb967aaea5d56c21ca80e4c4 | a |
| I5/4 | q-9ba275ddce04dd22053bd8c95666865aa3db30ba4331722284c935eda1cd885a | q-5cf741a5052946a67ea883bdee91bd62058c983f978ea25bd9f38daa4da04102 | b |
| I6/6 | q-7559b607abacf7ee9c1df39a0d6da7072419f15cd0449a11522c5d205d3499a5 | q-f9aaa91607ffc1e19341ff52ef185b7e7b446bb44cd4752c42666fb1449c9956 | a |
| I7/7 | q-622a0a0ec50416ca74de95813f077ae079a307f3959a45dc0d46defaccf30119 | q-a740edbb64d14c69f34f857b2b0c08748138a00aedfedb1ba9b214fb99ad3de8 | c |
Todas las parejas coinciden por duplicate_group.
