<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class EscritorioModel extends Model
{
    public function obtenerTodosProyectos(): mixed
    {
        $sql = "SELECT
                    py.id AS id_proyecto,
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
                    al1.generacion AS generacion,
                    CONCAT(al2.apellido_paterno,
                            ' ',
                            al2.apellido_materno,
                            ' ',
                            al2.nombre) AS alumno_2,
                    al1.estatus_academico AS estatus_academico,
                    CASE al1.semestre
                        WHEN 'E' THEN 'Egresado'
                        ELSE al1.semestre
                    END AS semestre,
                    py.tipo_proyecto AS tipo_proyecto
                FROM
                    proyectos py
                    LEFT JOIN profesores dir ON dir.id = py.id_director
                    LEFT JOIN profesores cod ON cod.id = py.id_codirector
                    LEFT JOIN profesores sin1 ON sin1.id = py.id_sinodal_1
                    LEFT JOIN profesores sin2 ON sin2.id = py.id_sinodal_2
                    JOIN alumnos al1 ON al1.id = py.id_alumno_1
                    LEFT JOIN alumnos al2 ON al2.id = py.id_alumno_2
                WHERE
                    al1.nivel_acceso <> 'I'
                ORDER BY
                    al1.semestre,
                    al1.estatus_academico,
                    al1.apellido_paterno";

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql
        );
    }

    public function obtenerNombresTodosProfesores(): mixed
    {
        $sql = "SELECT
                    CONCAT(
                        grado_academico, ' ',
                        apellido_paterno, ' ',
                        apellido_materno, ' ',
                        nombre
                    ) nombre_profesor
                FROM
                    profesores
                WHERE
                    nivel_acceso <> 'I' AND
                    id <> 19
                ORDER BY
                    apellido_paterno, apellido_materno, nombre";

        $profesores = $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql
        );
        $nombresProfesores = [];

        foreach ($profesores as $profesor) {
            array_push(
                $nombresProfesores, // arreglo
                $profesor["nombre_profesor"] //valor a agregar
            );
        }

        return $nombresProfesores;
    }

    public function obtenerNombresTodosProyectos(): mixed
    {
        $sql = "SELECT
                    p.nombre_proyecto nombre_proyecto
                FROM
                    proyectos p
                LEFT JOIN
                    alumnos a
                        ON a.id = p.id_alumno_1
                        OR a.id = p.id_alumno_2
                WHERE
                    a.semestre <> 'E' AND
                    a.nivel_acceso <> 'I'
                ORDER BY
                    p.nombre_proyecto";

        $proyectos = $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql
        );
        $nombresProyectos = [];

        foreach ($proyectos as $proyecto) {
            array_push(
                $nombresProyectos, // arreglo
                $proyecto["nombre_proyecto"] //valor a agregar
            );
        }

        return $nombresProyectos;
    }

    public function obtenerNombresTodosAlumnos(): mixed
    {
        $sql = "SELECT
                    CONCAT(
                        apellido_paterno, ' ',
                        apellido_materno, ' ',
                        nombre
                    ) nombre_alumno
                FROM
                    alumnos
                WHERE
                    semestre <> 'E' AND
                    nivel_acceso <> 'I'
                ORDER BY
                    apellido_paterno,
                    apellido_materno,
                    nombre";

        $alumnos = $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql
        );
        $nombresAlumnos = [];

        foreach ($alumnos as $alumno) {
            array_push(
                $nombresAlumnos, // arreglo
                $alumno["nombre_alumno"] //valor a agregar
            );
        }

        return $nombresAlumnos;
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
