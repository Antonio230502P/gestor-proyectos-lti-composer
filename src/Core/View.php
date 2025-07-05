<?php

namespace Esti\GestorProyectosLti\Core;

class View
{
    public function render($vista, $datos = []): void{
        $rutaVista = "../App/Views/Pages/$vista/index.php";

        if(file_exists(filename: $rutaVista)){
            require_once $rutaVista;
        }
        else{
            $mensaje = "La vista específicada no existe";
            echo "<h1>$mensaje</h1>";
            // require_once "../App/Views/Pages/errores/index.php";
        }
    }
}
