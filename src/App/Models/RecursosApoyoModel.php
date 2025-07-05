<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class RecursosApoyoModel extends Model
{
    public function obtenerSemestre(array $datos): mixed
    {
        $sql = "SELECT semestre FROM alumnos WHERE id = :id_alumno";
        $parametros = [
            "id_alumno" => $datos["id_alumno"]
        ];

        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: $parametros
        )["semestre"];
    }
}
