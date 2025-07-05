<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class EstadisticasDocenteModel extends Model
{
    public function obtenerCantidadProyectosPorSemestre(array $datos): array
    {
        $sql = "SELECT
                CASE
                    WHEN semestre = '5' THEN '5to'
                    WHEN semestre = '6' THEN '6to'
                    WHEN semestre = '7' THEN '7mo'
                    WHEN semestre = '8' THEN '8vo'
                    WHEN semestre = '9' THEN '9no'
                    WHEN semestre = 'E' THEN 'Irregulares'
                END semestre, COUNT(*) cantidad
                FROM proyectos
                WHERE director = :numero_empleado_1
                    OR sinodal_1 = :numero_empleado_2
                    OR sinodal_2 = :numero_empleado_3
                    OR codirector = :numero_empleado_4
                GROUP BY semestre
                ORDER BY semestre;";

        $parametros = [
            "numero_empleado_1" => $datos["numero_empleado"],
            "numero_empleado_2" => $datos["numero_empleado"],
            "numero_empleado_3" => $datos["numero_empleado"],
            "numero_empleado_4" => $datos["numero_empleado"]
        ];

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function obtenerProyectosAlumno(array $datos): array
    {
        $sql = "SELECT
                    p.id_proyecto id_proyecto,
                    CONCAT(
                        a1.apellido_paterno, ' ',
                        a1.apellido_materno, ' ',
                        a1.nombre) alumno_1,
                    CONCAT(
                        a2.apellido_paterno, ' ',
                        a2.apellido_materno, ' ',
                        a2.nombre) alumno_2
                FROM
                    proyectos p
                INNER JOIN alumnos a1
                    ON a1.id = p.id_alumno_1
                LEFT JOIN alumnos a2
                    ON a2.id = p.id_alumno_2
                WHERE director = :numero_empleado_1
                    OR sinodal_1 = :numero_empleado_2
                    OR sinodal_2 = :numero_empleado_3
                    OR codirector = :numero_empleado_4:";
        
        $parametros = [
            "numero_empleado_1" => $datos["numero_empleado"],
            "numero_empleado_2" => $datos["numero_empleado"],
            "numero_empleado_3" => $datos["numero_empleado"],
            "numero_empleado_4" => $datos["numero_empleado"]
        ];

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function obtenerRevisionesAgrupadasPorfecha(array $datos): array
    {
        $sql = "SELECT
                    MONTH(fecha) mes,
                    YEAR(fecha) anio,
                    COUNT(*) cantidad_validaciones
                FROM
                    seguimientos_productos
                WHERE
                    id_proyecto = :id_proyecto
                GROUP BY
                    mes, anio
                ORDER BY
                    mes, anio;";

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: ["id_proyecto" => $datos["id_proyecto"]]
        );
    }

    public function obtenerRevisionesAgrupadasPorCargo(array $datos): array
    {
        $sql = "SELECT
                    CONCAT(
                        p.grado_academico, ' ',
                        p.apellido_paterno, ' ',
                        p.apellido_materno, ' ',
                        p.nombre) nombre_profesor,
                    s.cargo_profesor,
                    COUNT(*) cantidad_validaciones
                FROM seguimientos_productos s
                INNER JOIN
                    profesores p
                        ON p.id = s.id_profesor
                WHERE
                    id_proyecto = :id_proyecto
                GROUP BY
                    nombre_profesor, cargo_profesor
                ORDER BY
                    cargo_profesor;";

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: ["id_proyecto" => $datos["id_proyecto"]]
        );
    }
}
