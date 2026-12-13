const database = db.getSiblingDB("farmabajio");

database.createCollection("recetas", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: [
                "paciente_id",
                "medico_id",
                "fecha",
                "sucursal",
                "medicamentos"
            ],
            properties: {
                paciente_id: {
                    bsonType: "int"
                },
                medico_id: {
                    bsonType: "int"
                },
                fecha: {
                    bsonType: "date"
                },
                sucursal: {
                    enum: [
                        "Aguascalientes",
                        "Zacatecas",
                        "Jalisco"
                    ]
                },
                medicamentos: {
                    bsonType: "array",
                    minItems: 1,
                    items: {
                        bsonType: "object",
                        required: ["nombre", "dosis"],
                        properties: {
                            nombre: {
                                bsonType: "string"
                            },
                            dosis: {
                                bsonType: "string"
                            }
                        }
                    }
                }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
});

print("Base de datos farmabajio");
print("Coleccion recetas creada");
printjson(database.getCollectionInfos({
    name: "recetas"
}));