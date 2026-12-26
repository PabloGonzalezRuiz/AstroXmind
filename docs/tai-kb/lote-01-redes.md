# TAI-KB-03 · Lote 01 — Redes / Direccionamiento IP

Borrador de estudio fuera de producción. Claves provisionales, no IDs definitivos. Recuperación del inventario TAI-2026-INDICE-COBERTURA-01.md y piloto TAI-2026-IV.7-01-IPv4-y-subredes.md de la biblioteca. Se conserva el original. 

## kb-ipv4-cidr — IPv4 y prefijos CIDR
Una dirección IPv4 tiene 32 bits en cuatro octetos. /p indica p bits de red; la máscara contiene p unos consecutivos. Quedan 32-p bits de host. Para dividir un prefijo inicial en N subredes iguales, tomar el menor s con 2^s >= N; el nuevo prefijo es p+s. Ejemplo: 600 subredes desde /8 requieren 10 bits (1024 subredes), por tanto /18, máscara 255.255.192.0. Fuente: RFC 4632 https://www.rfc-editor.org/rfc/rfc4632.html.

## kb-ipv4-limites — Red y difusión
Red = IP AND máscara; broadcast = red OR máscara invertida. En /25 el salto del cuarto octeto es 128. Primera /25 dentro de 10.30.16.0/20: red 10.30.16.0, difusión 10.30.16.127, hosts .1 a .126. Para /23 el salto del tercer octeto es 2. Dividir 10.30.24.0/21 en cuatro /23 produce redes 10.30.24.0, 10.30.26.0, 10.30.28.0 y 10.30.30.0. Fuente: RFC 4632.

## kb-ipv4-capacidad — Capacidad de hosts
Total = 2^(32-p); hosts ordinarios = total-2. /20 deja 12 bits: 4096 direcciones, 4094 hosts. /31 en enlaces punto a punto y /32 son excepciones, no aplicar resta mecánicamente. Fuente: https://www.rfc-editor.org/rfc/rfc3021.html.

## kb-ipv6-hop — Límite de saltos IPv6
El campo Hop Limit de la cabecera IPv6 tiene 8 bits. Cada nodo que reenvía el paquete lo decrementa en uno; si al reenviar llega a cero, se descarta. Evita circulación indefinida. Equivalente funcional del TTL IPv4, no mide segundos. Fuente: https://www.rfc-editor.org/rfc/rfc8200.html sección 3.

## Relaciones candidatas
Convocatoria 2025, ordinario 23-05-2026. A/B según inventario previo, portadas pendientes. Letras IPv4 cotejadas previamente con réplicas; no certificadas contra PDF definitivo oficial. IPv6: A74=b según plantilla provisional A; no inferir B. 
| Parte | A | B | Unidad | Resultado | Estado |
|---|---:|---:|---|---|---|
| Teoría |73|76|kb-ipv4-cidr|/18; b/b según réplica|cobertura técnica|
| Supuesto II |1|3|kb-ipv4-limites|10.30.16.0 y 10.30.16.127; d/d según réplica|cobertura técnica|
| Supuesto II |2|2|kb-ipv4-capacidad|4094; c/c según réplica|cobertura técnica|
| Supuesto II |3|1|kb-ipv4-limites|10.30.28.0/23; c/c según réplica|cobertura técnica|
| Teoría |74|75|kb-ipv6-hop|Hop Limit; A=b provisional, B pendiente|candidata, enunciado y definitiva pendientes|

Asociación candidata IV.7 (programa 2026), separada de agrupación Redes/Direccionamiento IP. Recorridos candidatos global y año efectivo 2026: cuatro claves, sin duplicar contenidos. No publicar como cobertura oficial validada. 
Publicación oficial de definitivas: https://laadministracionaldia.inap.es/noticia.asp?id=1520923. Provisional A: https://sede.inap.gob.es/sites/sede/files/public/2026-05/Plantilla%20respuestas%20TAI-L-ModeloA.pdf. Extraordinario localizado, PDFs directos no accesibles en esta sesión. 
Siguiente lote: SQL (UNIQUE, JOIN, GROUP BY), supuesto I A1–3/B3,2,1. Recuperar enunciados y alternativas del banco y cotejar definitivas; revisar cuatro parejas ambiguas y anulaciones antes de certificar.

