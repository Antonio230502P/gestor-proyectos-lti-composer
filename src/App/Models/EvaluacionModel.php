<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class EvaluacionModel extends Model
{

    public function verificarProfesorPermancezcaAlProyecto(array $datos): bool
    {
        $sql = "SELECT
                    p.id_director,
                    p.id_sinodal_1,
                    p.id_sinodal_2,
                    p.id_codirector,
                    a.semestre
                FROM
                    proyectos p
                LEFT JOIN
                    alumnos a
                        ON p.id_alumno_1 = a.id OR p.id_alumno_2 = a.id
                WHERE
                    p.id = :id_proyecto";

        $result = $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: ["id_proyecto" => $datos["id_proyecto"]]
        );

        switch ($datos['nivel_acceso']) {
            case "P": // Profesor
            case "PA": // Profesor administrador
                $profesorAutorizado =
                    $datos["id_profesor"] === $result["id_director"] ||
                    $datos["id_profesor"] === $result["id_codirector"] ||
                    $datos["id_profesor"] === $result["id_sinodal_1"] ||
                    $datos["id_profesor"] === $result["id_sinodal_2"];
                break;
            default:
                $profesorAutorizado = false;
                break;
        }

        return $profesorAutorizado;
    }

    public function obtenerApartadosRubrica(array $datos): array
    {
        $sql = "SELECT
                    apartado_rubrica,
                    tipo_proyecto_apartado_rubrica,
                    ponderacion_apartado_rubrica,
                    COUNT(*)
                FROM
                    {$datos["rubrica"]}
                GROUP BY
                    apartado_rubrica,
                    tipo_proyecto_apartado_rubrica,
                    ponderacion_apartado_rubrica;";

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql
        );
    }

    public function obtenerTipoProyectoSemestre($datos): array
    {
        $sql = "SELECT
                    p.tipo_proyecto,
                    a.semestre
                FROM
                    proyectos p
                LEFT JOIN
                    alumnos a
                        ON p.id_alumno_1 = a.id OR p.id_alumno_2 = a.id
                WHERE
                    p.id = :id_proyecto;";

        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: ["id_proyecto" => $datos["id_proyecto"]]
        );
    }

    public function obtenerCriteriosApartado(array $datos): array
    {
        $sql = "SELECT * FROM {$datos["rubrica"]} WHERE apartado_rubrica ";

        $parametros = [];

        if (empty($datos["apartado_rubrica"])) {
            $sql .= "IS NULL";
        } else {
            $sql .= "= :apartado_rubrica";
            $parametros["apartado_rubrica"] = $datos["apartado_rubrica"];
        }

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function registrarCalificacion(array $datos): bool
    {
        $sql = "CALL sp_registrar_calificacion_evaluaciones(:proyecto, :semestre, :profesor, :calificacion)";

        $parametros = [
            "proyecto" => $datos["proyecto"],
            "semestre" => $datos["semestre"],
            "profesor" => $datos["profesor"],
            "calificacion" => $datos["calificacion"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }
}
