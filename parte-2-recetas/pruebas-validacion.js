const database = db.getSiblingDB("farmabajio");

function probar(nombre, receta) {
    print("\nPRUEBA: " + nombre);

    try {
        const resultado =
            database.recetas.insertOne(receta);

        print("Documento aceptado");
        printjson(resultado);
    } catch (error) {
        print("Documento rechazado");
        print("Codigo: " + error.code);
        print("Motivo: " + error.message);
    }
}

// Receta valida
probar("Receta completa", {
    paciente_id: NumberInt(101),
    medico_id: NumberInt(25),
    fecha: new Date(),
    sucursal: "Aguascalientes",
    medicamentos: [
        {
            nombre: "Paracetamol",
            dosis: "500 mg"
        }
    ]
});

// Receta sin paciente
probar("Receta sin paciente", {
    medico_id: NumberInt(25),
    fecha: new Date(),
    sucursal: "Zacatecas",
    medicamentos: [
        {
            nombre: "Paracetamol",
            dosis: "500 mg"
        }
    ]
});

// Receta sin medicamentos
probar("Receta sin medicamentos", {
    paciente_id: NumberInt(102),
    medico_id: NumberInt(25),
    fecha: new Date(),
    sucursal: "Jalisco"
});

// Receta con medicamentos vacios
probar("Receta con arreglo vacio", {
    paciente_id: NumberInt(103),
    medico_id: NumberInt(25),
    fecha: new Date(),
    sucursal: "Jalisco",
    medicamentos: []
});