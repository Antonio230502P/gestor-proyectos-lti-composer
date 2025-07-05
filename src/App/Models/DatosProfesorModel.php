<?php

namespace Esti\GestorProyectosLti\App\Models;

class DatosProfesorModel extends DatosUsuarioModel
{
    public function obtenerDatosDocente(array $datos): array
    {
        return $this->obtenerDatosUsuario(
            nombreTabla: "profesores",
            idUsuario: $datos["numero_empleado"]
        );
    }

    public function actualizarDatosDocente(array $datos): bool
    {
        return $this->actualizarDatosUsuario(
            datos: $datos,
            nombreTabla: "profesores"
        );
    }
}
