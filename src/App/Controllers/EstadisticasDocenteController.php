<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class EstadisticasDocenteController extends Controller
{
    public function cargarVista(): void
    {
        $this->cargarPagina(
            vista: "estadisticas-docente",
            verificarPermisos: fn(): bool => $this->verificarSiElUsuarioEsDocente(),
            obtenerDatos: fn(): array => [
                "titulo" => " Estadísticas",
                "proyectos" => $this->model->obtenerProyectosAlumno(
                    datos: $_SESSION
                )
            ]
        );
    }

    public function obtenerProyectosSemestre(): void
    {
        echo json_encode(
            value: $this->model->obtenerCantidadProyectosPorSemestre(
                datos: $_SESSION
            )
        );
    }

    public function obtenerRevisionesPorFecha(): void
    {
        $datos = [
            "id_proyecto" => $_POST["id_proyecto"]
        ];

        echo json_encode(
            value: $this->model->obtenerRevisionesAgrupadasPorfecha(
                datos: $datos
            )
        );
    }

    public function obtenerRevisionesPorCargo(): void
    {
        $datos = [
            "id_proyecto" => $_POST["id_proyecto"]
        ];

        echo json_encode(
            value: $this->model->obtenerRevisionesAgrupadasPorCargo(
                datos: $datos
            )
        );
    }
}
