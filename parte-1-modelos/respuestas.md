I.1. Ventajas y desventajas de NoSQL
Ventajas
1. Flexibilidad en la estructura de los datos. Las bases de datos NoSQL permiten almacenar documentos con diferentes atributos. Por ejemplo, FarmaBajío puede guardar medicamentos con dosis y principios activos, mientras que los productos de higiene pueden tener atributos como tamaño y presentación.
2. Escalabilidad horizontal. Permiten distribuir la información entre varios servidores. Por ejemplo, si aumenta considerablemente la cantidad de ventas de las tres sucursales, FarmaBajío puede distribuir los registros entre diferentes servidores.

Desventajas
1. Mayor dificultad para administrar relaciones complejas. En una base de datos de documentos, relacionar información de múltiples colecciones puede requerir consultas adicionales o agregaciones. Por ejemplo, consultar conjuntamente pacientes, médicos, recetas y facturas puede resultar más complejo que utilizar relaciones en SQL.
2. Posibilidad de duplicar información. Al almacenar información dentro de distintos documentos, pueden existir datos repetidos. Por ejemplo, si se almacena el nombre de un médico dentro de todas sus recetas, actualizarlo podría requerir modificar varios documentos.

I.2. Selección de modelos
Necesidad	Modelo	¿Por qué?
a) Carrito de compras	Clave-valor	Permite recuperar y actualizar rápidamente el carrito mediante el identificador del cliente o de su sesión.
b) Temperatura de refrigeradores	Columnas anchas	Permite almacenar grandes cantidades de mediciones organizadas por refrigerador y tiempo.
c) Interacciones peligrosas entre medicamentos	Grafos	Permite representar medicamentos como nodos y sus interacciones como relaciones.
d) Catálogo de productos	Documentos	Permite almacenar productos con diferentes atributos dependiendo de su categoría.
e) Facturación y contabilidad	Relacional	Facilita mantener la integridad, consistencia y relaciones entre operaciones financieras mediante transacciones.