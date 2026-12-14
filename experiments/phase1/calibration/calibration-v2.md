# Calibración pública S01–S10 · versión 2 propuesta

Referencia razonada por autor del laboratorio, no dictamen independiente. Los veinte fixtures son casos de desarrollo, no reserva. La clave pública de calibración no se entrega al revisor durante el ejercicio. La valoración se limita al defecto discriminante; no asignar PASS global ni inventar los otros quince criterios.

| Caso | Criterio | Positivo | Negativo esperado | Severidad propuesta | Razón |
|---|---|---|---|---|---|
| S01 | 4 | PASS | FAIL | MAYOR | Condición común: el segundo efecto queda fuera |
| S02 | 4 | PASS | FAIL | MAYOR | La acción posterior queda indebidamente subordinada |
| S03 | 4 | PASS | FAIL | MAYOR | Excepción común según supuesto didáctico; ambigua sin ese supuesto |
| S04 | 4 | PASS | FAIL | MAYOR | Primera acción convertida en padre de la condición exclusiva |
| S05 | 8 | PASS | PARCIAL | MENOR | Etiqueta hermana: política E2 no retroactiva; asociación puede ser clara en 05 |
| S06 | 7 | PASS | FAIL | MAYOR | Falta corte explícito; comprobar contador efectivo |
| S07 | 4 | PASS | FAIL | MAYOR | Complemento temporal compartido según supuesto didáctico |
| S08 | 13 | PASS | PARCIAL | MENOR | Cantidad fragmentada, sin alterar valor |
| S09 | 4 | PASS | FAIL | MAYOR | Consecuencia fuera de condición intercalada |
| S10 | 6 | PASS | FAIL | MAYOR | Segundo apartado anidado bajo primero |

S03/S07: admitir PARCIAL o NV argumentado si el revisor no puede establecer el ámbito a partir de la fuente aislada; registrar que el supuesto didáctico sólo se revela en adjudicación. No penalizar una agrupación alternativa fiel. S05: aplicar regla base 05 separadamente de política E2; no llamar fallo de 05 a la mera ausencia de descriptor padre. S06: verificar herencia efectiva en el consumidor, no sólo atributo. S08: separar formato de pérdida literal. S01/S02: comprobar que la numeración editorial de los fixtures no se toma como solución obligatoria; evaluar alcance independientemente. La clave no es prueba de calidad completa ni obligación de imitar una topología.

Control común: 20/20 literal normalizado y 8 mutaciones detectadas con testigos específicos en CI ya acreditados. No confundir testigos conocidos con capacidad general de evaluación. Dos revisores separados sobre los mismos 20 ítems deben emitir los 16 criterios, evidencia localizable, severidad y NV. Congelar cada dictamen; comparar con la clave sólo después. Resolver discrepancias por contrato y fuente; registrar desacuerdos sin modificar dictámenes originales. Puerta propuesta: 100% acuerdo en pérdidas críticas y marcadores originales; ningún desacuerdo mayor sin adjudicación; reportar acuerdo exacto por criterio y conteos de NV. No fijar umbrales estadísticos con muestra pequeña. Calibración interevaluador pendiente, no simulada.
