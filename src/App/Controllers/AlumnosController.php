<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class AlumnosController extends Controller
{
    private const array CAMPOS = [
        "operacion",
        "numero_cuenta",
        "apellido_paterno",
        "apellido_materno",
        "nombre",
        "telefono",
        "email",
        "usuario",
        "contrasenia",
        "nivel_acceso",
        "sexo",
        "generacion",
        "id_alumno"
    ];

    public function cargarVista(): void
    {
        $this->cargarPagina(
            vista: "alumnos",
            verificarPermisos: fn(): bool => $this->verificarSiElUsuarioEsAdministrador(),
            obtenerDatos: fn(): array => [
                "titulo" => "Alumnos",
                "alumnos" => $this->model->obtenerAlumnos(),
                "generaciones" => $this->model->obtenerGeneraciones()
            ]
        );
    }

    public function obtenerAlumnos(): void
    {
        echo json_encode(
            value: $this->model->obtenerAlumnos()
        );
    }

    public function obtenerDatosAlumno(): void
    {
        $datos = [
            "id_alumno" => $_POST["id_alumno"]
        ];

        echo json_encode(
            value: $this->model->obtenerDatosAlumno(
                datos: $datos
            )
        );
    }

    public function activarDesactivarAlumno(): void
    {
        $datos = [
            "id_alumno" => $_POST["id_alumno"],
            "nivel_acceso" => $_POST["nivel_acceso"]
        ];

        echo json_encode(
            value: $this->model->activarDesactivarAlumno(
                datos: $datos
            )
        );
    }

    public function agregarAlumno(): void
    {
        echo json_encode(
            value: $this->model->agregarAlumno(
                datos: $this->obtenerDatos(
                    campos: $this::CAMPOS
                )
            )
        );
    }

    public function editarAlumno(): void
    {
        echo json_encode(
            value: $this->model->editarAlumno(
                datos: $this->obtenerDatos(
                    campos: $this::CAMPOS
                )
            )
        );
    }
}
