---
navigation:
  id: Fuentes.NIST.DADS
  parent: Fuentes
  order: 44510
title: "NIST — algoritmos y estructuras de datos"
slug: fuentes/tecnologia/nist-dads
---

[Fuente candidata](https://xlinux.nist.gov/dads/). Síntesis parcial ampliable; localizadores editoriales y contraste de examen pendientes.

## Tipos abstractos de datos

Definen operaciones y comportamiento independientemente de la representación concreta.

<span id="ref-kb-arrays"></span>

## Arrays

Colección indexada; en representación contigua de elementos de tamaño fijo, acceso por índice en O(1).

✅ 2023 P40 A. En un array tradicional de C++ todos los elementos tienen el mismo tipo y están alojados de forma contigua; los índices van de 0 a N−1. No generalizar contigüidad de objetos apuntados por referencias ni de colecciones abstractas en cualquier implementación. [C++ dcl.array](https://eel.is/c%2B%2Bdraft/dcl.array). Véase también [inicialización con dimensión inferida](doc:Fuentes.CPP.Language#ref-kb-collection-array). II.3, III.2. [Volver a la pregunta 40](doc:TAI.Examen.Y2023.S1#ref-q-286d856155a6df564d14f666898fce76b44d7f02a04af88bb9ae973c0a8619f2) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

## Colas

FIFO: inserción al final y extracción al principio.

## Árbol rojo-negro

Árbol binario de búsqueda equilibrado mediante colores e invariantes; búsqueda, inserción y borrado O(log n).

## Árbol 2-3-4

Árbol B de orden cuatro; nodos con una a tres claves y hojas a igual profundidad.

<span id="ref-kb-dijkstra"></span>

## Dijkstra

Calcula caminos mínimos desde un origen con pesos no negativos; selecciona distancias tentativas mínimas y relaja aristas.

✅ Convocatoria 2023 · teoría ordinaria · pregunta 29 C. Dijkstra resuelve caminos mínimos desde **un origen** hacia los demás vértices alcanzables de un grafo ponderado con pesos no negativos. El enunciado omite la condición de no negatividad; no extender su validez a aristas negativas arbitrarias. [NIST DADS: Dijkstra](https://xlinux.nist.gov/dads/HTML/dijkstraalgo.html). II.3. [Volver a la pregunta 29](doc:TAI.Examen.Y2023.S1#ref-q-40244a17aab4eaab2674c026fadaf4c01e77ef8a8054dfdd3f3459624434f15f) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-kruskal">Kruskal — árbol de expansión mínima</h2>

⚠ Distractor 2023 P29 A. En un grafo no dirigido ponderado y conexo, busca un árbol que conecte todos los vértices minimizando la suma de pesos de sus aristas. Ordena las aristas por peso y añade las que unen componentes distintas (evita ciclos). No calcula los caminos más cortos desde un origen. [NIST DADS: Kruskal](https://xlinux.nist.gov/dads/HTML/kruskalsalgo.html). [Volver a la pregunta 29](doc:TAI.Examen.Y2023.S1#ref-q-40244a17aab4eaab2674c026fadaf4c01e77ef8a8054dfdd3f3459624434f15f) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-prim">Prim (Prim–Jarník) — árbol de expansión mínima</h2>

⚠ Distractor 2023 P29 B. Mismo objetivo de árbol de expansión mínima que Kruskal; comienza en un vértice, amplía el árbol con la arista de menor peso que conecta un vértice incluido con otro no incluido, hasta abarcar todos. No minimiza individualmente la distancia desde el vértice inicial. [NIST DADS: Prim–Jarník](https://xlinux.nist.gov/dads/HTML/primJarnik.html). [Volver a la pregunta 29](doc:TAI.Examen.Y2023.S1#ref-q-40244a17aab4eaab2674c026fadaf4c01e77ef8a8054dfdd3f3459624434f15f) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-floyd-warshall">Floyd–Warshall — caminos mínimos entre todos los pares</h2>

⚠ Distractor 2023 P29 D. Calcula distancias mínimas para todo par de vértices, admitiendo aristas negativas si no hay ciclos negativos. Programación dinámica con vértices intermedios; coste temporal cúbico en el número de vértices. De su matriz puede extraerse una fila para un origen, pero el problema característico es todos los pares, no origen único. [NIST DADS: Floyd–Warshall](https://xlinux.nist.gov/dads/HTML/floydWarshall.html). [Volver a la pregunta 29](doc:TAI.Examen.Y2023.S1#ref-q-40244a17aab4eaab2674c026fadaf4c01e77ef8a8054dfdd3f3459624434f15f) · [Aprobado estratégico](doc:TAI.AprobadoEstrategico)

<h2 id="ref-kb-abstract-data-type-contraste">TAD y abstracción de interfaz en Java</h2>

Un TAD se especifica por operaciones y comportamiento independientemente de implementación. Una interfaz Java expresa un contrato; una clase concreta que la implementa debe proporcionar implementaciones de los métodos abstractos requeridos (o heredarlas). La pregunta negativa CPS 2024 invierte interface y class; no es la interfaz la que implementa las operaciones de la clase.

Fuentes: [Referencia 1](https://docs.oracle.com/javase/tutorial/java/IandI/usinginterface.html).

<h2 id="ref-kb-queue-contraste">Implementaciones de una cola</h2>

Una cola FIFO admite inserción por el extremo posterior y extracción por el anterior; puede implementarse con array circular o estructura dinámica enlazada. Pila es LIFO, deque admite ambos extremos y una lista doblemente enlazada tiene dos enlaces por nodo pero no define por sí sola el TAD cola.

Fuentes: [Referencia 1](https://xlinux.nist.gov/dads/HTML/queue.html).

<h2 id="ref-kb-red-black-tree-contraste">Invariantes del árbol rojinegro</h2>

En la formulación estándar usada en el examen, todo nodo es rojo o negro, la raíz y hojas centinela NIL son negras, no hay dos rojos consecutivos y cada camino de un nodo a sus hojas NIL contiene igual número de nodos negros. Estas reglas acotan altura y permiten operaciones O(log n).

Fuentes: [Referencia 1](https://xlinux.nist.gov/dads/HTML/redblack.html).

<h2 id="ref-kb-tree-234-contraste">Árbol 2-3-4: estructura interna</h2>

Los nodos internos pueden tener 2, 3 o 4 hijos, con respectivamente 1, 2 o 3 claves; todas las hojas tienen igual profundidad y los rangos de claves ordenan los subárboles. Un nodo hoja no tiene hijos reales; por eso la respuesta CPS describe la capacidad de nodos internos, no una exigencia de descendientes para toda hoja. No es un árbol binario ordinario.

Fuentes: [Referencia 1](https://xlinux.nist.gov/dads/).
