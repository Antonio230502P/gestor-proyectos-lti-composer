<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class ProyectosController extends Controller
{
    private const CAMPOS = [
        "id_proyecto",
        "nombre",
        "semestre",
        "regular",
        "director",
        "codirector",
        "sinodal_1",
        "sinodal_2",
        "alumno_1",
        "alumno_2"
    ];
    public function cargarVista(): void
    {
        $this->cargarPagina(
            vista: "proyectos",
            verificarPermisos: fn() => $this->verificarSiElUsuarioEsAdministrador(),
            obtenerDatos: fn() => [
                "titulo" => "Proyectos",
                "alumnos" => $this->model->obtenerAlumnos(),
                "profesores" => $this->model->obtenerProfesores(),
                "proyectos" => $this->model->obtenerProyectos(),
                "MENSAJE_PUESTO_SIN_ASIGNAR" => "Sin asignar"
            ]
        );
    }

    public function habilitarResultadosVotacion()
    {
        echo json_encode($this->model->habilitarResultadosVotacion());
    }

    public function deshabilitarResultadosVotacion()
    {
        echo json_encode($this->model->deshabilitarResultadosVotacion());
    }

    public function activarProyecto(): void
    {
        echo json_encode($this->model->activarProyecto($_POST));
    }

    public function desactivarProyecto(): void
    {
        echo json_encode($this->model->desactivarProyecto($_POST));
    }

    public function obtenerProyectos(): void
    {
        echo json_encode($this->model->obtenerProyectos());
    }

    public function obtenerInformacionProyecto(): void
    {
        echo json_encode($this->model->obtenerInformacionProyecto($_POST));
    }

    public function guardarYEditar(): void
    {
        $datos = $this->obtenerDatos($this::CAMPOS);

        if ($datos["idproyecto"] === null) {
            $rspta = $this->model->agregarProyecto($datos);
            echo json_encode($rspta ? "Proyecto registrado" : "El Proyecto no se pudo registrar");
        } else {
            $rspta = $this->model->editarProyecto($datos);
            echo json_encode($rspta ? "Proyecto actualizado" : "El Proyecto no se pudo actualizar");
        }
    }
}
