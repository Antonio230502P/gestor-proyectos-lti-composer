<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class ProyectosModel extends Model
{
    public function obtenerProyectos(): array
    {
        $sql = "SELECT
                    py.id AS id_proyecto,
                    al1.semestre AS semestre,
                    py.nombre_proyecto AS nombre_proyecto,
                    CONCAT(dir.grado_academico,
                            ' ',
                            dir.apellido_paterno,
                            ' ',
                            dir.apellido_materno,
                            ' ',
                            dir.nombre) AS director,
                    CONCAT(cod.grado_academico,
                            ' ',
                            cod.apellido_paterno,
                            ' ',
                            cod.apellido_materno,
                            ' ',
                            cod.nombre) AS codirector,
                    CONCAT(sin1.grado_academico,
                            ' ',
                            sin1.apellido_paterno,
                            ' ',
                            sin1.apellido_materno,
                            ' ',
                            sin1.nombre) AS sinodal_1,
                    CONCAT(sin2.grado_academico,
                            ' ',
                            sin2.apellido_paterno,
                            ' ',
                            sin2.apellido_materno,
                            ' ',
                            sin2.nombre) AS sinodal_2,
                    CONCAT(al1.apellido_paterno,
                            ' ',
                            al1.apellido_materno,
                            ' ',
                            al1.nombre) AS alumno_1,
                    CONCAT(al2.apellido_paterno,
                            ' ',
                            al2.apellido_materno,
                            ' ',
                            al2.nombre) AS alumno_2,
                    al1.generacion AS generacion,
                    al1.nivel_acceso AS nivel_acceso,
                    al1.estatus_academico AS estatus_academico
                FROM
                    proyectos py
                    LEFT JOIN profesores dir ON dir.id = py.id_director
                    LEFT JOIN profesores cod ON cod.id = py.id_codirector
                    LEFT JOIN profesores sin1 ON sin1.id = py.id_sinodal_1
                    LEFT JOIN profesores sin2 ON sin2.id = py.id_sinodal_2
                    JOIN alumnos al1 ON al1.id = py.id_alumno_1
                    LEFT JOIN alumnos al2 ON al2.id = py.id_alumno_2
                ORDER BY
                    semestre, estatus_academico, alumno_1";

        return $this->dbHelper->obtenerVariosRegistros(sentencia: $sql);
    }

    public function obtenerAlumnos(): array
    {
        $sql = "SELECT
                    id,
                    CONCAT(apellido_paterno, ' ', apellido_materno, ' ', nombre) nombre_alumno
                FROM
                    alumnos
                WHERE
                    nivel_acceso <> 'I'
                ORDER BY
                    nombre_alumno";

        return $this->dbHelper->obtenerVariosRegistros(sentencia: $sql);
    }

    public function obtenerProfesores(): array
    {
        $sql = "SELECT
                    id,
                    CONCAT(apellido_paterno, ' ', apellido_materno, ' ', nombre) nombre_docente
                FROM
                    profesores
                WHERE
                    nivel_acceso <> 'I' AND
                    id <> 19
                ORDER BY
                    nombre_docente";

        return $this->dbHelper->obtenerVariosRegistros(sentencia: $sql);
    }

    public function obtenerInformacionProyecto(array $datos): array
    {
        $sql = "SELECT
                    py.nombre_proyecto AS nombre_proyecto,
                    py.id_director AS id_director,
                    py.id_codirector AS id_codirector,
                    py.id_sinodal_1 AS id_sinodal_1,
                    py.id_sinodal_2 AS id_sinodal_2,
                    py.id_alumno_1 AS id_alumno_1,
                    py.id_alumno_2 AS id_alumno_2,
                    al1.semestre AS semestre,
                    al1.estatus_academico AS estatus_academico
                FROM
                    proyectos py
                    LEFT JOIN profesores dir ON dir.id = py.id_director
                    LEFT JOIN profesores sin1 ON sin1.id = py.id_sinodal_1
                    LEFT JOIN profesores sin2 ON sin2.id = py.id_sinodal_2
                    JOIN alumnos al1 ON al1.id = py.id_alumno_1
                    LEFT JOIN alumnos al2 ON al2.id = py.id_alumno_2
                WHERE
                    py.id = :id_proyecto";

        $parametros["id_proyecto"] = $datos["id_proyecto"];

        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function agregarProyecto(array $datos): mixed
    {
        $sql = "INSERT INTO proyectos VALUES (
                    NULL,
                    :nombre_proyecto,
                    :id_director,
                    :id_sinodal_1,
                    :id_sinodal_2,
                    :id_codirector,
                    :id_alumno_1,
                    :id_alumno_2,
                    :tipo_proyecto,
                    NULL,
                    NULL,
                    NULL,
                    :estatus_academico,
                    0
                )";

        $parametros = [
            "nombre_proyecto" => $datos["nombre"],
            "id_director" => $datos["id_director"],
            "id_sinodal_1" => $datos["id_sinodal_1"],
            "id_sinodal_2" => $datos["id_sinodal_2"],
            "id_codirector" => $datos["id_codirector"],
            "id_alumno_1" => $datos["id_alumno_1"],
            "id_alumno_2" => $datos["id_alumno_2"],
            "tipo_proyecto" => $datos["tipo_proyecto"],
            "estatus_academico" => $datos["estatus_academico"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function editarProyecto(array $datos): mixed
    {
        $sql = "UPDATE
                    proyectos
                SET
                    nombre_proyecto = :nombre_proyecto,
                    id_director = :id_director,
                    id_sinodal_1 = :id_sinodal_1,
                    id_sinodal_2 = :id_sinodal_2,
                    id_codirector = :id_codirector,
                    id_alumno_1 = :id_alumno_1,
                    id_alumno_2 = :id_alumno_2,
                    tipo_proyecto = :tipo_proyecto,
                    mostrar_resultados_votacion = :mostrar_resultados_votacion,
                WHERE
                    id_proyecto = :id_proyecto";

        $parametros = [
            "nombre_proyecto" => $datos["nombre_proyecto"],
            "id_director" => $datos["id_director"],
            "id_sinodal_1" => $datos["id_sinodal_1"],
            "id_sinodal_2" => $datos["id_sinodal_2"],
            "id_codirector" => $datos["id_codirector"],
            "id_alumno_1" => $datos["id_alumno_1"],
            "id_alumno_2" => $datos["id_alumno_2"],
            "tipo_proyecto" => $datos["tipo_proyecto"],
            "mostrar_resultados_votacion" => $datos["mostrar_resultados_votacion"],
            "id_proyecto" => $datos["id_proyecto"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function activarDesactivarProyecto(array $datos): bool
    {
        $sql = "CALL sp_activar_o_desactivar_proyecto(:id_proyecto, :proyecto_activo);";

        $parametros = [
            "id_proyecto" => $datos["id_proyecto"],
            "proyecto_activo" => $datos["proyecto_activo"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function obtenerGeneraciones(): mixed
    {
        $sql = "SELECT DISTINCT
                    generacion
                FROM
                    alumnos
                ORDER BY
                    SUBSTRING(generacion, -4) DESC,
                    CASE
                        WHEN generacion LIKE 'Enero - Junio%' THEN 1
                        WHEN generacion LIKE 'Julio - Diciembre%' THEN 2
                        ELSE 3
                    END DESC";

        $generaciones = $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql
        );
        $generacionesTexto = [];

        foreach ($generaciones as $generacion) {
            array_push(
                $generacionesTexto, // arreglo
                $generacion["generacion"] //valor a agregar
            );
        }

        return $generacionesTexto;
    }
}
