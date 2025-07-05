<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class RecursosApoyoController extends Controller
{
    public function cargarVista(): void
    {
        $this->cargarPagina(
            vista: "recursos-apoyo",
            verificarPermisos: fn(): bool => true,
            obtenerDatos: fn() => [
                "titulo" => "Recursos de apoyo",
                "semestre" => $this->verificarSiElUsuarioEsProfesorOAdministrador() ? "Todos" : $this->model->obtenerSemestre(["numero_cuenta" => $_SESSION["numero_cuenta"]])
            ]
        );
    }
}
