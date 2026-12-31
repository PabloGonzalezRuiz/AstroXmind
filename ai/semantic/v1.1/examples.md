# Ejemplos adicionales independientes — v1.1

Son fragmentos sintéticos, no respuestas de los artículos de evaluación. En una elaboración completa conservan la cabecera y el contexto de su apartado original. Todos los ejemplos positivos conservan el literal por preorden al retirar metadatos y convertir br en espacio.

## E05 — alternativa nominal bajo antecedente común
Literal: La unidad archivará una copia del informe o del acta.
```markdown
- La unidad archivará una copia [numbering=none]
  - del informe o [numbering=arabic; numberingOrigin=editorial]
  - del acta. [numbering=arabic; numberingOrigin=editorial]
```
Negativo: dejar ambas alternativas en una única celda. Negativo: omitir el segundo «del».
## E06 — copulativa nominal con prefijo común
Literal: Se comunicarán los acuerdos a la dirección y a la secretaría.
```markdown
- Se comunicarán los acuerdos [numbering=none]
  - a la dirección y [numbering=arabic; numberingOrigin=editorial]
  - a la secretaría. [numbering=arabic; numberingOrigin=editorial]
```
Negativo: duplicar «a» al extraer el prefijo o eliminar la segunda «a».
## E07 — sujetos con predicado común
Literal: Los solicitantes y sus representantes podrán comparecer.
```markdown
- Los solicitantes y [numbering=none]
- sus representantes [numbering=none]
- podrán comparecer. [numbering=none]
```
Los tres nodos son hermanos: el predicado no depende exclusivamente del último sujeto. Negativo: anidar «podrán comparecer» bajo representantes.
## E08 — comas, inciso y excepción
Literal: La oficina resolverá, previa audiencia, en diez días, salvo que proceda la suspensión.
```markdown
- La oficina resolverá,<br />previa audiencia,<br />en diez días, [numbering=none]
- salvo que proceda la suspensión. [numbering=none]
```
Negativo: tratar el inciso y la excepción como opciones numeradas; dejar la oración completa sin separación.
## E09 — punto y coma y alcance posterior
Literal: Se admitirán los certificados electrónicos; los informes firmados, y los registros originales. Todos deberán estar vigentes.
```markdown
- Se admitirán [numbering=none]
  - los certificados electrónicos; [numbering=arabic; numberingOrigin=editorial]
  - los informes firmados, y [numbering=arabic; numberingOrigin=editorial]
  - los registros originales. [numbering=arabic; numberingOrigin=editorial]
- Todos deberán estar vigentes. [numbering=none]
```
Negativo: anidar la vigencia bajo registros originales únicamente.
## E10 — contraejemplos
«El equipo actuará de vez en cuando.»: no separar locución ni inventar enumeración.
«El plazo será de dos años y seis meses.»: cantidad unitaria, no dos alternativas.
«La unidad resolverá y notificará en cinco días.»: predicados con plazo común; conservar unidad o usar salto natural sin numerar.
«La sala abrirá mañana.»: oración breve; no exigir br.
