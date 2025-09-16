<?php

namespace Esti\GestorProyectosLti\App\Models;

class AlumnosModel extends UsuarioModel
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
        return $this->editarUsuario(
            datos: $datos,
            tabla: "alumnos"
        );
    }

    public function agregarAlumno(array $datos): bool
    {
        return $this->agregarUsuario(
            datos: $datos,
            tabla: "alumnos"
        );
    }
}
