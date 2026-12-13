const conexion = new Mongo(
    "mongodb://mongo1:27017,mongo2:27017,mongo3:27017/?replicaSet=rsFarmacia"
);

const database = conexion.getDB("farmabajio");

print("SERVIDOR PRIMARIO:");
printjson(database.hello().primary);

const recetas = [
    {
        paciente_id: 101,
        medico_id: 1,
        fecha: new Date(),
        sucursal: "Aguascalientes",
        medicamentos: [
            { nombre: "Paracetamol", dosis: "500 mg" }
        ]
    },
    {
        paciente_id: 102,
        medico_id: 2,
        fecha: new Date(),
        sucursal: "Zacatecas",
        medicamentos: [
            { nombre: "Ibuprofeno", dosis: "400 mg" }
        ]
    },
    {
        paciente_id: 103,
        medico_id: 3,
        fecha: new Date(),
        sucursal: "Jalisco",
        medicamentos: [
            { nombre: "Loratadina", dosis: "10 mg" }
        ]
    }
];

print("\nINSERTANDO RECETAS:");

printjson(database.recetas.insertMany(recetas, {
    writeConcern: {
        w: 3,
        wtimeout: 15000
    }
}));

for (const servidor of ["mongo1", "mongo2", "mongo3"]) {

    const nodo = new Mongo(
        "mongodb://" + servidor +
        ":27017/?directConnection=true&readPreference=secondaryPreferred"
    );

    const regional = nodo.getDB("farmabajio");

    print("\nSERVIDOR: " + servidor);

    print("ES PRIMARIO: " +
        regional.hello().isWritablePrimary);

    print("TOTAL DE RECETAS: " +
        regional.recetas.countDocuments({}));

    printjson(regional.recetas.find(
        {},
        { _id: 0, paciente_id: 1, sucursal: 1 }
    ).toArray());
}