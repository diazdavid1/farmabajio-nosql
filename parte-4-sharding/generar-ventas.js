const database = db.getSiblingDB("farmabajio");

const sucursales = [
    "Aguascalientes",
    "Zacatecas",
    "Jalisco"
];

if (database.ventas.countDocuments({}) !== 0) {
    throw new Error(
        "La coleccion ya contiene ventas. Evita duplicar los datos."
    );
}

let lote = [];

for (let i = 1; i <= 50000; i++) {

    lote.push({
        folio: NumberInt(i),

        sucursal: sucursales[(i - 1) % 3],

        fecha: new Date(
            Date.UTC(2026, 0, 1 + (i % 365))
        ),

        cliente: NumberInt((i % 5000) + 1),

        total: NumberDecimal(
            (50 + ((i * 137) % 50000) / 100).toFixed(2)
        )
    });

    if (lote.length === 1000) {

        database.ventas.insertMany(lote);

        lote = [];

        if (i % 10000 === 0) {
            print("Ventas generadas: " + i);
        }
    }
}

if (lote.length > 0) {
    database.ventas.insertMany(lote);
}

print("\nTOTAL DE VENTAS:");
print(database.ventas.countDocuments({}));

print("\nEJEMPLO DE VENTA:");
printjson(database.ventas.findOne());

print("\nDISTRIBUCION ENTRE SHARDS:");

const distribucion = database.ventas.aggregate([
    {
        $collStats: {
            count: {}
        }
    },
    {
        $project: {
            _id: 0,
            shard: 1,
            ventas: "$count"
        }
    }
]).toArray();

printjson(distribucion);

print("\nDISTRIBUCION DETALLADA:");

database.ventas.getShardDistribution();