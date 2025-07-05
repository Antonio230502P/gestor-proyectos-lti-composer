<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;
use InvalidArgumentException;

class RubricaController extends Controller
{
    public function cargarVista(): void
    {
        if ($this->verificarSiNoHayUsuarioLogueado()) {
            header("Location: " . URL);
        } elseif ($this->verificarSiElUsuarioEsAdministrador()) {
            $semestre = $_GET["semestre"];

            $rubrica = match ($semestre) {
                "5" => "rubrica_5to",
                "6" => "rubrica_6to",
                "7" => "rubrica_7mo",
                "8" => "rubrica_8vo",
                "9" => "rubrica_9no",
                default => throw new InvalidArgumentException("Semestre no válido: $semestre")
            };

            $nombreRubrica = match ($semestre) {
                "5" => "Rúbrica de 5to",
                "6" => "Rúbrica de 6to",
                "7" => "Rúbrica de 7mo",
                "8" => "Rúbrica de 8vo",
                "9" => "Rúbrica de 9no",
                default => throw new InvalidArgumentException("Semestre no válido: $semestre")
            };

            $datos = [
                "rubrica" => $rubrica
            ];

            $apartados = $this->model->obtenerApartadosRubrica($datos);
            $criteriosPorApartado = [];

            foreach ($apartados as $apartado) {
                $datos["apartado"] = $apartado["apartado"];
                array_push($criteriosPorApartado, [
                    "nombre_apartado" => $apartado["apartado"],
                    "ponderacion_apartado" => $apartado["ponderacion_apartado"],
                    "tipo_proyecto" => $apartado["tipo_proyecto"],
                    "criterios" => $this->model->obtenerCriteriosApartado($datos)
                ]);
            }

            $datos = [
                "titulo" => $nombreRubrica,
                "nombre_rubrica" => $nombreRubrica,
                "criterios_por_apartado" => $criteriosPorApartado,
                "contador_apartados" => 1
            ];
            $this->view->render("rubrica/index", $datos);
        } else {
            $datos = [
                "titulo" => "Acceso denegado"
            ];
            $this->view->render("acceso-denegado/index", $datos);
        }
    }

    public function actualizarRubrica(): void
    {
        $criteriosJson = $_POST["criterios"];
        $criterios = json_decode($criteriosJson, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            echo json_encode(["error" => "Error al decodificar JSON: " . json_last_error_msg()]);
            return;
        }

        $datos = [
            "criterios" => $criterios,
            "semestre" => $_POST["semestre"]
        ];

        echo json_encode($this->model->modificarRubrica($datos));
    }
}
