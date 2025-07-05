<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class AlumnosModel extends Model
{
    private const string CAMPOS_SELECT = " id,
                    numero_cuenta,
                    apellido_paterno,
                    apellido_materno,
                    nombre,
                    sexo,
                    generacion,
                    semestre,
                    estatus_academico,
                    telefono,
                    email,
                    semestre,
                    nivel_acceso,
                    usuario ";

    public function obtenerAlumnos(): array
    {
        $sql = "SELECT" . self::CAMPOS_SELECT .
            "FROM
                    alumnos
                ORDER BY
                    semestre, apellido_paterno";

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql
        );
    }

    private function obtenerAnioActual(): int
    {
        $sql = "SELECT YEAR(CURDATE()) anio_actual";

        return (int) $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql
        )["anio_actual"];
    }

    public function obtenerGeneraciones(): array
    {
        $anioActual = $this->obtenerAnioActual();
        $periodos = ["Enero - Junio", "Julio - Diciembre"];
        $generaciones = [];

        for ($anio = 2019; $anio <= $anioActual; $anio++) {
            foreach ($periodos as $periodo) {
                array_push(
                    $generaciones, // Arreglo
                    "$periodo $anio" // Valor a agregar
                );
            }
        }

        return array_reverse(
            array: $generaciones
        );
    }

    public function obtenerDatosAlumno(array $datos): array
    {
        $sql = "SELECT" . self::CAMPOS_SELECT .
            "FROM
                    alumnos
                WHERE
                    id = :id_alumno";

        $parametros["id_alumno"] = $datos["id_alumno"];

        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function activarDesactivarAlumno(array $datos): bool
    {
        $sql = "UPDATE
                    alumnos
                SET
                    nivel_acceso = :nivel_acceso
                WHERE
                    id = :id_alumno";

        $parametros = [
            "id_alumno" => $datos["id_alumno"],
            "nivel_acceso" => $datos["nivel_acceso"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function editarAlumno(array $datos): bool
    {
        $contrasenia_hasheada = password_hash(
            password: $datos["contrasenia"],
            algo: PASSWORD_DEFAULT
        );

        $sql = "UPDATE
                    alumnos
                SET
                    numero_cuenta = :numero_cuenta,
                    apellido_paterno = :apellido_paterno,
                    apellido_materno = :apellido_materno,
                    nombre = :nombre,
                    sexo = :sexo,
                    generacion = :generacion,
                    semestre = :semestre,
                    estatus_academico = :estatus_academico,
                    telefono = :telefono,
                    email = :email,
                    usuario = :usuario,
                    contrasenia = :contrasenia,
                    nivel_acceso = :nivel_acceso
                WHERE
                    id = :id_alumno";

        $parametros = [
            "numero_cuenta" => $datos["numero_cuenta"],
            "apellido_paterno" => $datos["apellido_paterno"],
            "apellido_materno" => $datos["apellido_materno"],
            "nombre" => $datos["nombre"],
            "sexo" => $datos["sexo"],
            "generacion" => $datos["generacion"],
            "semestre" => $datos["semestre"],
            "estatus_academico" => $datos["estatus_academico"],
            "telefono" => $datos["telefono"],
            "email" => $datos["email"],
            "usuario" => $datos["usuario"],
            "contrasenia" => $contrasenia_hasheada,
            "nivel_acceso" => $datos["nivel_acceso"],
            "id_alumno" => $datos["id_alumno"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function agregarAlumno(array $datos): bool
    {
        $contrasenia_hasheada = password_hash(
            password: $datos["contrasenia"],
            algo: PASSWORD_DEFAULT
        );

        $sql = "INSERT INTO
                    alumnos
                VALUES (
                    NULL,
                    :numero_cuenta,
                    :apellido_paterno,
                    :apellido_materno,
                    :nombre,
                    :sexo
                    :generacion,
                    :semestre,
                    :estatus_academico,
                    :telefono,
                    :email,
                    :usuario,
                    :contrasenia,
                    :nivel_acceso
                )";

        $parametros = [
            "numero_cuenta" => $datos["numero_cuenta"],
            "apellido_paterno" => $datos["apellido_paterno"],
            "apellido_materno" => $datos["apellido_materno"],
            "nombre" => $datos["nombre"],
            "sexo" => $datos["sexo"],
            "generacion" => $datos["generacion"],
            "semestre" => $datos["semestre"],
            "estatus_academico" => $datos["estatus_academico"],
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
