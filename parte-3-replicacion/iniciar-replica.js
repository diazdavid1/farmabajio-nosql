const configuracion = {
    _id: "rsFarmacia",
    members: [
        {
            _id: 0,
            host: "mongo1:27017"
        },
        {
            _id: 1,
            host: "mongo2:27017"
        },
        {
            _id: 2,
            host: "mongo3:27017"
        }
    ]
};

print("INICIANDO REPLICA SET");
printjson(rs.initiate(configuracion));

let listo = false;

for (let i = 0; i < 60; i++) {
    const estado = rs.status();

    const primarios = estado.members.filter(
        m => m.stateStr === "PRIMARY"
    );

    const secundarios = estado.members.filter(
        m => m.stateStr === "SECONDARY"
    );

    if (primarios.length === 1 &&
        secundarios.length === 2) {
        listo = true;
        break;
    }

    sleep(1000);
}

if (!listo) {
    throw new Error("Replica set no disponible");
}

print("\nESTADO DE LOS SERVIDORES");

printjson(rs.status().members.map(m => ({
    servidor: m.name,
    estado: m.stateStr,
    salud: m.health
})));