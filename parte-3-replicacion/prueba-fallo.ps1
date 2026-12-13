$uri = "mongodb://mongo1:27017,mongo2:27017,mongo3:27017/?replicaSet=rsFarmacia&serverSelectionTimeoutMS=2000"

$consulta = 'db.hello().primary'

$primario = docker exec farmabajio-mongo1 mongosh $uri --quiet --eval $consulta

$primario = ($primario | Select-Object -Last 1).Trim()

if ($primario -notmatch '^mongo[123]:27017$') {
    throw "No se pudo identificar el primario"
}

$nombre = $primario.Split(":")[0]

$contenedor = "farmabajio-$nombre"

$observador = @("mongo1", "mongo2", "mongo3") |
    Where-Object { $_ -ne $nombre } |
    Select-Object -First 1

Write-Host "PRIMARIO ORIGINAL: $primario"

Write-Host "SIMULANDO FALLA DE $contenedor"

$cronometro = [System.Diagnostics.Stopwatch]::StartNew()

docker kill $contenedor

$nuevo = ""

while ($cronometro.Elapsed.TotalSeconds -lt 90) {

    $resultado = docker exec "farmabajio-$observador" mongosh $uri --quiet --eval $consulta 2>$null

    if ($LASTEXITCODE -eq 0 -and $resultado) {

        $candidato = ($resultado |
            Select-Object -Last 1).Trim()

        if ($candidato -match '^mongo[123]:27017$' -and
            $candidato -ne $primario) {

            $nuevo = $candidato
            break
        }
    }

    Start-Sleep -Seconds 1
}

$cronometro.Stop()

if (-not $nuevo) {
    docker start $contenedor
    throw "No se detecto un nuevo primario"
}

Write-Host "NUEVO PRIMARIO: $nuevo"

Write-Host ("TIEMPO DE RECUPERACION: {0:N2} segundos" -f $cronometro.Elapsed.TotalSeconds)

Write-Host "`nESTADO DESPUES DE LA FALLA:"

docker exec "farmabajio-$observador" mongosh $uri --quiet --eval 'printjson(rs.status().members.map(m => ({servidor:m.name, estado:m.stateStr, salud:m.health})))'

Write-Host "`nENCENDIENDO SERVIDOR ORIGINAL:"

docker start $contenedor

Start-Sleep -Seconds 15

Write-Host "`nESTADO FINAL:"

docker exec "farmabajio-$observador" mongosh $uri --quiet --eval 'printjson(rs.status().members.map(m => ({servidor:m.name, estado:m.stateStr, salud:m.health})))'