<?php

namespace Esti\GestorProyectosLti\App\Models;

class DatosAlumnoModel extends DatosUsuarioModel
{
    public function obtenerDatosAlumno(array $datos): array
    {
        return $this->obtenerDatosUsuario(
            nombreTabla: "alumnos",
            idUsuario: $datos["id_alumno"]
        );
    }

    public function actualizarDatosAlumno(array $datos): mixed
    {
        return $this->actualizarDatosUsuario(
            datos: $datos,
            nombreTabla: "alumnos"
        );
    }
}
