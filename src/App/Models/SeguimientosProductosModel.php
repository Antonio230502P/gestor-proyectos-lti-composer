<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class SeguimientosProductosModel extends Model
{
    public function agregarRevision(array $datos): bool
    {
        $sql = "INSERT INTO seguimientos_productos VALUES (
                    NULL,
                    :id_profesor,
                    fn_obtener_cargo_de_un_profesor_en_un_proyecto(:id_profesor, :id_proyecto),
                    :comentario,
                    :id_proyecto,
                    fn_obtener_semestre_de_un_proyecto(:id_proyecto),
                    CURDATE(),
                    DATE_SUB(CURTIME(), INTERVAL 8 HOUR),
                )";

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $datos
        );
    }

    public function obtenerSeguimientoProducto(array $datos): array
    {
        $sql = "SELECT
                    CONCAT(pf.grado_academico,
                            ' ',
                            pf.apellido_paterno,
                            ' ',
                            pf.apellido_materno,
                            ' ',
                            pf.nombre) AS profesor,
                    s.comentario AS comentario,
                    DATE_FORMAT(s.fecha, '%d/%m/%Y') AS fecha,
                    s.hora AS hora
                FROM
                    seguimientos_productos s
                JOIN
                    profesores pf ON s.id_profesor = pf.id
                JOIN
                    proyectos py ON s.id_proyecto = py.id
                WHERE
                    s.id_proyecto = :id_proyecto
                ORDER BY
                    s.fecha DESC,
                    s.hora DESC;";

        $parametros["id_proyecto"] = $datos["id_proyecto"];

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );
    }
}
