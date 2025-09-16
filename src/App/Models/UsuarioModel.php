<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class UsuarioModel extends Model
{
    public function agregarUsuario(array $datos, string $tabla): bool
    {
        $contrasenia_hasheada = password_hash(
            password: $datos["contrasenia"],
            algo: PASSWORD_DEFAULT
        );

        unset($datos["operacion"]);
        unset($datos["id_alumno"]);
        unset($datos["id_profesor"]);

        str_contains("texto", "to");

        $sql = "INSERT INTO $tabla
                    (";

        $columnasTabla = array_keys(array: $datos);

        $parametros = [];
        foreach($columnasTabla as $columna) {
            $sql .= "$columna, ";
            $parametros[$columna] = $datos[$columna];
        }

        $sql = rtrim(string: $sql, characters: ', ');
        $sql .= ") VALUES (";

        foreach($columnasTabla as $columna) {
            $sql .= ":$columna, ";
            $parametros[$columna] = $datos[$columna];
        }

        $sql = rtrim(string: $sql, characters: ', ');
        $sql .= ")";
        $parametros["contrasenia"] = $contrasenia_hasheada;

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function editarUsuario(array $datos, string $tabla): bool
    {
        $contrasenia_hasheada = password_hash(
            password: $datos["contrasenia"],
            algo: PASSWORD_DEFAULT
        );

        $sql = "UPDATE $tabla SET ";

        $columnasTabla = array_keys(array: $datos);

        $parametros = [];
        foreach($columnasTabla as $columna) {
            $parametros[$columna] = $datos[$columna];
            if($columna !== "id_alumno" && $columna !== "id_profesor") {
                $sql += "$columna = :$columna,";
            }
        }
        $sql = rtrim(string: $sql, characters: ',');
        $sql .= " WHERE id = " . ($tabla === "alumnos" ? ":id_alumno" : ":id_profesor");

        $parametros["contrasenia"] = $contrasenia_hasheada;

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }
}
