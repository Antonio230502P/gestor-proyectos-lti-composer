<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class EscritorioController extends Controller
{
    public function cargarVista(): void
    {
        $this->cargarPagina(
            vista: "escritorio",
            verificarPermisos: fn(): bool => $this->verificarSiElUsuarioEsProfesorOAdministrador(),
            obtenerDatos: fn(): array => [
                "titulo" => " Escritorio",
                "nombre_usuario" => ($_SESSION['grado_academico'] ?? "") . " {$_SESSION['apellido_paterno']} {$_SESSION['apellido_materno']} {$_SESSION['nombre']}",
                "todos_proyectos" => $this->model->obtenerTodosProyectos(),
                "nombres_todos_proyectos" => $this->model->obtenerNombresTodosProyectos(),
                "nombres_todos_alumnos" => $this->model->obtenerNombresTodosAlumnos(),
                "generaciones" => $this->model->obtenerGeneraciones(),
                "nombres_todos_profesores" => $this->model->obtenerNombresTodosProfesores(),
                "SIN_ASIGNAR" => "Sin Asignar"
            ]
        );
    }

    public function obtenerNombresTodosProfesores(): void{
        echo json_encode(
            value: $this->model->obtenerNombresTodosProfesores()
        );
    }
}
