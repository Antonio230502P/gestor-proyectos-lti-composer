<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class ProfesoresController extends Controller
{
    private const array CAMPOS = [
        "operacion",
        "numero_empleado",
        "grado",
        "apellido_paterno",
        "apellido_materno",
        "nombre",
        "direccion",
        "telefono",
        "email",
        "usuario",
        "contrasenia",
        "nivel_acceso",
        "sexo"
    ];

    public function cargarVista(): void
    {
        $this->cargarPagina(
            vista: "docentes",
            verificarPermisos: fn() => $this->verificarSiElUsuarioEsAdministrador(),
            obtenerDatos: fn() => [
                "titulo" => "Docentes",
                "profesores" => $this->model->obtenerProfesores()
            ]
        );
    }

    public function obtenerDocentes(): void
    {
        echo json_encode($this->model->obtenerProfesores());
    }

    public function obtenerDatosDocente(): void
    {
        echo json_encode($this->model->obtenerDatosDocente($_POST));
    }

    public function agregarDocente(): void
    {
        echo json_encode($this->model->agregarDocente($this->obtenerDatos($this::CAMPOS)));
    }

    public function editarDocente(): void
    {
        echo json_encode($this->model->editarDocente($this->obtenerDatos($this::CAMPOS)));
    }

    public function activarDesactivarDocente(): void
    {
        echo json_encode($this->model->activarDesactivarDocente($_POST));
    }
}
