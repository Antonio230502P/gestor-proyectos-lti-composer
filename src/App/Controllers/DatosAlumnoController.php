<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class DatosAlumnoController extends Controller
{
    private const CAMPOS = [
        "apellido_paterno",
        "apellido_materno",
        "nombre",
        "generacion",
        "telefono",
        "email",
        "usuario",
        "sexo",
        "numero_cuenta",
        "contrasenia"
    ];

    public function cargarVista(): void
    {
        $datos["id_alumno"] = $_SESSION["id_alumno"];

        $this->cargarPagina(
            vista: "datos-alumno",
            verificarPermisos: fn(): bool => $this->verificarSiElUsuarioEsAlumnoNormalOAlumnoAdmin(),
            obtenerDatos: fn(): array => [
                "titulo" => " Mis datos",
                "datos_alumno" => $this->model->obtenerDatosAlumno(
                    datos: $datos
                )
            ]
        );
    }

    public function actualizarDatos(): void
    {
        echo json_encode(
            value: $this->model->actualizarDatosAlumno(
                datos: $this->obtenerDatos(
                    campos: $this::CAMPOS
                )
            )
        );
    }
}
