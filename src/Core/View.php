<?php

namespace Esti\GestorProyectosLti\Core;

class View
{
    public function render($vista, $datos = []): void // NOSONAR: $datos es utilizado dentro de los archivos de vista renderizados dinámicamente.
    {
        $rutaVista = "../App/Views/Pages/$vista/index.php";

        if (file_exists(filename: $rutaVista)) {
            require_once $rutaVista; // NOSONAR: Se usa require_once para incluir archivos de vista dinámicos, no aplicable al mecanismo use.
        } else {
            $mensaje = "La vista específicada no existe";
            echo "<h1>$mensaje</h1>";
        }
    }
}
