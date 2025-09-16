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

    public function actualizarDatosUsuario(array $datos, string $nombreTabla): mixed
    {
        $columnasTabla = array_keys(array: $datos);

        $sql = "UPDATE
                    $nombreTabla
                SET ";

        $parametros = [];
        foreach ($columnasTabla as $columna) {
            if ($columna !== "id_alumno" && $columna !== "id_profesor") {
                if ($columna === "contrasenia" && !empty($datos["contrasenia"])) {
                    $sql .= " contrasenia = :contrasenia";
                    $parametros["contrasenia"] = password_hash(
                        password: $datos["contrasenia"],
                        algo: PASSWORD_DEFAULT
                    );
                } elseif ($columna !== "contrasenia") {
                    $parametros[$columna] = $datos[$columna];
                    $sql .= "$columna = :$columna,";
                }
            }
        }
        $sql = rtrim(string: $sql, characters: ',');

        switch ($nombreTabla) {
            case "profesores":
                $sql .= " WHERE id = :id_profesor";
                $parametros["id_profesor"] = $datos["id_profesor"];
                break;
            case "alumnos":
                $sql .= " WHERE id = :id_alumno";
                $parametros["id_alumno"] = $datos["id_alumno"];
                break;
            default:
                return [
                    "operacion_exitosa" => false,
                    "error" => "Tabla no reconocida: $nombreTabla"
                ];
        }

        if ($this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        )) {
            if ($nombreTabla === "profesores") {
                $_SESSION["grado_academico"] = $datos["grado_academico"];
            }
            return [
                "operacion_exitosa" => true,
                "sentencia" => $sql,
                "parametros" => $parametros
            ];
        }

        return [
            "operacion_exitosa" => false,
            "error" => "No se pudo actualizar los datos del usuario."
        ];
    }
}
