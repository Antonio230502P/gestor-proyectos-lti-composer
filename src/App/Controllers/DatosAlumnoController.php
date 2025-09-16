<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class DatosAlumnoController extends Controller
{
    private const array CAMPOS_UPDATE = [
        "id_alumno",
        "telefono",
        "sexo",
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
        $datos = $this->obtenerDatos(campos: $this::CAMPOS_UPDATE);
        $datos["id_alumno"] = $_SESSION["id_alumno"];
        echo json_encode(
            value: $this->model->actualizarDatosAlumno(
                datos: $datos
            )
        );
    }
}
