<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class SeguimientosProductosController extends Controller
{
    public function agregarRevision(): void
    {
        echo json_encode($this->model->agregarRevision($_POST));
    }

    public function obtenerRevisiones(): void
    {
        echo json_encode($this->model->obtenerSeguimientoProducto($_POST));
    }
}
