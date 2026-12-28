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

## Colas

FIFO: inserción al final y extracción al principio.

## Árbol rojo-negro

Árbol binario de búsqueda equilibrado mediante colores e invariantes; búsqueda, inserción y borrado O(log n).

## Árbol 2-3-4

Árbol B de orden cuatro; nodos con una a tres claves y hojas a igual profundidad.

<span id="ref-kb-dijkstra"></span>

## Dijkstra

Calcula caminos mínimos desde un origen con pesos no negativos; selecciona distancias tentativas mínimas y relaja aristas.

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
