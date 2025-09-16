<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class DatosProfesorController extends Controller
{
    private const array CAMPOS = [
        "apellido_paterno",
        "apellido_materno",
        "nombre",
        "grado",
        "direccion",
        "telefono",
        "email",
        "usuario",
        "sexo",
        "numero_empleado",
        "contrasenia",
    ];

    public function cargarVista(): void
    {
        $datos["id_profesor"] = $_SESSION["id_profesor"] ?? null;

        $this->cargarPagina(
            vista: "datos-docente",
            verificarPermisos: fn(): bool => $this->verificarSiElUsuarioEsDocente(),
            obtenerDatos: fn(): array => [
                "titulo" => " Mis datos",
                "datos_docente" => $this->model->obtenerDatosDocente(
                    datos: $datos
                )
            ]
        );
    }

    public function actualizarDatos(): void
    {
        echo json_encode(
            value: $this->model->actualizarDatosDocente(
                datos: $this->obtenerDatos(
                    campos: $this::CAMPOS
                )
            )
        );
    }
}
