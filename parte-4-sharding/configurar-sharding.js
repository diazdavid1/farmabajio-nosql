const admin = db.getSiblingDB("admin");

print("AGREGANDO SHARD 1");
printjson(sh.addShard("rsShard1/shard1:27017"));

print("\nAGREGANDO SHARD 2");
printjson(sh.addShard("rsShard2/shard2:27017"));

print("\nSHARDS REGISTRADOS:");
printjson(admin.runCommand({ listShards: 1 }));

print("\nHABILITANDO SHARDING:");
printjson(sh.enableSharding("farmabajio"));

const database = db.getSiblingDB("farmabajio");

database.createCollection("ventas");

print("\nCREANDO INDICE HASH:");
print(database.ventas.createIndex({
    folio: "hashed"
}));

print("\nCONFIGURANDO SHARD KEY:");

const resultado = admin.runCommand({
    shardCollection: "farmabajio.ventas",
    key: {
        folio: "hashed"
    },
    numInitialChunks: 4
});

printjson(resultado);

if (resultado.ok !== 1) {
    throw new Error("No se pudo configurar el sharding");
}

print("\nESTADO DEL CLUSTER:");
sh.status();