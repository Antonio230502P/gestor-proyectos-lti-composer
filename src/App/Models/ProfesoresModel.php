<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class ProfesoresModel extends UsuarioModel
{
    public function obtenerProfesores(): array
    {
        $sql = "SELECT
                    id,
                    numero_empleado,
                    grado_academico,
                    apellido_paterno,
                    apellido_materno,
                    nombre,
                    direccion,
                    telefono,
                    email,
                    nivel_acceso,
                    sexo
                FROM
                    profesores
                ORDER BY
                    apellido_paterno";

        return $this->dbHelper->obtenerVariosRegistros(sentencia: $sql);
    }
    public function obtenerDatosDocente(array $datos): array
    {
        $sql = "SELECT * FROM profesores WHERE id=:id";

        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: ["id" => $datos["id"]]
        );
    }

    public function activarDesactivarDocente(array $datos): bool
    {
        $sql = "UPDATE
                    profesores
                SET
                    nivel_acceso=:nivel_acceso
                WHERE
                    id=:id";

        $parametros = [
            "nivel_acceso" => $datos["nivel_acceso"],
            "id" => $datos["id"],
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function editarDocente(array $datos): bool
    {
        return $this->editarUsuario(
            datos: $datos,
            tabla: "profesores"
        );
    }

    public function agregarDocente(array $datos): bool
    {
        return $this->agregarUsuario(
            datos: $datos,
            tabla: "profesores"
        );
    }
}
