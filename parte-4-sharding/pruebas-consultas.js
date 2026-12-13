const database = db.getSiblingDB("farmabajio");

function analizarConsulta(titulo, filtro) {

    print("\n================================");
    print(titulo);
    print("================================");

    print("FILTRO:");
    printjson(filtro);

    const resultado = database.ventas
        .find(filtro)
        .explain("executionStats");

    const plan = resultado.queryPlanner.winningPlan;

    const shards = plan.shards || [];

    print("\nTIPO DE CONSULTA:");
    print(plan.stage);

    print("\nSHARDS CONSULTADOS:");
    printjson(shards.map(s => s.shardName));

    print("\nNUMERO DE SHARDS CONSULTADOS:");
    print(shards.length);

    print("\nESTADISTICAS:");

    printjson({
        documentosEncontrados:
            resultado.executionStats.nReturned,

        documentosExaminados:
            resultado.executionStats.totalDocsExamined,

        clavesExaminadas:
            resultado.executionStats.totalKeysExamined,

        tiempoMilisegundos:
            resultado.executionStats.executionTimeMillis
    });

    print("\nPLAN POR SHARD:");

    printjson(shards.map(s => ({
        shard: s.shardName,
        plan: s.winningPlan
    })));
}

print("VENTA CON FOLIO 15001:");
printjson(database.ventas.findOne({
    folio: NumberInt(15001)
}));

analizarConsulta(
    "CONSULTA 1: BUSQUEDA POR FOLIO",
    { folio: NumberInt(15001) }
);

analizarConsulta(
    "CONSULTA 2: BUSQUEDA POR SUCURSAL",
    { sucursal: "Zacatecas" }
);