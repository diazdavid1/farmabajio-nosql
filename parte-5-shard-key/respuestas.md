V.1. Selección de la shard key
Campo	¿Buena shard key?	¿Por qué?
Sucursal	No	Solamente existen tres sucursales, lo que limita la distribución y división de los datos.
Fecha	No es ideal	Las nuevas ventas pueden concentrarse en los rangos de fechas más recientes, generando sobrecarga en un shard.
Cliente	No para este caso	Puede tener buena cardinalidad, pero las consultas más frecuentes no utilizan el identificador del cliente.
Sucursal y fecha juntos	Sí, con consideraciones	Permite dirigir consultas que utilizan una sucursal y un rango de fechas a los shards correspondientes. Debe vigilarse la concentración de escrituras recientes.

V.2. Problema del folio incremental por rangos
Si se utiliza un folio que aumenta constantemente como shard key por rangos, las nuevas ventas se concentrarán en el shard encargado del rango de valores más altos. Esto puede generar un punto de sobrecarga, conocido como hotspot, y provocar una distribución desigual del trabajo.

En cambio, al utilizar una shard key basada en hash, MongoDB transforma los folios en valores hash que permiten distribuir las nuevas ventas entre diferentes shards de manera más uniforme. Como desventaja, las consultas por rangos de folios pueden requerir consultar varios shards.