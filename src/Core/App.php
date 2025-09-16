<?php

namespace Esti\GestorProyectosLti\Core;

use Exception;

class App
{
    public function __construct()
    {
        $parametros = $this->obtenerParametros();

        [$nombreControlador, $nombreModelo] = $this->obtenerControladorYModelo($parametros);

        $metodo = $parametros[1] ?? null;
        $argumento = $parametros[2] ?? null;

        if ($nombreControlador !== "SrcController") {
            $controlador = $this->instanciarControlador($nombreControlador);

            if ($nombreControlador !== "SalirController") {
                $controlador->cargarModelo($nombreModelo);
            }

            $this->ejecutarMetodo($controlador, $metodo, $argumento);
        }
    }

    private function obtenerParametros(): array
    {
        $parametros = $_GET['parametros'] ?? "";
        $parametros = rtrim($parametros, '/');
        return explode('/', $parametros);
    }

    private function obtenerControladorYModelo(array $parametros): array
    {
        if (!empty($parametros[0])) {
            $nombre = str_replace(' ', '', ucwords(str_replace('-', ' ', $parametros[0])));
            return ["{$nombre}Controller", "{$nombre}Model"];
        }
        return ["LoginController", "LoginModel"];
    }

    private function instanciarControlador(string $nombreControlador): object
    {
        $namespace = "Esti\\GestorProyectosLti\\App\\Controllers\\$nombreControlador";
        return new $namespace();
    }

    private function ejecutarMetodo(object $controlador, ?string $metodo, ?string $argumento): void
    {
        if (!empty($metodo)) {
            if (method_exists($controlador, $metodo)) {
                try {
                    $controlador->{$metodo}($argumento);
                } catch (Exception $e) {
                    echo "Ocurrió un error: " . $e->getMessage() . "<br>";
                }
            } else {
                echo "El método $metodo no existe en " . get_class($controlador);
            }
        } else {
            $controlador->cargarVista();
        }
    }
}
