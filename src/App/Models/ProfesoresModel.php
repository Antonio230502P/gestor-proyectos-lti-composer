<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class ProfesoresModel extends Model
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

    public function editarDocente($datos): bool
    {
        $sql = "UPDATE
                    profesores
                SET
                    numero_empleado=:numero_empleado,
                    grado_academico=:grado_academico,
                    apellido_paterno=:apellido_paterno,
                    apellido_materno=:apellido_materno,
                    nombre=:nombre,
                    sexo=:sexo,
                    direccion=:direccion,
                    telefono=:telefono,
                    email=:email,
                    usuario=:usuario,
                    nivel_acceso=:nivel_acceso";

        $parametros = [
            "nombre" => $datos["nombre"],
            "apellido_paterno" => $datos["apellido_paterno"],
            "apellido_materno" => $datos["apellido_materno"],
            "direccion" => $datos["direccion"],
            "telefono" => $datos["telefono"],
            "email" => $datos["email"],
            "grado" => $datos["grado"],
            "usuario" => $datos["usuario"],
            "nivel_acceso" => $datos["nivel_acceso"],
            "sexo" => $datos["sexo"],
            "id" => $datos["id"]
        ];

        if ($datos["contrasenia"] !== null) {
            $sql .= ", contrasenia=:contrasenia";
            $parametros["contrasenia"] = password_hash(
                password: $datos["contrasenia"],
                algo: PASSWORD_DEFAULT
            );
        }

        $sql .= " WHERE id=:id";

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function agregarDocente($datos): bool
    {
        $contrasenia_hasheada = password_hash(
            password: $datos["contrasenia"],
            algo: PASSWORD_DEFAULT
        );

        $sql = "INSERT INTO
                    profesores
                VALUES (
                    :numero_empleado,
                    :grado_academico,
                    :apellido_paterno,
                    :apellido_materno,
                    :nombre,
                    :sexo,
                    :direccion,
                    :telefono,
                    :email,
                    :usuario,
                    :contrasenia,
                    :nivel_acceso
                )";

        $parametros = [
            "numero_empleado" => $datos["numero_empleado"],
            "grado_academico" => $datos["grado_academico"],
            "apellido_paterno" => $datos["apellido_paterno"],
            "apellido_materno" => $datos["apellido_materno"],
            "nombre" => $datos["nombre"],
            "sexo" => $datos["sexo"],
            "direccion" => $datos["direccion"],
            "telefono" => $datos["telefono"],
            "email" => $datos["email"],
            "usuario" => $datos["usuario"],
            "contrasenia" => $contrasenia_hasheada,
            "nivel_acceso" => $datos["nivel_acceso"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }
}
