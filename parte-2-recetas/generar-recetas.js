const database = db.getSiblingDB("farmabajio");

// Limpiar solamente los datos de prueba
database.recetas.deleteMany({});
database.recetas.dropIndexes();

const sucursales = [
    "Aguascalientes",
    "Zacatecas",
    "Jalisco"
];

const medicamentos = [
    { nombre: "Paracetamol", dosis: "500 mg" },
    { nombre: "Ibuprofeno", dosis: "400 mg" },
    { nombre: "Amoxicilina", dosis: "500 mg" },
    { nombre: "Loratadina", dosis: "10 mg" },
    { nombre: "Omeprazol", dosis: "20 mg" }
];

let lote = [];

for (let i = 0; i < 10000; i++) {
    lote.push({
        paciente_id: NumberInt((i % 1000) + 1),
        medico_id: NumberInt((i % 50) + 1),
        fecha: new Date(
            Date.UTC(2026, 0, 1 + (i % 365))
        ),
        sucursal: sucursales[i % 3],
        medicamentos: [
            medicamentos[i % medicamentos.length]
        ]
    });

    if (lote.length === 1000) {
        database.recetas.insertMany(lote);
        lote = [];
    }
}

if (lote.length > 0) {
    database.recetas.insertMany(lote);
}

print("\nTOTAL DE RECETAS:");
print(database.recetas.countDocuments({}));

print("\nEJEMPLO DE RECETA:");
printjson(database.recetas.findOne());

const filtro = {
    paciente_id: NumberInt(101)
};

function mostrarEstadisticas(titulo) {
    const resultado = database.recetas
        .find(filtro)
        .explain("executionStats");

    const stats = resultado.executionStats;

    print("\n" + titulo);

    printjson({
        recetasEncontradas: stats.nReturned,
        documentosExaminados: stats.totalDocsExamined,
        clavesExaminadas: stats.totalKeysExamined,
        tiempoMilisegundos: stats.executionTimeMillis
    });

    print("PLAN DE EJECUCION:");
    printjson(resultado.queryPlanner.winningPlan);
}

mostrarEstadisticas("BUSQUEDA SIN INDICE");

print("\nCREANDO INDICE:");
print(database.recetas.createIndex({
    paciente_id: 1
}));

mostrarEstadisticas("BUSQUEDA CON INDICE");

print("\nINDICES EXISTENTES:");
printjson(database.recetas.getIndexes());