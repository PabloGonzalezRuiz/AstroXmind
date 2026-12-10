# Elaboración visual de un artículo para TreeTable

Transforma únicamente el texto objetivo en una lista PMD. Conserva todas sus palabras, signos y orden. Usa dos espacios por nivel y una línea por nodo. Devuelve únicamente un bloque Markdown con la lista.

- Usa el título como raíz, con `[role=heading; readable=false; foldMode=branch]`. Cada apartado numerado es hijo directo. Su número se escapa con una barra inversa antes del punto y permanece unido al enunciado inicial del apartado, con `numberingOrigin=original`.
- Una oración autónoma que no gobierna una lista permanece en una fila. Si un apartado introduce una lista, corta después de la expresión que gobierna sus elementos. Los elementos coordinados dependen de esa expresión y llevan `[numbering=arabic]`.
- Si antes de la lista hay una afirmación completa y luego una expresión que remite a ella para anunciar un reparto, separa el enunciado inicial, su complemento y el anuncio del reparto. El anuncio gobierna la lista y lleva `[foldMode=numbered]`. En ese caso el apartado permite plegar toda su rama con `foldMode=branch`.
- Cuando la lista depende directamente del enunciado del apartado, pon `foldMode=numbered` en ese apartado. Una condición compartida o un párrafo posterior del mismo apartado queda al nivel de los elementos, sin numeración editorial.
- Distingue los signos que separan miembros de una lista de las comas internas de un miembro. Conserva el signo separador en la unidad anterior y la conjunción que introduce el último miembro al principio de ese miembro.
- Usa los atributos en el orden mostrado. En los apartados añade primero `numberingOrigin` y después `foldMode` cuando corresponda. Evita descriptores añadidos y saltos HTML.
