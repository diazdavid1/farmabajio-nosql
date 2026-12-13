$ErrorActionPreference = "Stop"

function IniciarReplica {
    param(
        [string]$contenedor,
        [string]$nombre,
        [string]$servidor,
        [bool]$esConfig
    )

    $extra = ""

    if ($esConfig) {
        $extra = ", configsvr: true"
    }

    $comando = "rs.initiate({_id:'$nombre'$extra, members:[{_id:0,host:'${servidor}:27017'}]})"

    Write-Host "`nINICIANDO $nombre"

    docker exec $contenedor mongosh --quiet --eval $comando

    if ($LASTEXITCODE -ne 0) {
        throw "Error al inicializar $nombre"
    }

    for ($i = 0; $i -lt 60; $i++) {

        $estado = docker exec $contenedor mongosh --quiet --eval 'db.hello().isWritablePrimary' 2>$null

        if ($estado -eq "true") {
            Write-Host "$nombre disponible como PRIMARY"
            return
        }

        Start-Sleep -Seconds 2
    }

    throw "No se pudo iniciar $nombre"
}

IniciarReplica "farmabajio-config" "rsConfig" "configsvr" $true

IniciarReplica "farmabajio-shard1" "rsShard1" "shard1" $false

IniciarReplica "farmabajio-shard2" "rsShard2" "shard2" $false

Write-Host "`nINICIANDO MONGOS"

docker compose up -d mongos

for ($i = 0; $i -lt 60; $i++) {

    $estado = docker exec farmabajio-mongos mongosh --quiet --eval 'db.adminCommand({ping:1}).ok' 2>$null

    if ($estado -eq "1") {
        Write-Host "MONGOS DISPONIBLE"
        docker compose ps
        return
    }

    Start-Sleep -Seconds 2
}

throw "Mongos no disponible"