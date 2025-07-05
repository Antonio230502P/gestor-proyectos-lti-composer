<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class ErroresController extends Controller
{
    public function __construct()
    {
        parent::__construct();
        $datos = [
            "mensaje" => "Error de prueba con la nueva estructura"
        ];

        $this->view->render(
            vista: "errores",
            datos: $datos
        );
    }

    public function cargarVista(): void
    {
        $this->cargarPagina(
            vista: "errores",
            verificarPermisos: fn(): bool => true,
            obtenerDatos: fn(): array => [
                "titulo" => "Error",
                "mensaje" => "Ha ocurrido un error. Por favor, inténtelo de nuevo más tarde."
            ]
        );
    }
}
