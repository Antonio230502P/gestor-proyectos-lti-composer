<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class DatosUsuarioModel extends Model
{
    public function obtenerDatosUsuario(string $nombreTabla, int $idUsuario): mixed
    {
        $sql = "SELECT
                    apellido_paterno,
                    apellido_materno,
                    nombre,
                    telefono,
                    email,
                    usuario,
                    sexo";

        $sql .= match ($nombreTabla) {
            "profesores" => ", direccion, grado, numero_empleado ",
            "alumnos" => ", generacion, semestre, estatus_academico, numero_cuenta ",
            default => "",
        };

        $sql .= "FROM
                    $nombreTabla
                WHERE
                    id = :id_usuario";

        $parametros["id_usuario"] = $idUsuario;

        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function actualizarDatosUsuario(array $datos, string $nombreTabla): bool
    {
        $sql = "UPDATE
                    $nombreTabla
                SET apellido_paterno = :apellido_paterno,
                    apellido_materno = :apellido_materno,
                    nombre=:nombre,
                    telefono = :telefono,
                    email = :email,
                    usuario = :usuario,
                    sexo = :sexo";

        $parametros = [
            "apellido_paterno" => $datos["apellido_paterno"],
            "apellido_materno" => $datos["apellido_materno"],
            "nombre" => $datos["nombre"],
            "telefono" => $datos["telefono"],
            "email" => $datos["email"],
            "usuario" => $datos["usuario"],
            "sexo" => $datos["sexo"],
            "id" => $datos["id"]
        ];

        if ($nombreTabla === "alumnos") {
            $sql .= ", generacion = :generacion";
            $parametros["generacion"] = $datos["generacion"];
        }

        if ($nombreTabla === "profesores") {
            $sql .= ", direccion = :direccion, grado = :grado";
            $parametros["direccion"] = $datos["direccion"];
            $parametros["grado"] = $datos["grado"];
        }

        if ($datos["contrasenia"] !== null) {
            $sql .= ", contrasenia = :contrasenia";
            $parametros["contrasenia"] = password_hash(
                password: $datos["contrasenia"],
                algo: PASSWORD_DEFAULT
            );
        }

        $sql .= " WHERE id = :id";

        if ($this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        )) {
            if ($nombreTabla === "profesores") {
                $_SESSION["grado_academico"] = $datos["grado_academico"];
            }

            $_SESSION["apellido_paterno"] = $datos["apellido_paterno"];
            $_SESSION["apellido_materno"] = $datos["apellido_materno"];
            $_SESSION["nombre"] = $datos["nombre"];
            return true;
        }

        return false;
    }
}
