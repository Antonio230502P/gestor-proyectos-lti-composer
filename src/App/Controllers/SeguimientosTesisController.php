<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class SeguimientosTesisController extends Controller
{
    public function obtenerActividadesConValidacionPendientes(): void
    {
        echo json_encode($this->model->obtenerActividadesConValidacionPendiente($_POST));
    }

    public function saberSiElApartadoYaFueRevisado(): void
    {
        echo json_encode($this->model->saberSiElApartadoYaFueRevisado($_POST));
    }

    public function aprobarRechazarAvancesTesis(): void
    {
        echo json_encode($this->model->aprobarRechazarAvancesTesis($_POST + ['docente' => $_SESSION["numero_empleado"]]));
    }

    public function eliminarActividadPendiente(): void
    {
        echo json_encode($this->model->eliminarActividadPendiente($_POST));
    }

    public function editarEnlaceTesis(): void
    {
        echo json_encode($this->model->editarEnlaceTesis($_POST));
    }

    public function obtenerSeguimientoTesis(): void
    {
        echo json_encode($this->model->obtenerSeguimientoTesis($_POST));
    }

    public function cambiarEstadoActividad(): void
    {
        echo json_encode($this->model->cambiarEstadoActividad($_POST));
    }
}
