# FarmaBajío - Bases de datos NoSQL

## Descripción

Práctica de bases de datos NoSQL en la que se implementa una solución para FarmaBajío, una cadena de farmacias con sucursales en Aguascalientes, Zacatecas y Jalisco.

El proyecto incluye validación de documentos, índices, replicación y distribución de datos mediante sharding en MongoDB.

## Requisitos

- Docker Desktop.
- Docker Compose.
- MongoDB 8.0 mediante Docker.
- Windows PowerShell.
- Git.

## Parte II. Recetas médicas

Desde la raíz del repositorio, ejecutar:

```powershell
cd parte-2-recetas
docker compose up -d
docker compose ps
docker exec farmabajio-recetas mongosh --quiet --file /scripts/crear-colecciones.js
docker exec farmabajio-recetas mongosh --quiet --file /scripts/pruebas-validacion.js
docker exec farmabajio-recetas mongosh --quiet --file /scripts/generar-recetas.js
```

Resultados obtenidos:

- 10,000 recetas generadas.
- Rechazo de documentos inválidos mediante el error 121.
- Reducción de documentos examinados de 10,000 a 10 al utilizar un índice.

Para detener el contenedor:

```powershell
docker compose stop
cd ..
```

## Parte III. Replicación

Desde la raíz del repositorio, ejecutar:

```powershell
cd parte-3-replicacion
docker compose up -d
docker compose ps
docker exec farmabajio-mongo1 mongosh --quiet --file /scripts/iniciar-replica.js
docker exec farmabajio-mongo1 mongosh --quiet --file /scripts/pruebas-replicacion.js
powershell -ExecutionPolicy Bypass -File .\prueba-fallo.ps1
```

Resultados obtenidos:

- Replica set de tres servidores.
- Replicación correcta de tres recetas.
- Primario inicial: mongo1.
- Nuevo primario: mongo3.
- Tiempo de recuperación observado: 15.92 segundos.
- Reincorporación del primario original como secundario.

Para detener los servidores:

```powershell
docker compose stop
cd ..
```

## Parte IV. Sharding

Desde la raíz del repositorio, ejecutar:

```powershell
cd parte-4-sharding
docker compose up -d configsvr shard1 shard2
powershell -ExecutionPolicy Bypass -File .\iniciar-cluster.ps1
docker exec farmabajio-mongos mongosh --quiet --file /scripts/configurar-sharding.js
docker exec farmabajio-mongos mongosh --quiet --file /scripts/generar-ventas.js
docker exec farmabajio-mongos mongosh --quiet --file /scripts/pruebas-consultas.js
```

Resultados obtenidos:

- 50,000 ventas generadas.
- Shard 1: 24,602 documentos.
- Shard 2: 25,398 documentos.
- Shard key: folio mediante hash.
- Consulta por folio: un shard.
- Consulta por sucursal: dos shards.

Para detener los servidores:

```powershell
docker compose stop
```

## Consideraciones

Los comandos de inicialización están diseñados para ejecutarse por primera vez sobre un entorno nuevo. Si los servidores ya fueron inicializados, no es necesario volver a configurar los replica sets.

El script de generación de recetas reemplaza los datos de prueba existentes. El script de generación de ventas evita ejecutarse sobre una colección que ya contiene documentos.

Las subredes de Docker se configuraron explícitamente para evitar problemas con los rangos automáticos de direcciones IP.

Las arquitecturas implementadas corresponden a un entorno académico y no están destinadas a producción.

Todos los datos utilizados son ficticios.