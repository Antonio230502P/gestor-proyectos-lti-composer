<?php

namespace Esti\GestorProyectosLti\App\Controllers;

class SalirController
{
    public function cargarVista(): void
    {
        session_unset();
        session_destroy();
        header("Location: " . URL);
    }
}
