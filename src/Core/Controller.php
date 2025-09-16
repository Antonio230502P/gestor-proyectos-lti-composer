<?php

namespace Esti\GestorProyectosLti\Core;

class Controller
{
    protected $view;
    protected $model;
    public function __construct()
    {
        $this->view = new View();
    }

    protected function cargarPagina(string $vista, callable $verificarPermisos, callable $obtenerDatos): void {
        if ($this->verificarSiNoHayUsuarioLogueado()) {
            header("Location: " . URL);
            exit();
        }
        
        if ($verificarPermisos()) {
            $this->view->render(vista: $vista, datos: $obtenerDatos());
        } else {
            $this->view->render(vista: "acceso-denegado", datos: ["titulo" => "Acceso denegado"]);
        }
    }

    public function cargarModelo($nombreModelo): void
    {
        $namespaceModelo = "Esti\\GestorProyectosLti\\App\\Models\\$nombreModelo";

        if (class_exists($namespaceModelo)) {
            $this->model = new $namespaceModelo();
        } else {
            require_once "../app/views/pages/errores/index.php"; // NOSONAR: Se usa require_once para incluir archivos de vista dinámicos, no aplicable al mecanismo use.
        }
    }

    protected function verificarSiNoHayUsuarioLogueado(): bool{
        return !isset( $_SESSION['nivel_acceso']);
    }

    protected function verificarSiElUsuarioEsAlumnoNormal(): bool{
        return $_SESSION["nivel_acceso"] === "A";
    }

    protected function verificarSiElUsuarioEsAlumnoNormalOAlumnoAdmin(): bool{
        return $_SESSION["nivel_acceso"] === "A" || $_SESSION["nivel_acceso"] === "AA";
    }

    protected function verificarSiElUsuarioEsAdministrador(): bool{
        return $_SESSION["nivel_acceso"] === "PA" || $_SESSION["nivel_acceso"] === "AA";
    }

    protected function verificarSiElUsuarioEsProfesorOAdministrador(): bool{
        return $_SESSION["nivel_acceso"] == "P" || $_SESSION["nivel_acceso"] == "PA" || $_SESSION["nivel_acceso"] == "AA";
    }

    protected function verificarSiElUsuarioEsDocente(): bool{
        return $_SESSION["nivel_acceso"] == "P" || $_SESSION["nivel_acceso"] == "PA";
    }

    protected function verificarSiElUsuarioTieneAccesoAlProyecto(): bool
    {
        return $_SESSION["nivel_acceso"] == "A" && $_SESSION["id_proyecto"] == $_GET["id"] || $this->verificarSiElUsuarioEsProfesorOAdministrador();
    }

    protected function obtenerDatos(array $campos): array
    {
        $datos = [];

        foreach ($campos as $campo) {
            $datos[$campo] = !array_key_exists(key: $campo, array: $_POST) || $_POST[$campo] === "" ? null : $_POST[$campo];
        }

        return $datos;
    }
}
