<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class LoginModel extends Model
{
    public function verificarSiElUsuarioEsProfesor(array $datos): mixed
    {
        $sql = "SELECT
                    id,
                    grado_academico,
                    apellido_paterno,
                    apellido_materno,
                    nombre,
                    nivel_acceso,
                    usuario,
                    contrasenia
                FROM
                    profesores
                WHERE
                    usuario=:usuario";

        $result = $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: ["usuario" => $datos["usuario"]]
        );

        return $result && password_verify(
            password: $datos["password"],
            hash: $result["contrasenia"]
        ) ? $result : false;
    }

    public function verificarSiElUsuarioEsAlumno(array $datos): mixed
    {
        $sql = "SELECT
                    id,
                    apellido_paterno,
                    apellido_materno,
                    nombre,
                    nivel_acceso,
                    usuario,
                    contrasenia
                FROM
                    alumnos
                WHERE
                    usuario=:usuario";

        $result = $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: ["usuario" => $datos["usuario"]]
        );

        return $result && password_verify(
            password: $datos["password"],
            hash: $result["contrasenia"]
        ) ? $result : false;
    }

    public function obtenerIdDelProyecto(array $datos): int
    {
        $sql = "SELECT
                    id
                FROM
                    proyectos
                WHERE
                    id_alumno_1=:id_alumno_1 OR
                    id_alumno_2=:id_alumno_2";

        $parametros = [
            "id_alumno_1" => $datos["id_alumno"],
            "id_alumno_2" => $datos["id_alumno"]
        ];

        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: $parametros
        )["id"];
    }
}
