<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class VotacionesPropuestasProyectosModel extends Model
{
    public function saberSiYaVoto(array $datos): bool
    {
        $sql = "SELECT
                    id_profesor
                FROM
                    votaciones_propuestas_proyectos
                WHERE
                    id_proyecto = :id_proyecto AND
                    id_profesor = :id_profesor;";

        $parametros = [
            "id_proyecto" => $datos["id_proyecto"],
            "id_profesor" => $datos["id_profesor"]
        ];

        $result = $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );

        return count(value: $result) >= 1;
    }

    public function agregarVoto(array $datos): bool
    {
        $sql = "INSERT INTO votaciones_propuestas_proyectos VALUES (
                    NULL,
                    :id_proyecto,
                    :id_profesor,
                    :voto,
                    :razones,
                    CURDATE(),
                    DATE_SUB(CURTIME(), INTERVAL 8 HOUR)
                )";

        $parametros = [
            "id_proyecto" => $datos["id_proyecto"],
            "id_profesor" => $datos["id_profesor"],
            "voto" => $datos["voto"],
            "razones" => $datos["razones"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function editarVoto(array $datos): bool
    {
        $sql = "UPDATE
                    votaciones_propuestas_proyectos
                SET
                    voto = :voto,
                    razones = :razones,
                    fecha = CURDATE(),
                    hora = DATE_SUB(CURTIME(), INTERVAL 8 HOUR)
                WHERE
                    id_proyecto = :id_proyecto AND
                    id_profesor = :id_profesor";

        $parametros = [
            "id_profesor" => $datos["id_profesor"],
            "voto" => $datos["voto"],
            "id_proyecto" => $datos["id_proyecto"],
            "razones" => $datos["razones"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function obtenerVotosProyecto(array $datos): array
    {
        $sql = "SELECT
                    CONCAT(pf.grado_academico, ' ', pf.apellido_paterno, ' ', pf.apellido_materno, ' ', pf.nombre) as profesor,
                    v.voto as voto,
                    v.razones as razones,
                    v.fecha as fecha,
                    v.hora as hora
                FROM
                    votaciones_propuestas_proyectos v
                JOIN
                    profesores pf
                        ON v.id_profesor = pf.id
                WHERE
                    id_proyecto = :id_proyecto;";

        $parametros["id_proyecto"] = $datos["id_proyecto"];

        $votosProyecto = $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );

        return $this->darFormatoVoto(votos: $votosProyecto);
    }

    private function interpetrarNumeroVoto(string $numeroVoto): string | null
    {
        return match($numeroVoto) {
            "R" => "Rechazado",
            "AO" => "Aprobado con observaciones",
            "A" => "Aprobado",
            default => null
        };
    }

    private function darFormatoVoto(array $votos): array
    {
        $votosFormateados = [];

        foreach ($votos as $voto) {
            $voto["voto"] = $this->interpetrarNumeroVoto(numeroVoto: $voto["voto"]);
            array_push(
                $votosFormateados, // Arreglo
                $voto // Elemento a agregar
            );
        }

        return $votosFormateados;
    }

    public function obtenerVotoDocente(array $datos): mixed
    {
        $sql = "SELECT
                    CONCAT(
                        pf.grado_academico, ' ',
                        pf.apellido_paterno, ' ',
                        pf.apellido_materno, ' ',
                        pf.nombre
                    ) as profesor,
                    v.voto as voto,
                    v.razones as razones,
                    v.fecha as fecha,
                    v.hora as hora
                FROM
                    votaciones_propuestas_proyectos v
                JOIN
                    profesores pf
                        ON v.id_profesor = pf.id
                WHERE
                    v.id_proyecto = :id_proyecto AND
                    v.id_profesor = :id_profesor;";
        
        $parametros = [
            "id_proyecto" => $datos["id_proyecto"],
            "id_profesor" => $datos["id_profesor"]
        ];

        $votoDocente = $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: $parametros
        );

        if(!empty($votoDocente)) {
            $votoDocente["voto"] = $this->interpetrarNumeroVoto(numeroVoto: $votoDocente["voto"]);
        }

        return $votoDocente;
    }

    public function obtenerResultadosVotacion(array $datos): mixed
    {
        $sql = 'SELECT
                    SUM(CASE WHEN voto = "R" THEN 1 ELSE 0 END) AS cantidad_votos_no_aprobatorios,
                    SUM(CASE WHEN voto = "A" OR voto = "AO" THEN 1 ELSE 0 END) AS cantidad_votos_aprobatorios
                FROM
                    votaciones_propuestas_proyectos
                WHERE
                    id_proyecto = :id_proyecto';

        $parametros["id_proyecto"] = $datos["id_proyecto"];
        
        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function reiniciarVotacionProyecto(array $datos): bool
    {
        $sql = "DELETE FROM
                    votaciones_propuestas_proyectos
                WHERE
                    id_proyecto = :id_proyecto";

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $datos
        );
    }

    public function habilitarDeshabilitarResultadosVotacion(array $datos): bool
    {
        $sql = "UPDATE
                    proyectos
                SET
                    mostrar_resultados_votacion = :mostrar_resultados_votacion
                WHERE
                    id = :id_proyecto";

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $datos
        );
    }
}