## METADATA-01 — Origen e importancia por unidad
Convocatoria 2025, examen ordinario 23-05-2026, turno libre, no reserva. IDs de ocurrencia reconstruidos según formato del banco e inventario; cotejo individual pendiente donde no se recuperó registro completo. Código editorial pendiente de confirmar bloque, semántica del año y sintaxis práctica. No confundir ID de ocurrencia con UID hash. Estado de respuesta según tabla anterior.

| Unidad | Origen | ID modelo 1 | ID modelo 2 | Código editorial | Relación |
|---|---|---|---|---|---|
| kb-ipv4-cidr | directo | `Libre-2026-2026Libre1Mod1:primera parte:0:73` | `Libre-2026-2026Libre1Mod2:primera parte:0:76` | pendiente | candidata |
| kb-ipv4-limites | directo | `Libre-2026-2026Libre1Mod1:supuesto ii:0:1` | `Libre-2026-2026Libre1Mod2:supuesto ii:0:3` | pendiente | candidata |
| kb-ipv4-limites | directo | `Libre-2026-2026Libre1Mod1:supuesto ii:0:3` | `Libre-2026-2026Libre1Mod2:supuesto ii:0:1` | pendiente | candidata |
| kb-ipv4-capacidad | directo | `Libre-2026-2026Libre1Mod1:supuesto ii:0:2` | `Libre-2026-2026Libre1Mod2:supuesto ii:0:2` | pendiente | candidata |
| kb-ipv6-hop | directo | `Libre-2026-2026Libre1Mod1:primera parte:0:74` | `Libre-2026-2026Libre1Mod2:primera parte:0:75` | pendiente | candidata |

| Unidad | Preguntas distintas directas candidatas | Dependencias candidatas | Ocurrencias asociadas | Años efectivos | Preguntas definitivas certificadas |
|---|---:|---:|---:|---:|---:|
| kb-ipv4-cidr | 1 | 0 | 2 | 1 | 0 |
| kb-ipv4-limites | 2 | 0 | 4 | 1 | 0 |
| kb-ipv4-capacidad | 1 | 0 | 2 | 1 | 0 |
| kb-ipv6-hop | 1 | 0 | 2 | 1 | 0 |

Importancia histórica provisional = frecuencia directa deduplicada; dependencia separada. No sumar modelos como preguntas distintas. No publicar como frecuencia certificada.

## CERT-04A — Cotejo de identidad (prevalece sobre pendientes anteriores)
T=teoría, I/II=supuesto; A/B números ordinarios. IDs de tablas anteriores confirmados. UID originales y respuesta A provisional; B sin respuesta en banco.

| Pareja | UID A | UID B | A provisional |
|---|---|---|---|
| T73/76 | q-724f45dbf32a7c7a157c5506940912d81479150458fcec3f97a1be4f6ad1e249 | q-a97fed223d08f7734ddd5f66168bce9614cee189951be5d6ddb961598a223ef4 | b |
| T74/75 | q-aac4239e9718c3d1022ddfdd0ffedb8b0f6b3b77e7bd3c80acc440e9d3d34fc2 | q-4884b67a6da7228ead4681b1e51b2945ed7a4c6b9e528d89185845c1543e07e8 | b |
| II1/3 | q-2b4f9329f4554e823f66059bec49080f793f91cc82a660611ffdd17e411dc724 | q-7ecbb56e025c157177e56b63e494ac4ebb8dd19ac39563873a930a921019429a | d |
| II2/2 | q-603beb9d2f28ac36fb1bd40f8dcf7a180c590127e1ed9d0d289da5225eac6707 | q-741b4db4a31a1378985a8bbaa19c54392fe38db9084765ab04abd67b0d4c8c2c | c |
| II3/1 | q-9821417e17fd3544892e9ef36edf627d5805bbe9bc7a1c827e6d1c790304ee12 | q-fdfbb70a2c15b7dd88677065d531e7c097630fb399f57ac82f53a46fa5c514c6 | c |
II1/3 y II3/1: mismo enunciado y opciones a–c, opción d con contexto añadido en un modelo; no hash idéntico.
