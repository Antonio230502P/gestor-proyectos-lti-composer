<?php

namespace Esti\GestorProyectosLti\Core;

use Exception;

class App
{
    public function __construct()
    {
        //Controlador Método Parametros
        $parametros = $_GET['parametros'] ?? ""; //Obtener el valor de los parametros
        $parametros = rtrim(string: $parametros, characters: '/'); // Eliminar las diagnorales del final del parametro
        $parametros = explode(separator: '/', string: $parametros);  //Separar el Controlador Acción y Parametros por la diagonal

        if (!empty($parametros[0])) {
            // Convertir la primera letra de cada palabra a mayúsculas
            $nombreControlador = ucwords(str_replace('-', ' ', $parametros[0]));
            // Eliminar los espacios
            $nombreControlador = str_replace(' ', '', $nombreControlador);
            $nombreModelo = "{$nombreControlador}Model";
            //Agregar la palabra Controller
            $nombreControlador = "{$nombreControlador}Controller";
        } else {
            $nombreControlador = "LoginController";
            $nombreModelo = "LoginModel";
        }

        $metodo = $parametros[1] ?? null;
        $parametros = $parametros[2] ?? null;

        if ($nombreControlador !== "SrcController") {
            $namespaceControlador = "Esti\\GestorProyectosLti\\App\\Controllers\\$nombreControlador";

            $controlador = new $namespaceControlador();

            if ($nombreControlador !== "SalirController") {
                // echo $nombreModelo;
                $controlador->cargarModelo($nombreModelo);
            }

            //Si se especifica un método
            if (!empty($metodo)) {
                //Verificar si existe dicho método
                if (method_exists(object_or_class: $controlador, method: $metodo)) {
                    try {
                        //Tratar de ejecutar el método
                        $controlador->{$metodo}();
                    } catch (Exception $exception) {
                        //Indicar el error que ocurrió al tratar de ejecutar el método
                        echo "Ocurrió un error" . $exception->getMessage() . "<br>";
                    }
                }
                //Indicar que el método no existe
                else {
                    echo "El método $metodo no existe en $controlador";
                }
            }
            //Si no se especifica
            else {
                $controlador->cargarVista();
            }
        }
    }
}
