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
